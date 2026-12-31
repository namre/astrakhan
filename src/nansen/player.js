const $=id=>document.getElementById(id)
const {shots,labels,places}=JSON.parse($('data').textContent)
const en=document.documentElement.lang==='en'
const path='/nansen/',prefix=en?'/en/':'/',query=en?'':'?lang=ru'
const {home,share,detail,reset,refs,close,more,less,prev,next,again,play,pause,resume,mute,listen,filmLabel,stopFilm,archive,book,library,directory,card,original,author,date,credit,copied,finished,info,walk,failed,chapter}=labels
const icons={
 prev:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',
 play:'M6 4v16l13-8Z',pause:'M8 5v14M16 5v14',
 more:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
 less:'M9 3v6H3m18 0h-6V3M3 15h6v6m6 0v-6h6',
 pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
 zoom:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0m-2 5 6 6M7 10h6m-3-3v6',
 reset:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0m-2 5 6 6M7 10h6',
 refs:'M12 6Q6 3 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14',
 share:'M12 15V2m-5 5 5-5 5 5M5 10H3v11h18V10h-2',
 mute:'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6',
 volume:'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
 map:"M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17", film:'M3 5h18v14H3ZM10 9l5 3-5 3Z',link:'M5 19 19 5M5 5h14v14'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
function button(id,k,title,show=true){
 const b=$(id)
 b.title=title
 b.setAttribute('aria-label',title)
 b.innerHTML=(k?icon(k):'')+(show?'<span>'+title+'</span>':'')
}
function notice(msg){
 (atlas.open?atlas:document.body).append($('toast'))
 $('toast').textContent=msg;$('toast').hidden=false
 clearTimeout(notice.timer);notice.timer=setTimeout(()=>$('toast').hidden=true,3200)
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),saver=navigator.connection?.saveData
const voice=$('voice'),bed=$('ambience'),film=$('film'),glass=$('glass'),lens=$('lens'),reel=$('reel')
const num=i=>String(i+1).padStart(2,'0')
const find=()=>Math.max(0,shots.findIndex(x=>location.hash==='#6d'+x.n))
const bar=document.querySelector('.rail i')
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h))
const ease=v=>.5-.5*Math.cos(Math.PI*clamp(v,0,1))
const indexOf=n=>shots.findIndex(x=>x.n===n)
const placeOf=n=>places.find(p=>p.shots.includes(n))
const scan=n=>path+'scans/'+n+'.jpg'
let filmAttempt=0,filmDone=false,filmExit=0
let current=-1,playing=false,muted=false,ended=false,movie=false,time=0,start=0,tick,ms=0,ready=false
let animating=false,solo=false,startedAt=0,hi=false,token=0,motion=true
let scale=1,x=0,y=0,drag=null,stalled=false
function controls(){
 button('play',playing?'pause':'play',playing?pause:ended?again:time>0?resume:play)
 button('mute',muted?'mute':'volume',muted?listen:mute,false)
 $('mute').setAttribute('aria-pressed',muted)
 const active=movie||solo||(playing&&motion)
 button('moviePlay',active?'pause':'film',active?stopFilm:version==='scan'&&!clipURL()?labels.motion:filmLabel)
 $('moviePlay').setAttribute('aria-pressed',active)
}
function expand(value){
 document.body.classList.toggle('expanded',value)
 button('expand',value?'less':'more',value?less:more,false)
 if(value)loadFull()
}
const versions=['scan','mono','color']
const preference='nansen-version'
let version='color'
try{
 const saved=localStorage.getItem(preference)
 if(versions.includes(saved))version=saved
}catch{}
const previewURL=row=>version==='scan'?'/img/'+row.id+'.webp':path+'small/'+row.n+'.webp'
const fullURL=row=>version==='scan'?scan(row.n):path+'colour/'+row.n+'.webp'
function selectVersion(value,save=false){
 const changedSource=(version==='scan')!==(value==='scan')
 version=value
 document.body.dataset.version=value
 for(const key of versions)$(key+'Mode').setAttribute('aria-pressed',key===value)
 $('credit').textContent=[labels.edition,credit,...(version==='color'?[labels.colorInfo]:[])].join(' · ')
 if(save)try{localStorage.setItem(preference,value)}catch{}
 if(current<0)return
 if(movie||solo){motion=false;stopMotion()}
 if(changedSource){
  if(playing||time>0)filmDone=true
  effects.clear();$('clipTag').hidden=true
  loadPhoto(shots[current])
 }
 controls()
}
function loadFull(){
 const id=token,im=$('original')
 if(hi)return
 hi=true
 const src=fullURL(shots[current]),full=new Image()
 full.src=src
 full.decode().then(()=>{
  if(id!==token)return
  im.src=src;glass.dataset.quality='full';ready=true
 }).catch(()=>{
  if(id!==token)return
  hi=false
  if(!ready&&glass.dataset.quality==='failed')fallback()
  else if(ready)notice(failed)
 })
}
function fallback(){
 if(version==='scan'){notice(failed);return}
 selectVersion('scan')
 notice(labels.showingScan)
}
function loadPhoto(row){
 ready=false;hi=false
 const id=++token,im=$('original')
 glass.dataset.quality='preview'
 glass.style.setProperty('--aspect',row.aspect)
 im.alt=row.copy[0]+' · 6d'+row.n
 im.src=previewURL(row)
 im.decode().then(()=>{
  if(id!==token)return
  ready=true
  if(!saver&&glass.clientWidth*devicePixelRatio>1400)loadFull()
  const next=shots[current+1]
  if(!saver&&next)setTimeout(()=>{
   if(id!==token)return
   const img=new Image();img.fetchPriority='low';img.src=previewURL(next)
  },900)
 }).catch(()=>{
  if(id!==token||ready)return
  glass.dataset.quality='failed'
  loadFull()
 })
 if(scale>1||document.body.classList.contains('expanded'))loadFull()
}
function transform(z,dx,dy){
 lens.style.transform='translate3d('+dx*100+'%,'+dy*100+'%,0) scale('+z+')'
}
function zoom(z,fx=.5,fy=.5){
 const to=clamp(z,1,6)
 x=clamp(fx-(fx-x)*to/scale,1-to,0)
 y=clamp(fy-(fy-y)*to/scale,1-to,0)
 scale=to;transform(scale,x,y)
 glass.classList.toggle('zoomed',scale>1)
 button('detail',scale>1?'reset':'zoom',scale>1?reset:detail)
 $('detail').setAttribute('aria-pressed',scale>1)
 $('out').disabled=scale===1;$('in').disabled=scale===6
 if(scale>1)loadFull()
}
function changeZoom(z,fx,fy){
 halt()
 motion=false
 if(solo||movie||scale===1)stopMotion()
 if(!reduce.matches)lens.style.transition='transform .32s ease'
 zoom(z,fx,fy)
}
glass.onpointerdown=e=>{
 if(e.button!==0||!film.hidden)return
 if(scale>1){glass.setPointerCapture(e.pointerId);lens.style.transition='none'}
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,startX:x,startY:y}
}
glass.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId||scale<=1)return
 x=clamp(drag.startX+(e.clientX-drag.x)/glass.clientWidth,1-scale,0)
 y=clamp(drag.startY+(e.clientY-drag.y)/glass.clientHeight,1-scale,0)
 transform(scale,x,y)
}
glass.onpointercancel=()=>{drag=null}
glass.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const d=drag;drag=null
 if(Math.hypot(d.x-e.clientX,d.y-e.clientY)>6)return
 const r=glass.getBoundingClientRect()
 changeZoom(scale===1?2.45:1,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)
}
glass.addEventListener('wheel',e=>{
 if(scale===1&&!e.ctrlKey&&!document.body.classList.contains('expanded'))return
 e.preventDefault()
 const r=glass.getBoundingClientRect()
 changeZoom(scale*Math.exp(-e.deltaY*.002),(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)
},{passive:false})
/* @MOTION@ */
function clipURL(){
 const row=shots[current]
 if(!row.video)return ''
 if(version==='scan')return row.n===226?path+'kutum.mp4':''
 return path+'motion/'+row.n+'.mp4'
}
function tag(text){
 if($('clipTag').textContent!==text)$('clipTag').textContent=text
 $('clipTag').hidden=!text
}
function camera(p,t=p*ms){
 const r=shots[current],a=r.camera,b=r.focus
 const sweep=ease((p-.08)/.77),push=ease(p/.81)
 const z=1+(a[2]-1)*push
 const fx=a[0]+(b[0]-a[0])*sweep,fy=a[1]+(b[1]-a[1])*sweep
 transform(z,(1-z)*fx,(1-z)*fy)
 if(version!=='scan'&&(solo||!saver)){
  effects.draw(r.n,t,ease(p*5))
  tag(labels.motionInfo)
 }
}
function endFilm(){
 filmAttempt++
 cancelAnimationFrame(filmExit)
 movie=false;film.pause();film.hidden=true;film.style.opacity=0
 tag('')
}
function stopMotion(){
 cancelAnimationFrame(animating)
 solo=false;endFilm();effects.clear()
 lens.style.transition='none'
 zoom(1);controls()
}
// Fade the last pose back to the print. Never play a stroke or a step backwards.
function finishFilm(){
 if(!movie)return
 const id=filmAttempt,at=performance.now()
 const leave=now=>{
  if(id!==filmAttempt||!movie)return
  const p=(now-at)/540
  film.style.opacity=1-ease(p)
  if(p<1)filmExit=requestAnimationFrame(leave)
  else{motion=false;stopMotion()}
 }
 filmExit=requestAnimationFrame(leave)
}
function playFilm(){
 const src=clipURL()
 if(!src||movie)return
 const id=++filmAttempt
 filmDone=true;movie=true;film.muted=true
 effects.clear();tag('');transform(1,0,0)
 film.style.opacity=0
 if(film.error||film.getAttribute('src')!==src)film.src=src
 else film.currentTime=0
 const error=()=>{
  if(id!==filmAttempt||!movie)return
  endFilm()
  if(!playing)motion=false
  controls();notice(labels.movieError)
 }
 film.onended=()=>{if(id===filmAttempt)finishFilm()}
 film.onerror=error
 film.play().then(()=>{
  if(id!==filmAttempt||!movie)return
  film.hidden=false;film.style.opacity=1
  tag(labels.clipInfo)
 }).catch(e=>{if(e.name!=='AbortError')error()})
 controls()
}
function preview(){
 if(solo||movie||(playing&&motion)){motion=false;stopMotion();return}
 stopMotion();motion=true
 if(clipURL()){playFilm();return}
 if(playing){controls();return}
 solo=true;startedAt=performance.now();controls()
 function pan(now){
  if(!solo)return
  const p=(now-startedAt)/10500
  if(p>=1){motion=false;stopMotion();return}
  camera(ease(p<.64?p/.64:(1-p)/.36),now-startedAt)
  animating=requestAnimationFrame(pan)
 }
 animating=requestAnimationFrame(pan)
}
function read(){
 if(!playing||muted)return
 bed.volume=.1;bed.play().catch(()=>{})
 if(time/1000>=voice.duration){stalled=true;return}
 if(Math.abs(voice.currentTime-time/1000)>.16)voice.currentTime=time/1000
 voice.play().catch(e=>{if(e.name!=='AbortError'&&playing&&!muted){notice(failed);stalled=true}})
}
function frame(now){
 if(!playing)return
 const voiced=!muted&&!voice.error&&!stalled
 if(voiced&&!voice.ended){
  time=voice.currentTime*1000;start=now-time
 }else time=Math.max(0,now-start)
 const p=clamp(time/ms,0,1)
 bar.style.transform='scaleX('+p+')'
 if(motion&&ready&&!movie){
  if(clipURL()&&!saver&&!filmDone&&time<ms-6300){
   if(time>=630)playFilm()
  }else camera(p)
 }
 if(p===1&&(!voiced||voice.ended)){
  if(current<shots.length-1)return openShot(current+1,true)
  halt();time=0;ended=true;motion=false;stopMotion();notice(finished);return
 }
 tick=requestAnimationFrame(frame)
}
function halt(){
 if(!playing)return
 playing=false;cancelAnimationFrame(tick);voice.pause();bed.pause()
 if(movie)film.pause()
 controls()
}
function run(){
 if(ended)openShot(0)
 if(playing)return halt()
 if(time===0||solo){stopMotion();motion=!reduce.matches;filmDone=false}
 playing=true;start=performance.now()-time
 if(movie&&!film.ended){
  const id=filmAttempt
  film.play().then(()=>{
   if(id===filmAttempt&&movie){film.hidden=false;film.style.opacity=1;tag(labels.clipInfo)}
  }).catch(e=>{if(id===filmAttempt&&e.name!=='AbortError'){motion=false;stopMotion()}})
 }
 read();controls();tick=requestAnimationFrame(frame)
}
function openShot(i,go=false){
 if(!shots[i])return
 halt()
 const row=shots[i],n=row.n
 current=i;time=0;ended=false;filmDone=false;motion=false;stalled=false;drag=null
 stopMotion();bar.style.transform='scaleX(0)'
 if(film.hasAttribute('src')){film.removeAttribute('src');film.load()}
 if(scrollY>0)window.scrollTo(0,0)
 history.replaceState(null,'','#6d'+n)
 ;(window.visits??=[]).push(['see',{n:String(n)}])
 $('counter').textContent=num(i)+' / '+shots.length
 $('serial').textContent='6d'+n
 $('title').textContent=row.copy[0];$('text').textContent=row.copy[1]
 button('place','pin',row.copy[2]);$('place').title=labels.mapHeading
 $('reading').textContent=labels.by+' · '+(en&&row.pages.length>1?'pp. ':labels.pages)+row.pages.join(', ')
 $('previous').disabled=i===0
 button('next','next',i===shots.length-1?again:next,false)
 for(let j=0;j<shots.length;j++)reel.children[j].setAttribute('aria-current',i===j)
 const b=reel.children[i]
 reel.scrollLeft=b.offsetLeft-reel.offsetLeft-(reel.clientWidth-b.clientWidth)/2
 loadPhoto(row)
 voice.src=path+row.track
 const bg=path+([224,225,227].includes(n)?'town':'water')+'.mp3'
 if(bed.getAttribute('src')!==bg)bed.src=bg
 ms=15000
 voice.onloadedmetadata=()=>{if(current===i&&isFinite(voice.duration))ms=Math.max(9500,voice.duration*1000+1200)}
 controls()
 if(go)run()
}
function sources(){
 halt();motion=false;stopMotion()
 const r=shots[current]
 $('refSerial').textContent='6d'+r.n+' · '+date
 $('refTitle').textContent=r.copy[0]
 $('reference').textContent=info
 const list=$('links')
 list.replaceChildren()
 function add(label,url){
  const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener noreferrer'
  a.insertAdjacentHTML('beforeend',icon('link'))
  list.append(a)
 }
 for(const p of r.pages)add(book+' · '+labels.pages+p,'https://runeberg.org/gjennemkau/0'+(p+(p>=145?30:28))+'.html')
 if(r.plate)add(labels.plate,'https://runeberg.org/gjennemkau/0'+r.plate+'.html')
 add(labels.scan,scan(r.n))
 add(archive,prefix+'archive.html'+query+'#'+r.id)
 add(original,r.url)
 add(library+' · '+(3009+r.n),'https://api.nb.no/catalog/v1/metadata/URN:NBN:no-nb_nansen_'+(3009+r.n)+'/mods')
 if(r.n>=233&&r.n!==234)add(directory,'https://archive.org/details/01006806619/page/n237/mode/1up')
 if(r.extra)add(card,prefix+'archive.html'+query+'#'+r.extra)
 add(labels.mapSource,prefix+'archive.html'+query+'#leaf3-399')
 add(author,prefix+query+'#life-nansen')
 add(walk,prefix+query+'#nansen')
 $('note').textContent=credit+' · '+labels.colorNote+' '+labels.motionNote+(r.video?' · '+labels.clipInfo:'')
 $('refs').showModal()
}
const atlas=$('atlas'),box=$('mapbox'),paper=$('paper')
function mapAddress(n){
 const url=new URL(location.href)
 if(n)url.searchParams.set('map','1')
 else url.searchParams.delete('map')
 url.hash='6d'+(n||shots[current].n)
 history.replaceState(null,'',url)
}
atlas.addEventListener('close',()=>{if(!atlas.open)mapAddress()})
let area,ratio=1,mx=0,my=0,pan=null
function distribute(){
 const w=box.clientWidth,h=box.clientHeight
 mx=clamp(mx,Math.min(w-963*ratio,0),Math.max(w-963*ratio,0))
 my=clamp(my,Math.min(h-1250*ratio,0),Math.max(h-1250*ratio,0))
 Object.assign(paper.style,{width:963*ratio+'px',height:1250*ratio+'px',left:mx+'px',top:my+'px'})
}
function mapZoom(f,cx=box.clientWidth/2,cy=box.clientHeight/2){
 const r=clamp(ratio*f,Math.min(box.clientWidth/963,box.clientHeight/1250),5)
 mx=cx+(mx-cx)*r/ratio;my=cy+(my-cy)*r/ratio;ratio=r;distribute()
}
function placePaper(full=false){
 // Coordinates in the 963 × 1250 reference copy of plate 399, not geodetic coordinates.
 const w=box.clientWidth,h=box.clientHeight
 const [x,y]=full?[412,448]:area.plan
 ratio=full?Math.min((w-26)/686,(h-45)/601):Math.min(3.2,w/285,h/250)
 mx=w/2-x*ratio;my=(h-25)/2-y*ratio;distribute()
}
function showArea(a,n,center=false){
 area=a;mapAddress(n)
 $('area').textContent=a.name;$('reason').textContent=a.note
 $('precision').textContent=labels[a.kind]
 for(const b of document.querySelectorAll('[data-district]'))b.setAttribute('aria-current',a.key===b.dataset.district)
 const city=$('openCity')
 city.hidden=!a.xz
 if(a.xz)city.href=prefix+query+'#photo-6d'+n
 else city.removeAttribute('href')
 $('nearby').replaceChildren()
 for(const id of a.shots){
  const i=indexOf(id),b=thumb(shots[i],i)
  b.setAttribute('aria-current',n===id)
  b.setAttribute('aria-label',labels.openShot+' · '+b.title)
  b.onclick=()=>{atlas.close();openShot(i)}
  $('nearby').append(b)
 }
 const pts=p=>p.map(x=>x.join(',')).join(' ')
 $('traces').innerHTML=places.filter(p=>p.plan).map(p=>{
  const head=p.key==='bank'?' 211,566 190,561 198,582':''
  const points=pts(p.trace)+head
  return '<polyline class="lead" points="'+pts([p.label,p.plan])+'"/><polyline class="line'+(p===a?' selected':'')+'" points="'+points+'"/>'+(p===a?'<polyline class="line hot" points="'+points+'"/>':'')
 }).join('')
 $('mapSide').scrollTop=0
 if(center||!a.plan){placePaper(!a.plan);atlas.scrollTop=0}
}
function showMap(){
 halt();motion=false;stopMotion()
 if(!$('plan').hasAttribute('src')){
  $('plan').onerror=()=>{box.hidden=true;$('caution').textContent=labels.mapFailed}
  $('plan').src=path+'plan-1925.jpg'
 }
 atlas.showModal();atlas.scrollTop=0
 const n=shots[current].n
 showArea(placeOf(n),n);placePaper(true)
}
box.onpointerdown=e=>{
 if(e.target.closest('button'))return
 box.setPointerCapture(e.pointerId)
 pan=[e.clientX-mx,e.clientY-my,e.pointerId]
}
box.onpointermove=e=>{if(pan&&pan[2]===e.pointerId){mx=e.clientX-pan[0];my=e.clientY-pan[1];distribute()}}
box.onpointerup=box.onpointercancel=()=>{pan=null}
box.addEventListener('wheel',e=>{
 e.preventDefault();const r=box.getBoundingClientRect()
 mapZoom(Math.exp(clamp(-e.deltaY*.002,-.5,.5)),e.clientX-r.left,e.clientY-r.top)
},{passive:false})
window.addEventListener('resize',()=>{if(atlas.open)placePaper(true)})
function thumb(s,i){
 const b=document.createElement('button')
 b.title=num(i)+' · '+s.copy[0]+(s.video?' · '+labels.filmBadge:'');b.setAttribute('aria-label',b.title)
 b.className='print'+(s.video?' hasVideo':'')
 b.style.backgroundPosition=(i%5*25)+'% '+(Math.floor(i/5)*50)+'%'
 b.innerHTML='<span>'+num(i)+'</span>'
 return b
}
places.forEach(p=>{
 const list=p.shots.map(n=>num(indexOf(n)))
 const compact=list.length>2?list[0]+' · '+list[1]+'–'+list.at(-1):list.join(' · ')
 const show=()=>showArea(p,p.shots.includes(shots[current].n)?shots[current].n:p.shots[0],true)
 const b=document.createElement('button')
 b.innerHTML=p.name+'<span>'+compact+'</span>'
 b.dataset.district=p.key;b.onclick=show;$('districts').append(b)
 if(!p.label)return
 const marker=document.createElement('button')
 marker.style.left=p.label[0]/963*100+'%';marker.style.top=p.label[1]/1250*100+'%'
 marker.dataset.district=p.key;marker.title=p.name;marker.textContent=compact
 marker.setAttribute('aria-label',p.name+' · '+compact)
 marker.onclick=show;$('pins').append(marker)
})
$('mapHeading').textContent=labels.mapHeading+' · 1925'
$('plan').alt=labels.plan
$('oldPlan').href=prefix+'archive.html'+query+'#leaf3-399';$('oldPlan').textContent=labels.mapSource
$('caution').textContent=labels.mapNote
$('openCity').innerHTML=icon('map')+labels.cityLink+icon('next')
button('mapShare','share',share,false)
$('mapShare').onclick=()=>$('share').click()
$('mapClose').setAttribute('aria-label',close)
$('mapReset').textContent=labels.allMap
$('mapReset').onclick=()=>placePaper(true)
for(const [id,f] of [['mapIn',1.45],['mapOut',.69],['in',1.6],['out',.625]]){
 const b=$(id)
 b.textContent=f>1?'+':'−';b.title=f>1?labels.zoomIn:labels.zoomOut;b.setAttribute('aria-label',b.title)
 b.onclick=()=>id.startsWith('map')?mapZoom(f):changeZoom(scale*f)
}
$('home').href=prefix+query+'#nansen'
$('homeLabel').textContent=home;$('home').setAttribute('aria-label',home)
$('date').textContent=date
$('versions').setAttribute('aria-label',labels.versions)
for(const key of versions){
 const mode=$(key+'Mode')
 mode.textContent=labels[mode.id]
 mode.onclick=()=>selectVersion(key,true)
}
$('colorMode').title=labels.colorInfo
selectVersion(version)
$('clipTag').textContent=labels.clipInfo
button('share','share',share)
button('previous','prev',prev,false)
button('sources','refs',refs)
button('mapOpen','map',labels.mapHeading)
$('close').setAttribute('aria-label',close)
expand(false)
$('sources').onclick=sources
$('place').onclick=$('mapOpen').onclick=showMap
$('expand').onclick=()=>expand(!document.body.classList.contains('expanded'))
$('previous').onclick=()=>openShot(current-1,playing)
$('next').onclick=()=>openShot((current+1)%shots.length,playing)
$('play').onclick=run
$('detail').onclick=()=>changeZoom(scale===1?2.45:1,...shots[current].focus)
$('mute').onclick=()=>{muted=!muted;if(muted){bed.pause();voice.pause()}else read();controls()}
$('moviePlay').onclick=preview
$('share').onclick=async()=>{
 const url=new URL(location.href)
 if(!en)url.searchParams.set('lang','ru')
 url.searchParams.set('from','share')
 try{
  if(navigator.share)await navigator.share({title:document.title,url:url.href})
  else{await navigator.clipboard.writeText(url.href);notice(copied)}
 }catch(e){if(e.name!=='AbortError')window.prompt(share,url.href)}
}
window.addEventListener('keydown',e=>{
 if($('refs').open||atlas.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='Escape'){expand(false);if(scale>1)changeZoom(1)}
 if(e.key==='ArrowRight')$('next').click()
 if(e.key==='ArrowLeft')$('previous').click()
 if(e.key===' '&&!e.target.closest('button,a')){e.preventDefault();run()}
})
window.addEventListener('hashchange',()=>{atlas.close();$('refs').close();openShot(find())})
reduce.addEventListener?.('change',()=>{if(reduce.matches){motion=false;stopMotion()}})
document.addEventListener('visibilitychange',()=>{if(document.hidden){halt();if(movie||solo)stopMotion()}})
window.addEventListener('pagehide',()=>{halt();stopMotion()})
reel.setAttribute('aria-label',chapter)
shots.forEach((s,i)=>{
 const b=thumb(s,i)
 b.onclick=()=>openShot(i,playing)
 reel.append(b)
})
openShot(find())
if(new URL(location.href).searchParams.get('map')==='1')showMap()
