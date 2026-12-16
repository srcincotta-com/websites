from pathlib import Path
import json

def bundle(root):
    page=(root/'index.html').read_text()
    # Resolve relative image paths on both exact listing routes. Keep anchor links local.
    page=page.replace('photos/optimized/','/copy/discoverhomesmiami.com/photos/optimized/').replace('photos/thumbnails/','/copy/discoverhomesmiami.com/photos/thumbnails/')
    script="""export default {async fetch(request,env){
 const u=new URL(request.url)
 if(u.hostname==="site.srcincotta.com"){
  if(["/copy/discoverhomesmiami.com","/copy/discoverhomesmiami.com/"].includes(u.pathname))
  {
   let page=PAGE
   if(env.GALLERY){
    try{
     const photos=await env.GALLERY.read(null)
     if(photos.length){
      const data=JSON.stringify(photos).replaceAll('<',String.fromCharCode(92)+'u003c')
      page=page.replace('photos=[]',()=> 'photos='+data)
        .replace('<style>',()=>'<link rel="preload" as="image" href="'+photos[0].src+'" imagesrcset="'+photos[0].srcset+'" imagesizes="(min-width:760px) 545px, 100vw"><style>')
     }
    }catch{ /* Keep the historic page available if media delivery is down. */ }
   }
   return new Response(page,{headers:{"content-type":"text/html; charset=utf-8","X-Robots-Tag":"noindex","Referrer-Policy":"no-referrer"}})
  }
  const prefix='/copy/discoverhomesmiami.com/media/'
  if(env.GALLERY && u.pathname.startsWith(prefix)){
   const key=u.pathname.slice(prefix.length)
   if(/^[a-f0-9]{64}-[0-9]{1,5}$/.test(key))return env.GALLERY.read(key)
   return new Response('Missing',{status:404})
  }
  if(env.ASSETS && /^\\/copy\\/discoverhomesmiami\\.com\\/photos\\/(optimized|thumbnails)\\/1570-meridian-8-\\d{3}(-\\d+)?\\.webp$/.test(u.pathname))
   return env.ASSETS.fetch(request)
 }
 return new Response("Not found",{status:404})
}}"""
    (root/'worker.mjs').write_text(script.replace('PAGE',json.dumps(page,ensure_ascii=False)))

if __name__=='__main__':
    bundle(Path(__file__).resolve().parent)
