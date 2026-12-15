let index=0,saved=false
try{saved=localStorage.getItem(p.folio)==='yes'}catch{}
const dialog=$('dialog')
function refresh(){
 document.querySelectorAll('[data-id="property.favorite"]').forEach(el=>el.setAttribute('aria-pressed',saved))
 if(!galleryCount){
  $('#slide').innerHTML='<div class="empty">'+svg(6)+'<small>Photography pending</small></div>'
  return
 }
 const photo=photos[index]
 for(const selector of ['#slide','#viewer']){
  const host=$(selector)
  if(!host||host.dataset.index===String(index))continue
  const image=new Image()
  image.alt=photo.alt
  image.loading=index===0?'eager':'lazy'
  if(!index)image.fetchPriority='high'
  image.sizes=selector==='#slide'?'(min-width:760px) 545px, 100vw':'100vw'
  image.srcset=photo.srcset
  image.src=photo.src
  image.onerror=()=>{if(host.contains(image))host.textContent='Image could not load'}
  host.replaceChildren(image)
  host.dataset.index=index
 }
 if($('#viewer')){
  $('#caption').textContent=[(index+1)+' / '+galleryCount,photo.caption,photo.attribution].filter(Boolean).join(' • ')
  document.querySelectorAll('.thumbs button').forEach((el,i)=>{
   el.setAttribute('aria-current',i===index)
   if(i===index)el.scrollIntoView({block:'nearest',inline:'nearest'})
  })
 }
}
function move(n){
 if(!galleryCount)return
 index=(index+n+galleryCount)%galleryCount
 refresh()
}
function thumbnails(){
 const strip=document.createElement('div')
 strip.className='thumbs'
 photos.forEach((photo,i)=>{
  const button=document.createElement('button')
  button.dataset.id='property.gallery.thumbnail'
  button.dataset.index=i
  button.setAttribute('aria-label','Show photograph '+(i+1))
  const image=new Image()
  image.loading='lazy'
  image.alt=''
  image.src=photo.thumbnail
  button.append(image)
  strip.append(button)
 })
 dialog.append(strip)
 refresh()
}
function show(content,full=false){
 dialog.className=full?'full':''
 dialog.innerHTML='<div class="row"><b>'+p.address+'</b>'+btn('property.close','Close ×')+'</div>'+content
 dialog.showModal()
 refresh()
}
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-id]')
 if(e.target.closest('dialog a'))dialog.close()
 switch(el?.dataset.id){
 case 'property.close':dialog.close();break
 case 'property.favorite':
 saved=!saved;refresh()
 try{localStorage.setItem(p.folio,saved?'yes':'no')}catch{}
 break
 case 'property.menu':show(['home','overview','location','details','mortgage','schools','contact'].map(id=>`<a data-id="nav.${id}" href="#${id}">${id[0].toUpperCase()+id.slice(1)}</a>`).join(''));break
 case 'property.gallery.collapse':
 el.textContent=$('figure').classList.toggle('fold')?'︾':'︽'
 el.setAttribute('aria-label',el.textContent==='︾'?'Expand gallery':'Collapse gallery');break
 case 'property.gallery.fullscreen':case 'property.gallery.open':
 if(!galleryCount)return
 show(`<figure id="viewer"></figure><div class="row">${btn('property.gallery.prev','‹','','aria-label="Previous photo"')}<span id="caption" aria-live="polite"></span>${btn('property.gallery.next','›','','aria-label="Next photo"')}</div>`,true)
 thumbnails();break
 case 'property.gallery.thumbnail':move(Number(el.dataset.index)-index);break
 case 'property.gallery.next':move(1);break
 case 'property.gallery.prev':move(-1);break
 case 'property.description.expand':
 $('#extra').hidden=!$('#extra').hidden
 el.textContent=$('#extra').hidden?'Read More':'Read Less'
 el.setAttribute('aria-expanded',!$('#extra').hidden);break
 case 'property.map':$('.map').outerHTML=`<iframe title="Property location" src="${mapUrl}&output=embed"></iframe><a data-id="property.map.external" href="${mapUrl}">Open map separately</a>`;break
 case 'property.share':{
 const url=location.protocol==='file:'?'https://site.srcincotta.com/copy/discoverhomesmiami.com':location.href
 if(navigator.share)try{await navigator.share({title:p.address,url});return}catch(err){if(err.name==='AbortError')return}
 show('<label>Share link<input readonly></label>'+btn('property.copy','Copy link'))
 $('dialog input').value=url;break}
 case 'property.copy':$('dialog input').select()
 try{await navigator.clipboard.writeText($('dialog input').value);el.textContent='Copied'}catch{el.textContent='Copy selected text'}break
 }
})
dialog.addEventListener('close',()=>{if(!dialog.open)dialog.replaceChildren()})
dialog.onkeydown=e=>{
 if(dialog.className!=='full')return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  move(e.key==='ArrowLeft'?-1:1)
 }
 if(e.key==='Escape')dialog.close()
}
let start
document.addEventListener('touchstart',e=>{
 start=e.touches.length===1&&e.target.closest('figure')?e.touches[0]:null
},{passive:true})
document.addEventListener('touchcancel',()=>{start=null})
document.addEventListener('touchend',e=>{
 const first=start
 start=null
 if(!first||e.touches.length||window.visualViewport?.scale>1)return
 const end=e.changedTouches[0],dx=first.clientX-end.clientX
 if(Math.abs(dx)>Math.max(45,Math.abs(first.clientY-end.clientY)))move(Math.sign(dx))
},{passive:true})
function sticky(){$('nav').hidden=$('.notice').getBoundingClientRect().bottom>0}
addEventListener('scroll',sticky,{passive:true})
sticky();refresh()
