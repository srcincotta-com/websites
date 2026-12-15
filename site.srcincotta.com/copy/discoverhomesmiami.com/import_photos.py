"""Import one complete set of authorized property photographs."""
import argparse, hashlib, io, json, os, re, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path

try:
    from PIL import Image, ImageOps, features
    if not features.check("webp"):
        raise ImportError
except ImportError:
    runtime = Path.home()/".cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python"
    if runtime.exists() and not os.environ.get("PHOTO_RUNTIME"):
        os.environ["PHOTO_RUNTIME"] = "1"
        os.execv(str(runtime), [str(runtime), *sys.argv])
    raise SystemExit("Install Pillow with WebP support using python3 -m pip install 'Pillow>=11.3'")
try:
    import pillow_heif
    pillow_heif.register_heif_opener()
except ImportError:
    pass
from datetime import date
from build import build

ROOT = Path(__file__).resolve().parent
BASE = ROOT/'photos'
EXT = {'.jpg','.jpeg','.png','.heic','.heif','.avif','.webp'}
SLUG = '1570-meridian-8'

def natural(name):
    return [int(x) if x.isdigit() else x.casefold() for x in re.split(r'(\d+)', name)]

def eligible(name):
    path = Path(name)
    return path.suffix.lower() in EXT and not any(
        part.startswith('.') or part == '__MACOSX' for part in path.parts)

def inputs(source):
    if source.is_dir():
        files = [f for f in source.rglob('*') if f.is_file() and not f.is_symlink()
                 and eligible(str(f.relative_to(source)))]
        if not files:
            archives = list(source.glob('*.[zZ][iI][pP]'))
            if len(archives) == 1:
                yield from inputs(archives[0])
                return
        for f in sorted(files, key=lambda f: natural(str(f.relative_to(source)))):
            yield f.name, f.read_bytes()
    elif zipfile.is_zipfile(source):
        with zipfile.ZipFile(source) as z:
            for item in sorted(z.infolist(), key=lambda i: natural(i.filename)):
                if eligible(item.filename):
                    if item.file_size > 150_000_000:
                        raise ValueError('Oversized ZIP member')
                    yield Path(item.filename).name, z.read(item)
    else:
        raise ValueError('Expected a directory or ZIP')

def decode(raw, ext, temp):
    try:
        im = Image.open(io.BytesIO(raw))
    except OSError:
        if not shutil.which('sips') or ext not in ('.heic','.heif','.avif'):
            raise
        src = temp/('convert'+ext)
        src.write_bytes(raw)
        subprocess.run(['sips','-s','format','png',src,'--out',temp/'convert.png'],
                       check=True, stdout=subprocess.DEVNULL)
        im = Image.open(temp/'convert.png')
    im = ImageOps.exif_transpose(im)
    return im.convert('RGBA' if ('A' in im.getbands() or 'transparency' in im.info) else 'RGB')

def signature(im):
    preview = im.convert('RGB').resize((32,32), Image.Resampling.LANCZOS)
    return preview.tobytes()

def collect(source, temp):
    seen = {}
    for name, raw in inputs(source):
        im = decode(raw, Path(name).suffix.lower(), temp)
        digest = hashlib.sha256(im.tobytes()+str(im.size).encode()).hexdigest()
        sig = signature(im)
        match = next((key for key,(ratio,sample,_,_,_) in seen.items()
                      if key == digest or (abs(im.width/im.height-ratio)<0.002
                      and max(abs(a-b) for a,b in zip(sample,sig))<=6
                      and sum(abs(a-b) for a,b in zip(sample,sig))<len(sig)*1.1)), None)
        if match:
            print('Duplicate or resolution variant:',name,seen[match][3])
            if im.width <= seen[match][2]:
                continue
        path = temp/digest
        path.write_bytes(raw)
        seen[match or digest] = (im.width/im.height,sig,im.width,name,path)
    return seen.values()

def encode(im, path, width, quality):
    copy = im.copy()
    if copy.width > width:
        copy = copy.resize((width, max(1,round(width*im.height/im.width))),Image.Resampling.LANCZOS)
    copy.save(path,'WEBP',quality=quality,method=5,icc_profile=im.info.get('icc_profile',b''))
    with Image.open(path) as check:
        check.load()
        if check.size != copy.size:
            raise ValueError(path)
    return dict(src='photos/'+path.parent.name+'/'+path.name,width=copy.width,height=copy.height)

def run(args):
    BASE.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=BASE,prefix='.stage') as tmp:
        temp = Path(tmp)
        for folder in ('originals','optimized','thumbnails'):
            (temp/folder).mkdir()
        rows = []
        for i,(_,_,_,name,path) in enumerate(collect(args.source,temp),1):
            stem = f'{SLUG}-{i:03}'
            ext = Path(name).suffix.lower()
            original = temp/'originals'/(stem+ext)
            shutil.copyfile(path,original)
            im = decode(path.read_bytes(),ext,temp)
            sizes = [encode(im,temp/'optimized'/f'{stem}-{w}.webp',w,86)
                     for w in (480,960,1440) if w<im.width]
            main = encode(im,temp/'optimized'/(stem+'.webp'),2400,91)
            sizes.append(main)
            thumb = encode(im,temp/'thumbnails'/(stem+'.webp'),180,80)
            rows.append(dict(order=i,original='photos/originals/'+original.name,
                originalWidth=im.width,originalHeight=im.height,**main,variants=sizes,
                srcset=', '.join(f"{v['src']} {v['width']}w" for v in sizes),
                thumbnail=thumb['src'],source=args.source_url,attribution=args.credit,
                acquired=date.today().isoformat(),caption=f'Apartment 8 • Photo {i}',
                alt=f'1570 Meridian Avenue, Apartment 8, photograph {i}'))
        if not rows:
            raise SystemExit('No supported photographs found. Existing gallery unchanged.')
        if len(rows)>999:
            raise ValueError('Too many photos')
        data = json.loads((ROOT/'property.json').read_text())
        data['gallery'] = dict(value=len(rows),source=args.source_url,verifiedOn=None,
            status='owner supplied',effective=None,notes='photos/manifest.json')
        # Build and validate before replacing the previous complete set.
        (temp/'manifest.json').write_text(json.dumps(rows,indent=2)+'\n')
        (temp/'property.json').write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n')
        build(temp)
        moved = []
        try:
            for name in ('originals','optimized','thumbnails','manifest.json','property.json','index.html','worker.mjs'):
                dest = (ROOT if name in ('property.json','index.html','worker.mjs') else BASE)/name
                backup = temp/('old-'+name)
                if dest.exists():
                    dest.rename(backup)
                moved.append((dest,backup))
                (temp/name).rename(dest)
        except BaseException:
            for dest,backup in reversed(moved):
                if dest.exists():
                    dest.rename(temp/dest.name)
                if backup.exists():
                    backup.rename(dest)
            raise
        print(f'Imported and verified {len(rows)} photos. Rebuilt index.html and worker.mjs.')

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source',type=Path,nargs='?',default=BASE/'incoming')
    parser.add_argument('--credit',default='Owner supplied')
    parser.add_argument('--source-url',default=None)
    run(parser.parse_args())
