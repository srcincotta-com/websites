// Explicit opt-in, local callback only.
window.observeListing=emit=>{
 const ctrl=new AbortController(),opts={signal:ctrl.signal}
 const listen=(target,event,fn)=>target.addEventListener(event,fn,opts)
 for(const type of ['click','input'])listen(document,type,e=>{
 const id=e.target.closest('[data-id]')?.dataset.id
 if(id)emit({type,id})
 })
 listen(window,'hashchange',()=>emit({type:'navigation',id:document.getElementById(location.hash.slice(1))?.id}))
 const io=new IntersectionObserver(entries=>entries.forEach(e=>emit({type:'visibility',id:e.target.id,visible:e.isIntersecting})))
 document.querySelectorAll('main [id]').forEach(el=>io.observe(el))
 let last=performance.now(),active=document.hasFocus()&&!document.hidden
 function dwell(){
 const now=performance.now()
 if(active)emit({type:'dwell',ms:now-last})
 active=document.hasFocus()&&!document.hidden;last=now
 }
 listen(document,'visibilitychange',dwell)
 for(const type of ['focus','blur','pagehide'])listen(window,type,dwell)
 const mo=new MutationObserver(entries=>entries.forEach(({target,attributeName})=>emit({type:'state',id:target.dataset.id||target.tagName,attributeName,value:target.getAttribute(attributeName)})))
 mo.observe(document.body,{subtree:true,attributeFilter:['aria-expanded','aria-pressed','hidden','open']})
 return {feedback:rating=>{if([1,2,3,4,5].includes(rating))emit({type:'feedback',rating})},stop(){dwell();ctrl.abort();io.disconnect();mo.disconnect()}}
}
