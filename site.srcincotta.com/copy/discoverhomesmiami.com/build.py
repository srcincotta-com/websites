from pathlib import Path
import json
from worker import bundle

ROOT=Path(__file__).resolve().parent

def build(target=ROOT):
    photos=json.loads(((ROOT/'photos' if target==ROOT else target)/'manifest.json').read_text())
    fields=json.loads((target/'property.json').read_text())
    if fields['gallery']['value'] != len(photos):
        raise ValueError('Photo count mismatch')
    page=(ROOT/'template.html').read_text()
    preload=''
    if photos:
        first=photos[0]
        preload=f"""<link rel="preload" as="image" href="{first['src']}" imagesrcset="{first['srcset']}" imagesizes="(min-width:760px) 545px, 100vw" fetchpriority="high">"""
    page=page.replace('@@preload',preload)
    for name in ['style.css','mortgage.js','app.js','interactions.js','observe.js']:
        page=page.replace('@@'+name,(ROOT/name).read_text())
    for name,value in [('property.json',fields),('photos/manifest.json',photos)]:
        page=page.replace('@@'+name,json.dumps(value,ensure_ascii=False).replace('<','\\u003c'))
    (target/'index.html').write_text(page)
    bundle(target)

if __name__=='__main__':
    build()
