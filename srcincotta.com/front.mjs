const scheduler = 'https://calendar.app.google/9LoQqFqK7fas8Ltq6'
const page = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Silvia Cincotta · New York appointments</title>
<style>
*{box-sizing:border-box}
body{background:#f8f5ec;color:#21392f;margin:0 auto;max-width:1100px;padding:0 6vw;font:17px/1.55 system-ui}
header,footer{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;padding:24px 0}
header{border-bottom:1px solid #b9bcb1}
footer{border-top:1px solid #b9bcb1;font-size:15px}
a{color:inherit;text-underline-offset:5px}
mark{background:none;color:#995233;font:italic 36px Georgia}
main{padding:clamp(40px,8vh,96px) 0}
h1,h2{font-family:Georgia,serif;font-weight:400;line-height:1.05;letter-spacing:-.045em}
h1{font-size:clamp(50px,9vw,112px);margin:0 0 36px}
h2{font-size:clamp(34px,5vw,58px);margin:12px 0 16px}
small{letter-spacing:.15em;font-size:12px;text-transform:uppercase;color:#90482f}
p{margin:0 0 26px}
.button{display:inline-block;background:#21392f;color:white;padding:14px 24px;border-radius:32px;text-decoration:none}
.button:hover{background:#854528}
</style></head><body>
<header><mark>SC</mark><a href="https://www.silviacincotta.com/">View portfolio ↗</a></header>
<main><h1>Silvia Cincotta</h1>
<small>Manhattan &nbsp; / &nbsp; Minor Rose</small>
<h2>January 16–19, 2027</h2>
<p>125 East 17th Street, New York<br>10 am – 7 pm Eastern · Two-hour appointments</p>
<a class="button" href="${scheduler}">Check available times ↗</a>
<p style="font-size:14px;margin:16px 0 0">If Google opens on an empty week, jump to the next bookable date.</p>
</main>
<footer><a href="mailto:book@srcincotta.com">book@srcincotta.com</a>
<a href="https://auth.srcincotta.com/">Private studio · Sign in with Google →</a></footer>
</body></html>`

export default {
  async fetch(request) {
    const {hostname,pathname} = new URL(request.url)
    if (!['srcincotta.com','www.srcincotta.com','book.srcincotta.com'].includes(hostname))
      return new Response('Unknown host',{status:404})
    if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405})
    if (/^\/nyc\/?$/.test(pathname)) return Response.redirect(scheduler,302)
    if (!['/','/book','/book/'].includes(pathname)) return new Response('Page not found',{status:404})
    return new Response(request.method==='HEAD'?null:page,{headers:{
      'Content-Type':'text/html; charset=utf-8',
      'Cache-Control':'no-store',
      'Referrer-Policy':'no-referrer',
      'Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'"
    }})
  }
}
