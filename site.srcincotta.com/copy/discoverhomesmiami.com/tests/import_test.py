from pathlib import Path
from PIL import Image, ImageDraw
import base64, json, shutil, subprocess, sys, tempfile, zipfile

root=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as tmp:
    out=Path(tmp)
    for ext in ('*.py','*.js','*.css','template.html','property.json'):
        for f in root.glob(ext):
            shutil.copy(f,out)
    source=out/'input'
    source.mkdir()
    for n in range(1,34):
        im=Image.new('RGB',(1600,800) if n==33 else (100,75),(30+n*6,45,90))
        ImageDraw.Draw(im).text((12,26),f'TEST {n}',fill='white')
        ext={2:'jpg',3:'webp',4:'avif'}.get(n,'png')
        exif=Image.Exif()
        if n==2: exif[274]=6
        im.save(source/f'img{n}.{ext}',exif=exif)
    shutil.copy(source/'img9.png',source/'z.png')
    Image.open(source/'img33.png').resize((800,400)).save(source/'z2.png')
    archive=out/'set.zip'
    with zipfile.ZipFile(archive,'w') as z:
        for f in source.iterdir():
            z.write(f,f.name)
    def run(path):
        return subprocess.run([sys.executable,'import_photos.py',path],cwd=out,check=True)
    run(source)
    manifest=out/'photos/manifest.json'
    previous=manifest.read_bytes()
    run(archive)
    assert previous==manifest.read_bytes()
    rows=json.loads(previous)
    assert len(rows)==33==json.loads((out/'property.json').read_text())['gallery']['value']
    assert rows[1]['height']==100 and rows[1]['width']==75
    assert rows[-1]['width']==1600 and len(rows[-1]['variants'])==4
    assert (out/rows[9]['original']).read_bytes()==(source/'img10.png').read_bytes()
    for row in rows:
        for filename in [row['thumbnail'],row['original']]+[v['src'] for v in row['variants']]:
            with Image.open(out/filename) as im: im.load()
        assert all(v['width']<=row['originalWidth'] for v in row['variants'])
    (source/'failed.jpg').write_bytes(b'broken')
    result=subprocess.run([sys.executable,'import_photos.py',source],cwd=out,capture_output=True)
    assert result.returncode and previous==manifest.read_bytes()
    html=(out/'index.html').read_text()
    assert 'rel="preload"' in html
    if len(sys.argv)>1:
        # Compact self-contained browser harness. No property material.
        fixtures=[]
        for row in rows:
            url='data:image/webp;base64,'+base64.b64encode((out/row['thumbnail']).read_bytes()).decode()
            fixtures.append(dict(src=url,thumbnail=url,srcset='',alt='fixture',caption=row['caption'],attribution='TEST ONLY'))
        html=html[:html.index(', photos=')]+', photos='+json.dumps(fixtures)+html[html.index('\nfunction monthly'):]
        html=html[:html.index('<link rel="preload"')]+html[html.index('<style>'):]
        Path(sys.argv[1]).write_text(html)
    print('PASS ZIP, folder, sort, EXIF, duplicates, variants, 33 originals, 36 optimized, 33 thumbs, failure preservation')
