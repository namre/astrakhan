const $=id=>document.getElementById(id)
const {shots,labels}=JSON.parse($('data').textContent)
const en=document.documentElement.lang==='en'
const lang=en?'en':'ru',path='/nansen/',prefix=en?'/en/':'/',query=en?'':'?lang=ru'
const {home,share,photo,both,model,slide,detail,reset,refs,close,more,less,prev,next,again,play,pause,resume,mute,listen,filmLabel,stopFilm,archive,book,library,directory,card,original,author,date,credit,copied,finished,info,walk,scene,failed,compare,chapter}=labels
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
 film:'M3 5h18v14H3ZM10 9l5 3-5 3Z',link:'M5 19 19 5M5 5h14v14'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
function button(id,k,title,show=true){
 const b=$(id)
 b.title=title
 b.setAttribute('aria-label',title)
 b.innerHTML=(k?icon(k):'')+(show?'<span>'+title+'</span>':'')
}
function notice(msg){
 $('toast').textContent=msg;$('toast').hidden=false
 clearTimeout(notice.timer);notice.timer=setTimeout(()=>$('toast').hidden=true,3200)
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),saver=navigator.connection?.saveData
let current=-1,split=60,zoom=false,playing=false,muted=false,ended=false,autoview=false,movie=false,time=0,start=0,tick,ms=0,ready=true,mode='both',narration=false
const voice=$('voice'),bed=$('ambience'),film=$('film'),glass=$('glass'),slider=$('divider'),reel=$('reel')
const num=i=>String(i+1).padStart(2,'0')
const find=()=>Math.max(0,shots.findIndex(x=>location.hash==='#6d'+x.n))
const bar=document.querySelector('.rail i')
const sleepMedia=()=>{voice.pause();bed.pause();film.pause()}
function setZoom(value){
 zoom=value;glass.classList.toggle('near',zoom)
 button('detail',zoom?'reset':'zoom',zoom?reset:detail)
 $('detail').setAttribute('aria-pressed',zoom)
 $('text').textContent=shots[current].copy[zoom?2:1]
}
function expand(value){
 document.body.classList.toggle('expanded',value)
 button('expand',value?'less':'more',value?less:more,false)
}
function position(value){
 glass.style.setProperty('--split',value+'%')
 slider.value=value
 slider.setAttribute('aria-valuetext',photo+' '+Math.round(value)+'% · '+model+' '+(100-Math.round(value))+'%')
}
function select(key){
 mode=key
 glass.classList.toggle('split',key==='both')
 for(const id of ['photo','both','model'])$(id).setAttribute('aria-pressed',id===key)
 position(key==='both'?split:key==='photo'?100:0)
}
function stopMovie(){
 movie=false;film.pause();film.hidden=true
 button('moviePlay','film',filmLabel)
}
function playMovie(){
 if(!shots[current].video)return
 select('model')
 const src=path+shots[current].n+'.mp4'
 if(film.getAttribute('src')!==src)film.src=src
 film.currentTime=0;film.muted=true
 movie=true
 button('moviePlay','pause',stopFilm)
 film.play().then(()=>{if(movie)film.hidden=false}).catch(e=>{if(e.name!=='AbortError'&&movie)stopMovie()})
}
film.onended=()=>{stopMovie();if(playing&&autoview)select('photo')}
function read(){
 if(!playing||muted)return
 bed.volume=narration ? .125 : .35
 bed.play().catch(()=>{})
 if(!narration)return
 const sec=time/1000
 if(sec>=voice.duration)return
 if(Math.abs(voice.currentTime-sec)>.18)voice.currentTime=sec
 voice.play().catch(e=>{if(e.name!=='AbortError'&&playing&&!muted)notice(failed)})
}
function controls(){
 button('play',playing?'pause':'play',playing?pause:ended?again:time>0?resume:play)
 button('mute',muted?'mute':'volume',muted?listen:mute,false)
 $('mute').setAttribute('aria-pressed',muted)
}
function frame(now){
 if(!playing)return
 const row=shots[current]
 if((!ready&&now-start<4500)||(!muted&&narration&&voice.readyState<3&&!voice.error&&!voice.ended&&now-start<4500)){
  tick=requestAnimationFrame(frame);return
 }
 time=Math.max(0,now-start)
 // Keep the filmstrip and narration in sync if a download stalls.
 if(narration&&!muted&&!voice.error&&!voice.ended&&!voice.paused&&Math.abs(time-voice.currentTime*1000)>450){
  time=voice.currentTime*1000;start=now-time
 }
 let p=Math.min(1,time/ms)
 bar.style.transform='scaleX('+p+')'
 if(autoview&&!reduce.matches){
  if(row.video&&!saver){
   if(p>.32&&autoview===true){autoview='film';playMovie()}
  }else{
   const mix=p<.24?0:p<.53?(p-.24)/.29:p<.71?1:p<.94?1-(p-.71)/.23:0
   if(mode==='both')select('photo')
   position(100*(.5+.5*Math.cos(Math.PI*mix)))
  }
 }
 if(time>=ms&&(!narration||muted||voice.ended||voice.error||voice.paused)){
  if(current<shots.length-1)return openShot(current+1,true)
  halt();time=0;ended=true;controls();notice(finished);return
 }
 tick=requestAnimationFrame(frame)
}
function halt(){
 if(!playing)return
 playing=false;cancelAnimationFrame(tick);sleepMedia();controls()
 if(autoview&&!movie&&mode==='photo'&&+slider.value>0&&+slider.value<100){
  split=+slider.value;select('both')
 }
}
function run(){
 if(ended){openShot(0);ended=false}
 if(playing)return halt()
 if(time===0){stopMovie();setZoom(false);select(reduce.matches?'both':'photo');autoview=true}
 if(!reduce.matches && !saver && shots[current].video && !movie){
  film.preload='auto';film.src=path+shots[current].n+'.mp4'
 }
 playing=true;start=performance.now()-time
 if(movie)film.play().catch(()=>stopMovie())
 read();controls()
 tick=requestAnimationFrame(frame)
}
function loadPair(row){
 ready=false
 const src='/img/'+row.id+'.webp',render=path+row.n+'.webp'
 $('render').src=render;$('original').src=src
 $('original').alt=row.copy[0]+' · '+photo;$('render').alt=row.copy[0]+' · '+model
 const as=$('original')
 let i=current
 Promise.allSettled([as.decode(),$('render').decode()]).then(()=>{
  if(i!==current)return
  ready=true
  if(as.naturalWidth)glass.style.setProperty('--aspect',as.naturalWidth/as.naturalHeight)
  if(playing&&time===0&&!narration)start=performance.now()
  if(!as.naturalWidth||!$('render').naturalWidth){select(as.naturalWidth?'photo':'model');notice(failed)}
  if(saver||i+1>=shots.length)return
  window.setTimeout(()=>{
   if(i!==current)return
   const next=shots[i+1]
   for(const url of ['/img/'+next.id+'.webp',path+next.n+'.webp']){
    const img=new Image();img.fetchPriority='low';img.src=url
   }
  },800)
 })
}
function openShot(i,go=false){
 if(!shots[i])return
 halt();stopMovie()
 if(film.hasAttribute('src')){film.removeAttribute('src');film.load()}
 const row=shots[i],n=row.n
 if((go||current!==-1)&&scrollY>0)window.scrollTo(0,0)
 current=i;time=0;ended=false;autoview=false;bar.style.transform='scaleX(0)'
 history.replaceState(null,'','#6d'+n)
 $('counter').textContent=num(i)+' / '+shots.length
 $('serial').textContent='6d'+n
 $('title').textContent=row.copy[0]
 $('place').innerHTML=icon('pin')+row.copy[3]
 $('moviePlay').hidden=!row.video
 $('previous').disabled=i===0
 button('next','next',i===shots.length-1?again:next,false)
 for(let j=0;j<shots.length;j++)reel.children[j].setAttribute('aria-current',i===j)
 const b=reel.children[i]
 reel.scrollLeft=b.offsetLeft-reel.offsetLeft-(reel.clientWidth-b.clientWidth)/2
 glass.style.setProperty('--origin',row.focus.map(v=>v*100+'%').join(' '))
 glass.style.setProperty('--aspect',row.aspect)
 setZoom(false);select(go?'photo':mode);loadPair(row)
 narration=!!row.track
 voice.pause()
 if(narration)voice.src=path+row.track
 else voice.removeAttribute('src')
 if(!narration)voice.load()
 const bg=path+(n===224||n===225||n===227?'town':'water')+'.mp3'
 if(bed.getAttribute('src')!==bg)bed.src=bg
 ms=Math.max(15500,row.copy[1].length*(en?59:70))
 voice.onloadedmetadata=()=>{if(current===i&&narration&&isFinite(voice.duration))ms=Math.max(ms,voice.duration*1000+1200)}
 controls()
 if(go)run()
}
function sources(){
 halt();stopMovie()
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
 add(archive,prefix+'archive.html'+query+'#'+r.id)
 add(original,r.url)
 add(library+' · '+(3009+r.n),'https://api.nb.no/catalog/v1/metadata/URN:NBN:no-nb_nansen_'+(3009+r.n)+'/mods')
 add(book,'https://runeberg.org/gjennemkau/0'+r.page+'.html')
 if(r.n>=233&&r.n!==234)add(directory,'https://archive.org/details/01006806619/page/n237/mode/1up')
 if(r.extra)add(card,prefix+'archive.html'+query+'#'+r.extra)
 add(author,prefix+query+'#life-nansen')
 add(walk,prefix+query+'#nansen')
 $('note').textContent=scene
 $('refs').showModal()
}
$('home').href=prefix+query+'#nansen'
$('homeLabel').textContent=home;$('home').setAttribute('aria-label',home)
$('date').textContent=date;$('credit').textContent=credit
button('share','share',share)
button('previous','prev',prev,false)
button('sources','refs',refs)
$('close').setAttribute('aria-label',close);slider.setAttribute('aria-label',slide)
expand(false)
$('sources').onclick=sources
$('expand').onclick=()=>expand(!document.body.classList.contains('expanded'))
$('previous').onclick=()=>openShot(current-1,playing)
$('next').onclick=()=>openShot((current+1)%shots.length,playing)
$('play').onclick=run
$('detail').onclick=()=>{halt();autoview=false;stopMovie();setZoom(!zoom)}
$('mute').onclick=()=>{muted=!muted;if(muted){bed.pause();voice.pause()}else read();controls()}
$('moviePlay').onclick=()=>{autoview=false;if(movie){stopMovie();select('photo')}else playMovie()}
for(const [id,title] of [['photo',photo],['both',both],['model',model]]){
 button(id,null,title)
 $(id).onclick=()=>{autoview=false;stopMovie();select(id)}
}
slider.oninput=()=>{autoview=false;split=+slider.value;position(split)}
$('share').onclick=async()=>{
 const url=new URL(location.href)
 if(!en)url.searchParams.set('lang','ru')
 try{
  if(navigator.share)await navigator.share({title:document.title,url:url.href})
  else{await navigator.clipboard.writeText(url.href);notice(copied)}
 }catch(e){if(e.name!=='AbortError')window.prompt(share,url.href)}
}
window.addEventListener('keydown',e=>{
 if($('refs').open||e.altKey||e.ctrlKey||e.metaKey||e.target===slider&&e.key!=='Escape')return
 if(e.key==='Escape'){expand(false);if(zoom)setZoom(false)}
 if(e.key==='ArrowRight')$('next').click()
 if(e.key==='ArrowLeft')$('previous').click()
 if(e.key===' '&&!e.target.closest('button,a')){e.preventDefault();run()}
})
window.addEventListener('hashchange',()=>openShot(find()))
document.addEventListener('visibilitychange',()=>{if(document.hidden){halt();if(movie)stopMovie()}})
window.addEventListener('pagehide',()=>{halt();sleepMedia()})
reel.setAttribute('aria-label',chapter)
$('modes').setAttribute('aria-label',compare)
shots.forEach((s,i)=>{
 const b=document.createElement('button')
 b.title=num(i)+' · '+s.copy[0]
 b.setAttribute('aria-label',b.title)
 b.style.backgroundImage='url(/nansen/roll.webp)'
 b.style.backgroundPosition=(i%5*25)+'% '+(Math.floor(i/5)*50)+'%'
 b.innerHTML='<span>'+num(i)+'</span>'
 b.onclick=()=>openShot(i,playing)
 reel.append(b)
})
openShot(find())
