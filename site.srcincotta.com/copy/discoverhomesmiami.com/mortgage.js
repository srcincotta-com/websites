function monthly(price,percent,years,rate,taxes,hoa,insurance){
  const loan=price*(100-percent)/100, r=rate/1200, n=years*12
  const pi=r?loan*r/-Math.expm1(-n*Math.log1p(r)):loan/n
  return {loan,pi,tax:taxes/12,insurance:insurance/12,hoa,total:pi+(taxes+insurance)/12+hoa}
}
if(typeof module!=='undefined')module.exports=monthly
