from pathlib import Path
import json
read=lambda f: Path(f).read_text()
page=read('template.html')
for name in ['style.css','property.json','photos/manifest.json','mortgage.js','app.js','interactions.js','observe.js']:
    value=read(name)
    if name.endswith('.json'):
        value=json.dumps(json.loads(value),ensure_ascii=False).replace('<','\\u003c')
    page=page.replace('@@'+name,value)
Path('index.html').write_text(page)
