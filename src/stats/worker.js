// Receives page totals from src/visit.js and gives them to the owner's page, /stats/.
// The address and the browser line of a visitor are read here and never stored.
const site='https://astrakhan.namre.app',keep=730*864e5
const hex=b=>Array.from(new Uint8Array(b),n=>n.toString(16).padStart(2,'0')).join('')
const digest=async t=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))
// Days follow Astrakhan, UTC+4 all year.
const dayOf=t=>new Date(t+4*36e5).toISOString().slice(0,10)
let known={}
async function saltOf(db,day){
 if(known.day===day)return known.salt
 const made=await db.prepare('INSERT OR IGNORE INTO salts VALUES(?,?)').bind(day,hex(crypto.getRandomValues(new Uint8Array(16)))).run()
 const {salt}=await db.prepare('SELECT salt FROM salts WHERE day=?').bind(day).first()
 // The first visit of a day forgets the salts before it, and with them who the visitors were.
 if(made.meta.changes)await db.batch([
  db.prepare('DELETE FROM salts WHERE day<?').bind(day),
  db.prepare('DELETE FROM pages WHERE start<?').bind(Date.now()-keep)])
 known={day,salt};return salt
}
export function agent(ua){
 const pick=(rows,other)=>rows.find(([r])=>r.test(ua))?.[1]||other
 const tablet=/iPad|Tablet|Android(?!.*Mobile)/.test(ua)
 return {
  device:tablet?'tablet':/Mobi|iPhone|Android/.test(ua)?'phone':'desktop',
  os:pick([[/Android/,'Android'],[/iPhone|iPad/,'iOS'],[/Windows/,'Windows'],[/Mac OS X/,'macOS'],[/CrOS/,'ChromeOS'],[/Linux/,'Linux']],''),
  browser:pick([[/SamsungBrowser/,'Samsung Browser'],[/YaBrowser|YaApp|YaSearch/,'Яндекс'],[/MiuiBrowser/,'Mi Browser'],[/OPR|Opera/,'Opera'],[/Edg/,'Edge'],[/Firefox|FxiOS/,'Firefox'],[/Chrome|CriOS/,'Chrome'],[/Safari/,'Safari']],''),
  // Some apps open links in a window of their own and hide where the link was.
  app:pick([[/VKAndroidApp|vkclient|VKApp/i,'vk.com'],[/Instagram/,'instagram.com'],[/FBAN|FBAV/,'facebook.com'],[/OKApp|odnoklassniki/i,'ok.ru'],[/Telegram/,'t.me'],[/WhatsApp/,'whatsapp.com']],'')
 }
}
const text=(v,max)=>typeof v==='string'?v.replace(/[\p{C}<>]/gu,'').trim().slice(0,max):''
const whole=(v,max)=>Number.isFinite(v)?Math.max(0,Math.min(max,Math.round(v))):0
// Anyone can send anything here. Only the expected shape gets through.
export function clean(raw){
 let m;try{m=JSON.parse(raw)}catch{return null}
 if(!m||!/^[0-9a-f]{24}$/.test(m.id)||!/^\/[a-z./]{0,40}$/.test(m.path))return null
 const facts={}
 if(m.facts&&typeof m.facts==='object')for(const [k,v] of Object.entries(m.facts).slice(0,200))
  if(/^[a-z]:[\p{L}\p{N} _.,:-]{1,90}$/u.test(k)&&Array.isArray(v))facts[k]=[whole(v[0],9999),whole(v[1],86400)]
 return {id:m.id,seq:whole(m.seq,1e6),path:m.path,lang:m.lang==='en'?'en':'ru',ref:/^[a-z0-9.-]{1,80}$/.test(m.ref)?m.ref:'',tag:text(m.tag,60),
  active:whole(m.active,86400),ready:whole(m.ready,6e5),stage:['loading','building','ready','failed'].includes(m.city)?m.city:'',facts}
}
async function count(req,env){
 const ua=req.headers.get('user-agent')||''
 if(req.headers.get('origin')!==site||!ua||/bot|crawl|spider|headless|preview|lighthouse/i.test(ua))return
 if(+req.headers.get('content-length')>16000)return
 const raw=await req.text(),m=raw.length<=16000&&clean(raw)
 if(!m)return
 const now=Date.now(),a=agent(ua),salt=await saltOf(env.DB,dayOf(now))
 const visitor=(await digest([salt,req.headers.get('cf-connecting-ip'),ua].join('|'))).slice(0,16)
 await env.DB.prepare(`INSERT INTO pages VALUES(?1,?2,?3,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15,?16,?17)
  ON CONFLICT(id) DO UPDATE SET last=?3,seq=?4,active=?14,ready=?15,stage=?16,facts=?17 WHERE seq<?4`)
  .bind(m.id,visitor,now,m.seq,m.path,m.lang,m.ref||a.app,m.tag,req.cf?.country||'',req.cf?.city||'',a.device,a.os,a.browser,m.active,m.ready,m.stage,JSON.stringify(m.facts)).run()
}
const step=4000
async function report(req,env,url){
 const key=(req.headers.get('authorization')||'').replace(/^Bearer /,'')
 if(!env.KEY||await digest(key)!==await digest(env.KEY))return new Response('',{status:401})
 const n=k=>+url.searchParams.get(k)||0
 const {results}=await env.DB.prepare('SELECT * FROM pages WHERE start>=? AND (start,id)<(?,?) ORDER BY start DESC,id DESC LIMIT '+step)
  .bind(n('since'),n('before')||9e15,url.searchParams.get('id')||'').all()
 return Response.json({rows:results,more:results.length===step})
}
export default {async fetch(req,env){
 const url=new URL(req.url),cors={'access-control-allow-origin':site,'access-control-allow-headers':'authorization','access-control-max-age':'86400','cache-control':'no-store'}
 let res
 if(url.pathname==='/v'&&req.method==='POST'){
  try{await count(req,env)}catch(e){console.error(e)}
  res=new Response(null,{status:204})
 }else if(url.pathname==='/data'&&req.method==='OPTIONS')res=new Response(null,{status:204})
 else if(url.pathname==='/data'&&req.method==='GET')res=await report(req,env,url)
 else res=new Response('',{status:404})
 res=new Response(res.body,res)
 for(const [k,v] of Object.entries(cors))res.headers.set(k,v)
 return res
}}
