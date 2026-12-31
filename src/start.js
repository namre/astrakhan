// The city has one opening state, kept on <html data-city>:
// loading (map data and code on the way) > building (the model blocks the page) > ready | failed.
// Only openCity.stage() moves it. The poster is up while the state is not final.
(() => {
 const root=document.documentElement,after={loading:['building','failed'],building:['ready','failed']}
 // The poster shows the Kremlin in 2026. A link to another year or an open archive starts bare.
 const plain=!location.hash.slice(1)&&new URLSearchParams(location.search).get('archive')!=='1'
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 let poster=null,seen=Promise.resolve()
 root.dataset.city='loading'
 if(plain){
  poster=new Image()
  poster.id='poster';poster.alt='';poster.draggable=false;poster.fetchPriority='high'
  // The same proportion where homeView() starts moving the camera back.
  poster.src=(root.lang==='en'?'../':'')+'start/'+(innerHeight/innerWidth>1.405?'narrow':'wide')+'.webp'
  document.querySelector('#city').after(poster)
  // Building blocks painting. Let a loaded poster reach the screen first, but never wait long for it.
  const paint=()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))
  seen=Promise.race([poster.decode().then(paint).catch(()=>{}),new Promise(done=>setTimeout(done,250))])
 }
 // If the app breaks before the first frame, nothing else would take the poster down.
 const broken=e=>{if(e.filename?.includes('/app.js'))openCity.stage('failed')}
 addEventListener('error',broken)
 window.openCity={seen,stage(name){
  if(!after[root.dataset.city]?.includes(name))return
  root.dataset.city=name;performance.mark('city-'+name)
  if(name==='building')return
  removeEventListener('error',broken)
  if(name==='failed')document.querySelector('h1').textContent='Не удалось открыть данные карты. Обновите страницу в современном браузере.'
  // The stylesheet fades it. By then the faded image is only taking up memory.
  if(calm)poster?.remove()
  else setTimeout(()=>poster?.remove(),1500)
 }}
})()
