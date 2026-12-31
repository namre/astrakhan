// Counts visits for the owner of the site. No cookies and no visitor id: see README, «Статистика».
// Every page load keeps one running total and sends all of it each time, so a lost, repeated or
// late message changes nothing. The page's clock has one state:
//   on -> idle    two minutes without a touch, and nothing is playing
//   on, idle -> off    the tab is hidden: the total is sent, the page may never come back
//   idle, off -> on    a touch, or the tab is shown again
// The pages report through window.visits.push([kind,data]), also before this file has loaded:
//   ['see',{y,w,o}]   what is on the screen now: year, way of moving, open card. Its time is measured.
//   ['did','d:share'] a single action
(()=>{
 const early=window.visits||[],home='https://count.namre.app/v'
 // The archive inside the city reports to the city. Any other frame, such as /speed/, is not a visit.
 if(window.parent!==window){
  const up=e=>{if(e[0]==='did')try{window.parent.visits?.push(e)}catch{}}
  if(location.pathname.endsWith('/archive.html'))early.forEach(up)
  window.visits={push:up};return
 }
 const off='astrakhan.nocount',here=new URL(location.href),params=here.searchParams
 const stored=(box,key,drop)=>{try{const v=window[box].getItem(key);if(drop)window[box].removeItem(key);return v||''}catch{return ''}}
 // Before the automatic change of language the page left the address it was opened from.
 const from=stored('sessionStorage','astrakhan.from',true)||document.referrer
 const tag=params.get('from')||[params.get('utm_source'),params.get('utm_campaign')].filter(Boolean).join(' / ')
 // A tag describes one arrival. Without it a copied address does not repeat the source.
 const tags=[...params.keys()].filter(k=>k==='from'||k.startsWith('utm_'))
 if(tags.length){
  for(const k of tags)params.delete(k)
  history.replaceState(history.state,'',here.pathname+here.search+location.hash)
 }
 if(location.hostname!=='astrakhan.namre.app'||navigator.webdriver||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||stored('localStorage',off)){
  window.visits={push(){}};return
 }
 let ref='';try{const host=new URL(from).hostname;if(host!==location.hostname)ref=host}catch{}
 const id=Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,'0')).join('')
 const facts={},root=document.documentElement
 let state=document.hidden?'off':'on',mark=performance.now(),touched=mark,active=0,ready=0,seq=0,news=false,now={}
 const fact=k=>facts[k]||=[0,0]
 function tally(){
  const t=performance.now(),s=state==='on'?(t-mark)/1000:0
  mark=t;active+=s
  if(s)for(const [k,v] of Object.entries(now))if(v)fact(k+':'+v)[1]+=s
 }
 function go(next){
  if(next===state)return
  tally();state=next
  if(next==='on')touched=mark
  if(next==='off')send()
 }
 function send(){
  tally();news=false
  const rounded=Object.fromEntries(Object.entries(facts).map(([k,[n,s]])=>[k,[n,Math.round(s)]]))
  const text=JSON.stringify({id,seq:++seq,path:location.pathname,lang:root.lang,ref,tag:tag.slice(0,60),active:Math.round(active),ready,city:root.dataset.city||'',facts:rounded})
  // Plain text needs no preliminary request, and a beacon outlives the page.
  try{if(!navigator.sendBeacon(home,text))throw 0}catch{fetch(home,{method:'POST',mode:'no-cors',keepalive:true,body:text}).catch(()=>{})}
 }
 const take={
  see(next){
   tally()
   for(const [k,v] of Object.entries(next))if(now[k]!==v){now[k]=v;if(v){fact(k+':'+v)[0]++;news=true}}
  },
  did(key){fact(key)[0]++;news=true}
 }
 window.visits={push([kind,data]){take[kind]?.(data)}}
 early.forEach(window.visits.push)
 function cityReady(){
  if(root.dataset.city!=='ready')return root.dataset.city==='failed'
  return ready=Math.round(performance.getEntriesByName('city-ready')[0]?.startTime||performance.now())
 }
 if(root.dataset.city&&!cityReady()){
  const watch=new MutationObserver(()=>{if(cityReady()){watch.disconnect();news=true}})
  watch.observe(root,{attributeFilter:['data-city']})
 }
 for(const type of ['pointerdown','pointermove','keydown','wheel'])addEventListener(type,()=>{touched=performance.now();if(state==='idle')go('on')},{passive:true,capture:true})
 document.addEventListener('visibilitychange',()=>go(document.hidden?'off':'on'))
 addEventListener('pagehide',()=>go('off'))
 addEventListener('pageshow',()=>{if(!document.hidden)go('on')})
 document.addEventListener('play',e=>{if(e.target.id==='movie')take.did('d:film')},true)
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[href^=http]');if(a&&a.hostname!==location.hostname)take.did('x:'+a.hostname)},true)
 addEventListener('error',e=>{if(e.filename?.includes('/app.js'))take.did('d:error')})
 setInterval(()=>{
  const playing=()=>[...document.querySelectorAll('audio,video')].some(a=>!a.paused)
  if(state==='on'&&performance.now()-touched>120000&&!playing())go('idle')
  // A phone may kill the page without a word, so news is not kept for long.
  if(news&&state!=='off')send()
 },30000)
 send()
})()
