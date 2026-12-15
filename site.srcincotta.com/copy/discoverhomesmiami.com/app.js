const $=s=>document.querySelector(s), p=Object.fromEntries(Object.entries(fields).map(([k,f])=>[k,f.value]))
const money=v=>'$'+Math.round(v).toLocaleString('en-US'), city=p.city+", "+p.state+" "+p.zip
const icons=['M2 14L14 2l12 12M5 11v14h18V11M12 14h5v5h-5Z','M1 6v16M1 18h26v4M14 18v-8h9q4 0 4 5v3M7 7a3 3 0 1 0 .1 0','M1 13h26v5q0 5-5 5H6q-5 0-5-5ZM5 13V4q0-5 7-2M6 23l-3 3m19-3 3 3','M3 3h22v9H12v13H3ZM8 3v4m5-4v4m5-4v4M3 12h4m-4 5h4','M2 22h17v-5H6v-6h8V6H9v5M2 22v-5h4M18 14l5-9 4 9q-4 9-9 0','M2 7l8-4 8 4 8-4v19l-8 4-8-4-8 4ZM10 3v19m8-15v19','M2 4h24v20H2ZM2 21l9-10 6 7 4-4 5 6M18 8a2 2 0 1 0 .1 0','M7 13L21 5M7 15l14 8M5 11a3 3 0 1 0 .1 0M22 1a3 3 0 1 0 .1 0M22 20a3 3 0 1 0 .1 0']
const svg=i=>`<svg aria-hidden="true" viewBox="0 0 28 28"><path d="${icons[i]}"/></svg>`
const btn=(id,t,cls='',attrs='')=>`<button data-id="${id}" class="${cls}" ${attrs}>${t}</button>`
const fav=()=>btn('property.favorite','♥','icon','aria-label="Favorite" aria-pressed="false"')
const share=()=>btn('property.share',svg(7),'icon','aria-label="Share"')
const contact=btn('property.contact','Contact Agent','','disabled title="Unavailable for historical sale"')
const tour=btn('property.tour','◉  Request Tour','blue','disabled title="Tour unavailable"')
const logo='<div class="logo">DISCOVER HOMES<i>— Miami —</i></div>'
const table=rows=>'<table>'+rows.map(([key,val])=>`<tr><td>${key}</td><td>${val}</td></tr>`).join('')+'</table>'
const costFields=[
 ['purchase_price','Purchase price',p.sale],['down_payment','Down Payment (%)',20],['loan_term','Term',30],['interest_rate','Rate (%)',7.38],['tax','Annual property taxes',p.taxes],['hoa','Monthly HOA',p.hoa],['insurance','Annual insurance',0]]
const mapUrl='https://www.google.com/maps?q='+encodeURIComponent(p.address+' '+city)
const galleryCount=photos.length
const galleryLabel=galleryCount?'▣  View All '+galleryCount+(galleryCount===1?' Photo':' Photos'):'▣  0 Photos'
const actions=`${share()}${fav()}`
const more=btn('property.description.expand','Read More','','aria-expanded="false"')
const details=[
 ['Community Information',[['Address',p.address+'<br>'+city],['County',p.county],['City',p.city],['Building',p.building+' *'],['Zip Code',p.zip]]],
 ['School Information',[['High School',p.schools[2]],['Middle School',p.schools[1]]]],
 ['Architecture',[['Style',p.style],['Bedrooms',p.beds],['Bathrooms',p.baths],['Year Built',p.year],['Stories',p.stories+' *'],['Building Area',p.area+' Sq. Ft.'],['Construction',p.construction],['Parking Features',p.parking]]],
 ['Features / Amenities',[['Interior Features',p.interior],['Appliances',p.appliances],['Flooring',p.floor],['Exterior Features',p.exterior],['Entry Level',p.entry],['Security Features',p.security],['Cooling',p.cool],['Heating',p.heat]]],
 ['Property Features',[['View',p.view],['Amenities',p.amenities],['Pets',p.pets],['Rentals',p.lease],['Folio',p.folio]]],
 ['Tax and Financial Info',[['Tax Year',fields.taxes.effective],['Tax Annual Amount',money(p.taxes)],['Association Fee',money(p.hoa)+' Monthly'],...['tax24','tax23'].map(k=>[fields[k].effective+' taxes',money(p[k])])]],
 ['Property History',['sale','pending','asking','prior'].map((k,i)=>[fields[k].effective,['Sold','Pending','Listed','Sold'][i]+' • '+money(p[k])])]]
$('main').innerHTML=`
<header id="home"><div class="row"><small aria-disabled="true">Login / Register　　 🇺🇸 ﹀</small><small>Independent study</small></div><div class="row">${logo}${btn('property.menu','<span style="font-size:23px">☰</span> MENU')}</div></header>
<nav hidden><a class="btn icon" href="#home" data-id="property.top" aria-label="Back to top">︽</a><div><b>${p.address}</b><br>${city}</div><div style="display:flex;gap:6px">${actions}</div></nav>
<figure data-id="property.gallery"><div id="slide"></div>${btn('property.gallery.fullscreen','','cover','aria-label="Open gallery"'+(galleryCount?'':' disabled'))}
<div class="tools">${btn('property.gallery.collapse','︽','icon','aria-label="Collapse gallery"')}${actions}</div>
<div class="foot">${btn('property.virtual','◉  Virtual Tour','blue','disabled')}${btn('property.gallery.open',galleryLabel,'',galleryCount?'':'disabled')}</div></figure>
<article id="overview"><div class="notice">Independent study • Sold ${fields.sale.effective}<div class="sub">Contact and tours unavailable</div></div>
<mark>Sold</mark><h1>${money(p.sale)}</h1><div class="address">${p.address}</div><div class="sub">${city}</div>
<div class="grid">${['Property Type','Beds','Baths','Sq. Ft.','Year Built','County'].map((name,i)=>`<div>${svg(i)}<b>${p[['type','beds','baths','area','year','county'][i]]}<small>${name}</small></b></div>`).join('')}</div>
<a class="btn wide" href="#details" data-id="property.details.open">View All Property Details</a>
<p>${p.address} is a second-floor corner apartment at ${p.building} in Miami Beach. The ${p.area}-square-foot home has a bedroom, a separate den and two full bathrooms.<span hidden id="extra"> Wood floors and a decorative fireplace frame the living space. The listing describes garden views, a walk-in closet and in-unit laundry. Residents shared bicycle storage and a barbecue area.</span></p>${more}
<div class="box" style="margin-top:18px">${table([['MLS #',p.mls],['Monthly HOA',money(p.hoa)],['Sold',fields.sale.effective]])}</div></article>
<section id="location"><h2>Location</h2><div class="map">${btn('property.map','Show Location Map','blue')}</div></section>
<section id="contact"><h2>Contact Agent</h2><div class="card">Contact Buyer’s Agent<small>Unavailable • historical listing</small>${contact} ${tour}</div></section>
<section id="details"><h2>Property Details</h2>${details.map(([name,rows])=>'<h3>'+name+'</h3>'+table(rows)).join('')}<small>* Owner supplied. All fees and rules are historical. Verify with the association.</small></section>
<section id="mortgage"><h2>Mortgage Calculator</h2>${costFields.map(([id,name,v])=>`<label>${name}${id==='loan_term'?'<select data-id="mortgage.loan_term">'+[30,25,20,15,10].map(y=>'<option value="'+y+'">'+y+' Years</option>').join('')+'</select>':`<input type=number min=0 max=${[1,3].includes(costFields.findIndex(f=>f[0]===id))?100:1000000000} step=any inputmode=decimal data-id="mortgage.${id}" value="${v}">`}</label>`).join('')}
<small>Illustrative financing. Historical taxes and dues. Enter an insurance estimate to include coverage.</small><div class="card" aria-live="polite" id="result"></div></section>
<section id="schools"><h2>Schools</h2>Confirm attendance boundaries with the school district.${p.schools.map(s=>`<div class="school">${s}</div>`).join('')}</section>
<section><h2>Walking and Transportation</h2><a data-id="property.directions" class="btn blue" href="${mapUrl}">Explore on Google Maps</a></section>
<section><h2>Schedule a Tour</h2>${tour}<small>Scheduling unavailable</small><h2>Similar Listings</h2>Live listings unavailable<h2>Similar Recently Sold Listings</h2>Comparable sales unavailable</section>
<footer>${logo}<p>Independent design study based on Discover Homes Miami. No affiliation with the brokerage. Historical information only.</p><a data-id="property.source" href="${fields.sale.source}">Sale history</a> · <a href="${fields.address.source}" data-id="property.record">Listing details</a> · <a href="#home" data-id="property.home">Home</a></footer>
<aside>${contact}${tour}</aside>`
function calculate(){
 const inputs=[...document.querySelectorAll('#mortgage input,#mortgage select')]
 if(inputs.some(i=>!i.value||!i.validity.valid)){ $('#result').textContent='Enter values in range (percentages 0–100).';return }
 const [price,down,...rest]=inputs.map(i=>+i.value)
 const {loan,pi,hoa,tax,insurance,total}=monthly(price,down,...rest)
 const x=total?100*pi/total:0
 $('#result').innerHTML=`Estimated monthly payment<output>${money(total)}</output><small>Principal & interest • Other costs</small><div class="bar" style="background:linear-gradient(to right,var(--blue) ${x}%,#555 ${x}%)"></div>`+table([['Down payment',money(price*down/100)],['Loan principal',money(loan)],['Principal & interest',money(pi)],['Taxes',money(tax)],['Insurance',money(insurance)],['HOA',money(hoa)]])
}
$('#mortgage').oninput=calculate
calculate()
