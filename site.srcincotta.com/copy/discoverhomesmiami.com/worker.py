import json
from pathlib import Path
page=json.dumps(Path('index.html').read_text(),ensure_ascii=False)
Path('worker.mjs').write_text('export default {fetch(request){const u=new URL(request.url);if(u.hostname!=="site.srcincotta.com"||!["/copy/discoverhomesmiami.com","/copy/discoverhomesmiami.com/"].includes(u.pathname))return new Response("Not found",{status:404});return new Response('+page+',{headers:{"content-type":"text/html; charset=utf-8","X-Robots-Tag":"noindex","Referrer-Policy":"no-referrer"}})}}')
