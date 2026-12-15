const checks=[]
function verify(ok,label){checks.push((ok?'PASS ':'FAIL ')+label)}
function press(key){dialog.dispatchEvent(new KeyboardEvent('keydown',{key}))}
function swipe(el,from,to){
 for(const [type,x] of [['touchstart',from],['touchend',to]]){
  const touch=new Touch({identifier:1,target:el,clientX:x,clientY:150})
  el.dispatchEvent(new TouchEvent(type,{bubbles:true,touches:type==='touchstart'?[touch]:[],changedTouches:[touch]}))
 }
}
async function testPhotos(){
 verify($('.foot').innerText.includes('View All 33 Photos'),'dynamic count')
 swipe($('.cover'),280,30)
 verify(index===1,'hero swipe')
 $('.cover').click()
 verify(dialog.open&&dialog.classList.contains('full'),'full viewer')
 swipe($('#viewer'),40,250)
 verify(index===0,'reverse swipe')
 press('ArrowLeft')
 verify(index===32,'keyboard wrap')
 $('.thumbs button').click()
 verify(index===0,'thumbnail')
 $('[data-id="property.gallery.next"]').click()
 verify(index===1,'next')
 $('[data-id="property.gallery.prev"]').click()
 verify(index===0,'previous')
 let loaded=0
 for(const button of document.querySelectorAll('.thumbs button')){
  button.click()
  await $('#viewer img').decode()
  if($('#viewer img').naturalWidth>0)loaded++
 }
 verify(loaded===33,'33 decoded')
 verify($('#caption').textContent.includes('33 / 33'),'counter')
 press('Escape')
 verify(!dialog.open,'Escape')
}
testPhotos().catch(error=>checks.push('FAIL '+error.message)).finally(()=>{
 document.body.innerHTML='<pre>'+checks.join('\n')+'</pre>'
})
