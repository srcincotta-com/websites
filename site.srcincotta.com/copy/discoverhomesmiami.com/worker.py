from pathlib import Path
import json

def bundle(root):
    page=(root/'index.html').read_text()
    # Resolve relative image paths on both exact listing routes. Keep anchor links local.
    page=page.replace('photos/optimized/','/copy/discoverhomesmiami.com/photos/optimized/').replace('photos/thumbnails/','/copy/discoverhomesmiami.com/photos/thumbnails/')
    script="""export default {fetch(request,env){
 const u=new URL(request.url)
 if(u.hostname==="site.srcincotta.com"){
  if(["/copy/discoverhomesmiami.com","/copy/discoverhomesmiami.com/"].includes(u.pathname))
   return new Response(PAGE,{headers:{"content-type":"text/html; charset=utf-8","X-Robots-Tag":"noindex","Referrer-Policy":"no-referrer"}})
  if(env.ASSETS && /^\\/copy\\/discoverhomesmiami\\.com\\/photos\\/(optimized|thumbnails)\\/1570-meridian-8-\\d{3}(-\\d+)?\\.webp$/.test(u.pathname))
   return env.ASSETS.fetch(request)
 }
 return new Response("Not found",{status:404})
}}"""
    (root/'worker.mjs').write_text(script.replace('PAGE',json.dumps(page,ensure_ascii=False)))

if __name__=='__main__':
    bundle(Path(__file__).resolve().parent)
