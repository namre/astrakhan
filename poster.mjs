// Shoot the opening view of the built site for docs/start. Run after a change that alters it:
// npm run build && NODE_PATH=$(npm root -g) node poster.mjs
// Playwright is not a dependency of the site. NODE_PATH points at any installed copy.
import http from 'node:http'
import fs from 'node:fs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const budget=95000
// homeView() keeps one camera on screens wider than 1:1.405, so the wide shot is longer than most and cover crops
// it exactly. On taller screens the camera steps back with the height. The narrow shot is a middle phone.
const shots=[['wide',1700,780,1],['narrow',400,740,1.6]]
const types={html:'text/html; charset=utf-8',js:'text/javascript',webp:'image/webp',jpg:'image/jpeg'}
const server=http.createServer((req,res)=>{
 const file='docs'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html')
 if(file.includes('..')||!fs.existsSync(file)){res.writeHead(404);res.end();return}
 res.writeHead(200,{'content-type':types[file.split('.').pop()]||'application/octet-stream'});res.end(fs.readFileSync(file))
}).listen(0,'127.0.0.1')
await new Promise(done=>server.once('listening',done))
const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
fs.mkdirSync('docs/start',{recursive:true})
try{
 for(const [name,width,height,deviceScaleFactor] of shots){
  // Reduced motion keeps the street still and drops the previous poster at once.
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor,reducedMotion:'reduce'})
  await page.goto('http://127.0.0.1:'+server.address().port+'/?lang=ru')
  await page.waitForSelector('[data-city=ready]',{timeout:180000})
  if(await page.$eval('[data-mode=fly]',b=>b.hidden))throw Error('WebGL is not available, this is the flat plan')
  await page.addStyleTag({content:'body>:not(#city){display:none!important}'})
  const png=(await page.screenshot({timeout:120000})).toString('base64')
  const {data,quality}=await page.evaluate(async([png,budget])=>{
   const image=new Image();image.src='data:image/png;base64,'+png;await image.decode()
   const c=document.createElement('canvas');c.width=image.width;c.height=image.height;c.getContext('2d').drawImage(image,0,0)
   for(let quality=.9;quality>.3;quality-=.04){
    const data=c.toDataURL('image/webp',quality)
    if(data.length*.75<=budget)return {data,quality}
   }
   throw Error('Too large')
  },[png,budget])
  const bytes=Buffer.from(data.split(',')[1],'base64')
  fs.writeFileSync('docs/start/'+name+'.webp',bytes)
  console.log(name,bytes.length,'bytes, quality',quality.toFixed(2))
  await page.close()
 }
}finally{await browser.close();server.close()}
