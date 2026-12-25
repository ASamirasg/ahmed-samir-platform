import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', args:['--no-sandbox','--disable-dev-shm-usage'], headless:'new'});
const p = await b.newPage();
await p.setViewport({width:390,height:844,deviceScaleFactor:2});
const pages=['/','/articles/','/courses/','/courses/access-360/','/roadmaps/','/articles/odn-and-pon/','/about/','/contact/','/search/'];
for (const u of pages){
  await p.goto('http://localhost:4324'+u,{waitUntil:'networkidle0'});
  const r=await p.evaluate(()=>({sw:document.documentElement.scrollWidth, iw:window.innerWidth, t:document.title.slice(0,40)}));
  console.log(u, JSON.stringify(r));
}
// nav toggle
await p.goto('http://localhost:4324/',{waitUntil:'networkidle0'});
await p.click('.nav-toggle'); await new Promise(r=>setTimeout(r,300));
const navOpen = await p.evaluate(()=>{const n=document.getElementById('primary-nav');const cs=getComputedStyle(n);return {open:n.dataset.open, display:cs.display, h:n.getBoundingClientRect().height, exp:document.querySelector('.nav-toggle').getAttribute('aria-expanded')}});
console.log('NAV', JSON.stringify(navOpen));
await p.screenshot({path:'/tmp/m-nav.png'});
await p.goto('http://localhost:4324/articles/',{waitUntil:'networkidle0'});
await p.screenshot({path:'/tmp/m-articles.png'});
await b.close();
