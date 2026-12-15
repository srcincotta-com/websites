const checks=[]
function check(ok,name){checks.push((ok?'PASS ':'FAIL ')+name)}
function click(id){document.querySelector('[data-id="'+id+'"]').click()}
check(document.documentElement.scrollWidth<=innerWidth,'viewport')
check($('aside').getBoundingClientRect().bottom===innerHeight,'sticky actions')
if(galleryCount>1){
click('property.gallery.open')
click('property.gallery.next')
check(dialog.open&&index===1,'gallery next')
click('property.gallery.prev')
check(index===0,'previous')
click('property.close')
}else if(!galleryCount)check($('[data-id="property.gallery.open"]').disabled,'empty gallery')
const before=saved
click('property.favorite')
check(before!==saved,'favorite')
click('property.favorite')
click('property.description.expand')
check(!$('#extra').hidden,'description')
click('property.menu')
check(dialog.open,'menu')
dialog.close()
const input=$('[data-id="mortgage.interest_rate"]')
input.value=0
input.dispatchEvent(new Event('input',{bubbles:true}))
check($('output').textContent==='$2,521','zero rate')
check($('[data-id="property.contact"]').disabled,'no lead')
click('property.details.open')
setTimeout(()=>{
 check(scrollY>0&&!$('nav').hidden,'details and sticky nav')
 document.body.innerHTML='<pre>'+checks.join('\n')+'</pre>'
},150)
