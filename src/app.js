import photoAreas from './nansen/places.json'
import {latin} from '../locales/addresses.js'
const useEnglish=document.documentElement.lang==='en'
import {plates,pose,cameraFrame} from './plateViews'
import {trail,years,angles,nikRoute} from './volgaWalk'
import {portraits,likenesses} from './portraits'
import {riversideRoute} from './raf'
import {groups,places,placeById,followPlace,people,guides,walks,sourceLabels,buildingsByPerson} from './cityLife'
import {timetable} from './journey'
import {fleet,lineFor,byCar} from './railway'
import {distance,dateOf,routeName,journey} from './journey'
import chronicle from './chronicle.json'
import {catalogue,modernSource,buildingsAt} from './layers'
import {addMonument,historyPlaces,historyPlace,placeForKey,addressPlace,archivePlace} from './placeHistory'
import {makeBook} from './addressBook'
import {readViewHash,viewHash} from './viewLink'
import {heightOf,house as houseFacts,fields as houseFields,addFields,carded} from './register'
import {walkStart} from './walkStart'
import {guessed} from './outskirts'
import {LAYER,step} from './steps'
import {games,gameOf,gameRoom} from './games'
import {theatre,captions} from './theatre'
import {belt,fortified,defensesAt} from './fortifications'
import {wallHistory} from './wallHistory'
import {cinemaHistory} from './cinemaHistory'
import {cinemaKey} from './cinemaSite'
import {buildScene} from './model'
import {flatScene} from './plan'
import {eras,stories,still} from './stories'
const D=window.cityData
import lib from './small.json'
import {Ellipsis,Maximize,Minimize,RotateCcw,RotateCw,Send,Footprints,Map as MapIcon,BookOpen,Library,Search,Plus,Minus,Moon,Sun,LocateFixed,CircleHelp,ArrowUp,ArrowDown,ArrowLeft,ArrowRight,Play,Pause,X,ChevronRight,ChevronLeft,Clock3,Layers2,Castle,Film,Camera,Feather,Church,Ship,TramFront,Landmark,MapPin,ScrollText,GalleryHorizontalEnd,Share2} from 'lucide'
const icons={Ellipsis,Maximize,Minimize,RotateCcw,RotateCw,Send,Footprints,Map:MapIcon,BookOpen,Library,Search,Plus,Minus,Moon,Sun,LocateFixed,CircleHelp,ArrowUp,ArrowDown,ArrowLeft,ArrowRight,Play,Pause,X,ChevronRight,ChevronLeft,Clock3,Layers2,Castle,Film,Camera,Feather,Church,Ship,TramFront,Landmark,MapPin,ScrollText,GalleryHorizontalEnd,Share2}
function icon(n,w=18){return '<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[n].map(([tag,attr])=>'<'+tag+' '+Object.entries(attr).map(([k,v])=>k+'="'+v+'"').join(' ')+' />').join('')+'</svg>'}
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)], put=(q,t)=>$(q).innerHTML=t
const limit=(n,min,max)=>Math.max(min,Math.min(max,n)),find=id=>stories.find(t=>t.id===(id==='painting'?'kutum1894':id))
const mobile=()=>innerWidth<=800,debounceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
for(const i of all('[data-i]'))i.outerHTML=icon(i.dataset.i)
let canvas=$('#city'),scene,flat=false
try{scene=buildScene(canvas,D)}catch(e){
 flat=true
 let c=canvas.cloneNode();canvas.replaceWith(c);canvas=c;scene=flatScene(canvas,D)
 for(const i of all('[data-mode]:not([data-mode="map"]),#compass'))i.hidden=true
}
const homeView=()=>flat?{x:0,z:30,yaw:0,angle:1.5707,d:1280,h:0,map:true}:{x:mobile()?151:134,z:mobile()?25:39,yaw:.71,angle:.238,d:Math.max(260,185*innerHeight/innerWidth),h:28,walk:false,map:false}
let view=homeView(),year=2026,selected=null,previous=1858,night=false,tour=null,ticker=null,tab='Все',panel=$('#panel'),body=$('#content'),state='',pinFilter=true,keep=null
// Counts what the reader opened or closed. An answer that had to wait for the data is
// dropped when the number has moved on, so a late card never covers a newer page.
let asked=0
const touch=matchMedia('(pointer: coarse)').matches
let running=!debounceMotion,refresh=0,show=null,orbit,playing=false,at=0,then=0
const onScale=y=>places.some(a=>!a.outside&&a.year===y)||fleet.some(a=>a.year===y)||eras.some(a=>a[0]===y)||stories.some(a=>a.y===y)||chronicle.some(a=>a.year===y)
const wallDate=y=>wallHistory.some(row=>row[0]===y)
const wallEvent=y=>chronicle.find(e=>e.year===y&&wallHistory.some(row=>row[4]===e.id))
const overviewYear=y=>fortified(y)||wallDate(y)
function fortressView(){
 const aspect=innerHeight/innerWidth
 return {x:mobile()?539:498,z:103,yaw:-.065,angle:view.map?1.57075:.745,d:Math.max(view.map&&!flat?1560:1250,(flat?2090:view.map?2810:mobile()?2420:2240)*aspect),h:0,walk:false,map:view.map}
}
function toggleStage(start){
 $('#marks').hidden=true
 if(show){show.dispose();scene.invalidate();show=null}
 document.body.classList.remove('wide-screen')
 playing=false;then=0;at=0
 if(start&&(!flat||selected?.car)){
  stop();motion=null;keys.clear()
  orbit={yaw:0,height:0,zoom:1}
  if(selected.id==='white'){scene.setYear(year);if(debounceMotion)at=18}
  if(selected.car){
   scene.setYear(year,selected.car)
   show=journey(scene,selected.line,D,flat);at=show.initial
   $('#rate').textContent='1×';$('#rideView').title='Вид из кабины';put('#rideView',icon('Camera'))
  }else show=selected.id==='white'?{render:showBelt,dispose(){}}:theatre(scene.rend,selected)
  playing=!debounceMotion
  $('#hint').hidden=true
 }
 const riding=!!show&&!!selected?.car
 document.body.classList.toggle('riding',riding)
 $('#rate').hidden=!riding;$('#rideView').hidden=flat||!riding
 $('#seek').max=show?.duration||18
 $('#seek').setAttribute('aria-label',riding?'Положение на линии':'Время сцены')
 $('#watch').hidden=!show;document.body.classList.toggle('showing',!!show)
 if($('#watchAgain'))$('#watchAgain').hidden=!!show
 playerUI();draw()
}
const marks=document.createElement('div')
marks.id='marks'
document.querySelector('.vignette').after(marks)
const mapLabels=[[-34,99,'Кремль'],[633,30,'Белый город'],...belt.filter(a=>a[2]===1).map(([x,z])=>[x,z,''])]
const names=mapLabels.map(([x,z,label])=>{
 let el=document.createElement('span');el.textContent=label;el.className=label?'district':'tower';marks.append(el)
 return {el,x,z,label}
})
// Only project surviving parts of the town wall. The grain yard is a
// separate enclosure and passages and lost stretches must stay open.
const traces=document.createElement('div')
traces.className='traces'
traces.setAttribute('aria-hidden','true')
marks.prepend(traces)
let wallRuns=[],lastTrace
function markRemains(visible){
 traces.hidden=!visible
 if(!visible)return
 let stone='',wood='',anchor=null,timber=null,longest=0
 for(const {from,to,type} of wallRuns){
  const [a,b]=[from,to].map(([x,z])=>scene.pos(x,z,2.4))
  if(!a||!b)continue
  const path='M'+a.join(' ')+'L'+b.join(' ')
  if(type==='pale'){
   wood+=path
   if(!timber||Math.abs(from[0]-690)<timber.delta)timber={p:[a[0]*.8+b[0]*.2,a[1]*.8+b[1]*.2],delta:Math.abs(from[0]-690)}
  }else{
   stone+=path
   const length=Math.hypot(a[0]-b[0],a[1]-b[1])
   if(length>longest&&from[1]<0){
    longest=length;anchor=[(a[0]+b[0])/2,(a[1]+b[1])/2]
   }
  }
 }
 const badge=(p,key,text)=>p?'<span class="trace-key '+key+'" style="left:'+p[0]+'px;top:'+p[1]+'px">'+text+'</span>':''
 const path=(d,c,w,dash='')=>d?'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" '+dash+'/>':''
 const size=mobile()?3.6:5
 const line=path(stone,'#653521',size)+path(stone,'#ffde98',size*.46)+path(wood,'#10464a',size)+path(wood,'#bcf6df',size*.5,'stroke-dasharray="2 3"')
 const html='<svg width="100%" height="100%" fill="none">'+line+'</svg>'+badge(anchor,'stone','Кладка')+badge(timber?.p,'timber','Тын')
 if(lastTrace!==html){traces.innerHTML=html;lastTrace=html}
}
function markBelt(visible,progress=18){
 marks.hidden=!visible
 if(!visible)return
 const full=fortified(year)
 markRemains(!full&&wallRuns.length>0)
 for(let [i,{el,x,z,label}] of names.entries()){
  let pos=scene.pos(x,z,label?9:24)
  if(pos&&i===1&&year===1793&&panel.hidden&&overFortress())pos[1]+=mobile()?15:20
  el.hidden=!pos||i>1&&(!full||progress<10+(i-2)*.704)||i===1&&progress<3
  if(!el.hidden){el.style.left=pos[0]+'px';el.style.top=pos[1]+'px'}
 }
}
function showBelt(t,r,o){
 const w=r.w,h=r.h,aspect=w/h,yaw=-.28+t*.018+o.yaw,angle=limit(.612+o.height,.18,1.42)
 let f=limit(t/16,0,1);f=f*f*(3-2*f)
 const d=o.zoom*(640+(Math.max(1010,1940/aspect)-640)*f)*innerHeight/h
 const side=(innerWidth/2-r.x-w/2)*d*.89/innerHeight
 const front=(innerHeight/2-r.y-h/2)*d*.89/innerHeight/Math.sin(angle)
 scene.render({x:180+218*f+Math.cos(yaw)*side+Math.sin(yaw)*front,z:41-Math.sin(yaw)*side+Math.cos(yaw)*front,
   d,yaw,angle,h:6,map:false,walk:false},t*1000,false)
 markBelt(true,t)
}
const duration=()=>show?.duration||18
function playerUI(){
 const wide=document.body.classList.contains('wide-screen')
 function button(q,i,title){const b=$(q);b.innerHTML=icon(i);b.title=title;b.setAttribute('aria-label',title)}
 button('#expand',wide?'Minimize':'Maximize',wide?'Показать рассказ':'Скрыть рассказ')
 button('#replay',playing?'Pause':at>=duration()?'RotateCcw':'Play',playing?'Пауза':at>=duration()?'Сначала':'Продолжить')
}
function playFrame(t){
 if(document.hidden||!$('#library').hidden){then=0;return}
 if(playing&&then)at=Math.min(duration(),at+Math.min(.65,Math.max(0,t-then)/1000)*(show.rate||1))
 then=t
 if(at>=duration()&&playing){playing=false;playerUI()}
 const q=$('#screen').getBoundingClientRect()
 scene.sharp?.hold()
 show.render(at,{x:q.left,y:q.top,w:q.width,h:q.height},orbit)
 const caption=show.caption||captions[selected.id][Math.min(2,Math.floor(at/6))]
 if($('#caption').textContent!==caption)$('#caption').textContent=caption
 $('#seconds').textContent=show.counter||'0:'+String(Math.floor(at)).padStart(2,'0')+' / 0:18'
 $('#seek').value=at
 if(playing)refresh=setTimeout(draw,Math.max(5,38-(performance.now()-t)))
}
$('#seek').oninput=e=>{at=+e.target.value;playing=false;then=0;playerUI();draw()}
$('#replay').onclick=()=>{if(at>=duration())at=0;playing=!playing;then=0;playerUI();draw()}
$('#leave').onclick=()=>{
 const spot=show.position
 toggleStage(false)
 if(spot)focusSpot({...selected,x:spot.x,z:spot.z})
}
$('#expand').onclick=()=>{document.body.classList.toggle('wide-screen');playerUI();draw()}
const overFortress=()=>overviewYear(year)&&view.d>=990&&Math.hypot(view.x-400,view.z-83)<600
$('#walls').onclick=()=>{
 stop()
 if(!overFortress())fly(fortressView())
 else if(fortified(year))story(find('white'))
 else wallPanel(year)
}
$('#wallDates').onclick=()=>wallPanel(year)

let panning=false,frame=0,last=0,keys=new Set(),motion=null,pt=new Map(),badgeTimer
const label=y=>y===2026?'Сегодня':y
const colorPin={volga55:'Film',turn75:'TramFront',school11:'BookOpen',school46:'BookOpen',school10:'BookOpen',school59:'Camera',pioneers:'Film',berth75:'Camera',anchors:'Ship',bank80:'Camera',post87:'Camera',prizyv:'Film',victory:'Landmark',nature:'Camera',town83:'Castle',parkgate:'Landmark',soda:'Camera',yard62:'Camera',luch:'Film',lotos:'Film',rybak:'Ship',tu124:'Film',leninsq:'Landmark',tram58:'TramFront',laundry58:'Camera',tram85:'TramFront',tram07:'TramFront',school:'BookOpen',white:'Castle',kutum1894:'Camera',lapshin:'Film',wood:'Castle',stone:'Castle',salute:'Ship',trade:'Ship',razin:'ScrollText',domes:'Church',india:'Landmark',bees:'Feather',river:'Feather',canal:'Ship',square:'Landmark',moon:'Feather',photo:'Camera',pier:'Ship',nik:'BookOpen',tram:'TramFront',clock:'Clock3',nansen:'Camera',bridge:'Camera',advert:'ScrollText',film:'Film',opera:'Landmark'}
const shortTitle={volga55:'Кинотеатр «Волга» · 1955',turn75:'Поворот · 1975',school11:'Школа № 11 · 1942',school46:'Школа № 46 · 1969',school10:'Школа № 10 · 1969',school59:'Школа № 59 · 1969',pioneers:'Дворец пионеров · 1975',berth75:'Лодки · 1975',anchors:'Два якоря · 1980',bank80:'Набережная · 1985',post87:'На великах · 1987',prizyv:'Кинотеатр «Призыв»',victory:'Бульвар Победы · 1975',nature:'Дом природы · 1977',town83:'Городок · 1983',yard62:'Двор · 1962',luch:'«Луч» · 1969',lotos:'Кинотеатр «Лотос»',rybak:'«Рыбак» · 1977',parkgate:'Ворота парка · 1958',soda:'Газировка · 1958',tu124:'Ту-124 · 1985',chunki:'Чунки · 1975',skates:'Каток · 1958',slony:'Слоны · 1740',pisemsky:'Писемский · 1856',maidan:'Кулачный бой · 1867',nochleg:'Форпост · 1894',likhachev:'Лихачёв · 1933',plotiki:'Плотики · 1950-е',gigiena:'«Гигиена» · 1970-е',talysh:'Мечеть «Бакы» · 2023',coins:'Скачка · 1858',falconry:'Соколы · 1636',leninsq:'Площадь · 1958',tram58:'Трамваи · 1958',laundry58:'Лодки · 1958',train58:'Старый мост · 1958',arcade:'Автоматы · 1985',alchiki:'Альчики · 1904',arkadia:'«Аркадия» · 1900',modern:'«Модерн» · 1909',oktyabr:'«Октябрь» · 1975',arkadia75:'«Аркадия» · 1975',enemyplan:'План · 1942',smoke:'Дым · 1942',ferry:'Паром · 1942',hospital:'Госпиталь · 1942',canalbomb:'Канал · 1942',tram85:'Трамвай · 1985',tram07:'Победы · 2007',school:'Училище · 1896',water:'Стрелка · 1880',market:'Исады · 1896',bank:'Банк · 1912',rail:'Вокзал · 1909',canal:'Канал · 1817',canalwork:'Канал · 1810',drain:'Канал · 1744',white:'Белый город · 1722',kutum1894:'Кутум · 1894',razin:'Разинцы · 1670',film:'«Не может быть!»',domes:'Успенский собор',bees:'Дюма · 1858',nansen:'Фото · 1925',salute:'Олеарий · 1636',india:'Паллас · 1793',clock:'Часы · 1912',stone:'Красные ворота',tram:'Трамвай · 1900',pier:'Пристань · 1890',photo:'Площадь · 1864',wood:'Крепость · 1558',moon:'На Волге · 1858',bridge:'Кутум · 1925',nik:'Никольская · 1896'}
const pins=stories.filter(s=>s.x!=null).map(s=>{
 let b=document.createElement('button');b.title=s.title+' · '+s.y;b.className='pin';b.setAttribute('aria-label',b.title)
 b.innerHTML=icon(colorPin[s.id]||'MapPin',17)+'<span></span>';b.lastChild.textContent=shortTitle[s.id]||s.title
 b.onclick=()=>story(s);$('#points').append(b);return {s,b}
})
const marker=document.createElement('div')
marker.className='pin chosen wide pointName';$('#points').append(marker)
// Pins are keyed by identity. Several sitters may share a year or even a doorway.
const personPins=new Map()
function personPin(r){
 if(personPins.has(r.id))return personPins.get(r.id)
 const pin=document.createElement('button')
 pin.className='pin sitter'
 pin.title=r.title
 pin.dataset.who=r.id
 pin.setAttribute('aria-label',r.title)
 pin.innerHTML=face(r.id)
 pin.onclick=()=>selected?.point===r.id&&portraits[r.id]&&!flat?focusPerson(r):openPlace(r)
 $('#points').append(pin)
 personPins.set(r.id,pin)
 return pin
}
// The same groups drive the annotated 1925 plate and the city's map.
// These polylines identify subjects or stretches of water, never camera GPS.
const nansenIndex=n=>String(n-223-(n>229?1:0)).padStart(2,'0')
const nansenPath=n=>(useEnglish?'/en/nansen/':'/nansen/?lang=ru')+'#6d'+n
const locatePhoto=n=>photoAreas.find(a=>a.xz&&a.shots.includes(n))
const photoOverlay=document.createElement('div')
photoOverlay.id='photoWater';photoOverlay.hidden=true;$('#points').append(photoOverlay)
function projectPhotos(){
 const a=state==='photos'&&view.map&&locatePhoto(selected?.number)
 photoOverlay.hidden=!a
 if(!a)return
 const pts=a.line.map(([x,z])=>scene.pos(x,z,0))
 const p=scene.pos(...a.xz,0)
 if(!p||pts.some(point=>!point)){photoOverlay.hidden=true;return}
 const xy=pts.map(([x,y])=>x.toFixed(2)+','+y.toFixed(2)).join(' ')
 const key=selected.number+':'+xy
 if(photoOverlay.dataset.key===key)return
 photoOverlay.dataset.key=key
 // Show the railway crossing as a map symbol, using the present bridge axis.
 const bridge=a.bridge?.map(([x,z])=>scene.pos(x,z,0))
 const cross=bridge?.every(Boolean)?'<g stroke-linecap="butt"><path d="M'+bridge.join(' L')+'" stroke="#2b3734" stroke-width="8"/><path d="M'+bridge.join(' L')+'" stroke="#fff4d8" stroke-width="4" stroke-dasharray="7 6"/></g>':''
 const line='<polyline points="'+xy+'"/>'
 photoOverlay.innerHTML='<svg width="100%" height="100%" fill="none" stroke-linecap="round" stroke-linejoin="round">'+cross+'<g stroke="#14373c" stroke-width="8">'+line+'</g><g stroke="#ffca78" stroke-width="4" '+(a.kind==='landmark'?'':'stroke-dasharray="6 8"')+'>'+line+'</g></svg>'+
  '<a href="'+nansenPath(selected.number)+'" style="left:'+p[0]+'px;top:'+p[1]+'px" class="photo-badge" aria-label="'+escape(a.name[useEnglish?1:0])+'">'+icon('Camera',15)+nansenIndex(selected.number)+'</a>'
}
function photoMap(n){
 const a=locatePhoto(n)
 if(!a)return
 const lang=useEnglish?1:0
 closePanel(false)
 const name=a.name[lang]
 selected={id:'photo-6d'+n,number:n,tag:'Фотографии',title:name}
 pinFilter=false
 const links=a.shots.map(k=>'<a class="photo-thumb" aria-current="'+(k===n)+'" href="'+nansenPath(k)+'" style="background-position:'+((+nansenIndex(k)-1)%5*25)+'% '+(Math.floor((+nansenIndex(k)-1)/5)*50)+'%"> '+nansenIndex(k)+'</a>').join('')
 const groups=photoAreas.filter(o=>o.xz).map(o=>'<button data-region="'+o.shots[0]+'" class="'+(o===a?'active':'')+'">'+escape(o.name[lang])+'</button>').join('')
 sheet('photos',icon('ChevronLeft',15)+' Астрахань глазами Нансена','<div class="label">13 · 07 · 1925</div><h2>'+escape(name)+'</h2><p>'+escape(a.note[lang])+'</p>'+
 '<div class="photo-row">'+links+'</div><a class="life-link nansen-tour" href="'+nansenPath(n)+'">'+icon('Camera',17)+' К фотографии · '+nansenIndex(n)+icon('ArrowRight',16)+'</a><div class="options">'+groups+'</div>')
 changeYear(1925);syncHash(selected.id)
 const r=walkRect()
 const d=Math.max(a.span*.68,a.span*r.h/r.w)/(flat?1:.728)
 fly({x:a.xz[0],z:a.xz[1],h:0,d,yaw:0,walk:false,map:true,angle:1.57078},false)
}
function positionPins(){
 projectPhotos()
 marker.hidden=true
 const at=panel.hidden&&view.map&&stood&&scene.pos(stood.x,stood.z,0)
 if(at){
  marker.hidden=false;marker.style.left=at[0]+'px';marker.style.top=at[1]+'px'
  marker.textContent='Вы здесь'
 }
 // The year is already in the card. Leave a close street view unobstructed.
 if((state==='moment'||state==='house'&&(view.map||view.d>85))&&selected?.x!=null){
  let pos=scene.pos(selected.x,selected.z,view.map?0:selected.h)
  if(pos){
   marker.hidden=false;marker.style.left=pos[0]+'px';marker.style.top=pos[1]+'px'
   marker.textContent=String(year)
  }
 }
 let walls=$('#walls'),action=!overFortress()?'Вся крепость':fortified(year)?'Семь ворот':'Стены по годам'
 $('#wallDates').hidden=year!==1744
 if(!walls.hidden&&walls.dataset.action!==action){walls.dataset.action=action;walls.innerHTML=icon('Castle',17)+action}
 let taken=[],w=innerWidth,h=innerHeight,sm=mobile(),ptop=sm&&h>550?140:110
 for(const pin of personPins.values())pin.hidden=true
 if(at&&!marker.hidden)taken.push([at[0],at[1]-45,60])
 if(!$('#steps').hidden){const r=$('#steps').getBoundingClientRect();taken.push([r.x+r.width/2,r.y+r.height/2,r.width/2])}
 const focusId=selected?.point
 const sitters=focusId?[placeById(focusId)]:pinFilter&&!selected?people.filter(r=>r.year===year):[]
 for(const r of sitters){
  if(!r||!people.includes(r)||r.panorama||view.walk||!view.map&&view.d<7)continue
  const p=portraits[r.id]||r
  const pos=scene.pos(p.x,p.z,view.map?0:(p.y||0)+(portraits[r.id]?1.85:r.h))
  if(!pos||pos[0]<35||pos[0]>w-46||pos[1]<114||pos[1]>(sm&&!panel.hidden?panel.offsetTop:h-80))continue
  if(!sm&&!panel.hidden&&pos[0]<panel.getBoundingClientRect().right+24)continue
  if(taken.some(([x,y])=>Math.hypot(x-pos[0],y-pos[1]+45)<55))continue
  const pin=personPin(r)
  // Lift a portrait clear of the north wall while leaving its pointer on site.
  const north=overFortress()&&!selected?scene.pos(p.x,-257,8):null
  const lift=north?Math.max(0,Math.min(pos[1]-ptop-72,pos[1]-north[1]-10)):0
  pin.style.setProperty('--lift',lift+'px')
  pin.hidden=false;pin.style.left=pos[0]+'px';pin.style.top=pos[1]+'px'
  taken.push([pos[0],pos[1]-45-lift,28])
 }
 let order=[selected?.id,eras.find(t=>t[0]===year)?.[3], 'razin','film','bees','nansen','stone','pier','clock','tram','domes','india','bridge','moon']
 const rank=s=>order.includes(s.id)?order.indexOf(s.id):100
 for(let {s,b} of pins.sort((a,b)=>rank(a.s)-rank(b.s))){
  if(view.walk&&Math.hypot(s.x-view.x,s.z-view.z)>130){b.hidden=true;continue}
  if(overFortress()&&!selected&&s.place!=='Волга'){b.hidden=true;continue}
  let pos=scene.pos(s.x,s.z,view.map?0:s.h)
  const focus=selected===s
  if(!pos||s.y>year||taken.length>=(sm?3:view.map?14:7)||(!pinFilter&&!focus)){b.hidden=true;continue}
  let x=pos[0],y=pos[1]-45
  if(!focus&&!sm&&!view.map&&s.id==='film'&&Math.abs(x/w-.68)<.06&&Math.abs(view.d-260)<40){x+=w*.105;b.style.setProperty('--shift',(-w*.105)+'px')}else b.style.removeProperty('--shift')
  let wide=focus||((!sm||taken.length===0)&&taken.length<(view.map?6:3)&&shortTitle[s.id])
  let space=wide?b.lastChild.textContent.length*3.4+29:20
  let maxY=panel.hidden?$('#era').getBoundingClientRect().top-54:sm?panel.offsetTop-49:h-180
  if(!focus&&!view.map&&Math.abs(x/w-.53)<.108&&y/h>.27&&y/h<.66&&view.d<410&&year>=1710)continueHide()
  else if(x<space+9||x>w-space-(y>h*.25&&y<h*.6?70:12)||y<ptop||y>maxY||taken.some(([a,c,d])=>Math.abs(a-x)<d+space+24&&Math.abs(y-c)<76))continueHide()
  else{
   b.hidden=false;b.classList.toggle('chosen',focus);b.classList.toggle('wide',!!wide);b.lastChild.hidden=!wide
   b.style.left=x+'px';b.style.top=pos[1]+'px';taken.push([x,y,space])
  }
  function continueHide(){b.hidden=true}
 }
 $('#compass svg').style.transform='rotate('+view.yaw+'rad)'
}
function toast(text,ms=3300){clearTimeout(badgeTimer);$('#hint').textContent=text;$('#hint').hidden=false;badgeTimer=setTimeout(()=>$('#hint').hidden=true,ms)}
// The city as it was in the last frame before a card, a list or another mode opened.
let cityNow=null
function draw(){if(!frame)frame=requestAnimationFrame(tick)}
function tick(t){
 frame=0;let dt=Math.min(.09,(t-last)/1000);last=t
 if(room.on)return // the game covers the city
 clearTimeout(refresh)
 if(show){playFrame(t);return}
 if(motion){
  let a=limit((t-motion.t)/motion.duration,0,1);a=a*a*(3-2*a)
  for(const k of ['x','z','yaw','angle','d','h'])view[k]=motion.from[k]*(1-a)+motion.to[k]*a
  if(a<1)draw();else motion=null
 }
 if(keys.size||lever.x||lever.y||lever.turn){
  let held=(...a)=>+a.some(k=>keys.has(k))
  const step=dt*(view.walk?12:view.d*.57),f=held('KeyW','ArrowUp')-held('KeyS','ArrowDown')-lever.y,dx=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')+lever.x
  view.x+=(Math.cos(view.yaw)*dx-Math.sin(view.yaw)*f)*step
  view.z-=(Math.sin(view.yaw)*dx+Math.cos(view.yaw)*f)*step
  view.yaw+=dt*1.1*(held('KeyQ')-held('KeyE')-lever.turn);stir();draw()
 }
 view.x=limit(view.x,-7800,7800);view.z=limit(view.z,-7800,7800)
 if(!motion&&isPinned()&&!matching)queueView()
 const camera=state==='photos'&&view.map?walkCamera():state==='place'?placeCamera(t,dt):state==='walk'?walkCamera():state==='house'?framedView():state==='walls'?wallCamera():view
 const loop=!matching&&running&&!flat&&!view.map&&view.d<=850&&!document.hidden&&$('#library').hidden
 const settle=scene.sharp?.step(t,{view:camera,world:[year,selected?.car,night].join(),held:pt.size>0,loop})
 if(!layer()||layer()===LAYER.mode)cityNow={year,view:{...motion?.to||view}}
 scene.setYear(year,selected?.car);if(selected)scene.frost?.(selected.y===year?selected.id:undefined);scene.render(camera,t,running);positionPins();walkPlan()
 markBelt(overviewYear(year)&&!view.walk&&view.d>=990&&(panel.hidden||state==='walls'||atWallStop()||selected?.id==='white')&&Math.hypot(view.x-400,view.z-83)<1100)
 clearTimeout(refresh)
 if(loop)refresh=setTimeout(draw,Math.max(1,38-(performance.now()-t)))
 else if(settle)refresh=setTimeout(draw,settle)
}
function fly(target,animate=true){
 let to={...view,...target},from={...view}
 to.yaw=from.yaw+Math.atan2(Math.sin(to.yaw-from.yaw),Math.cos(to.yaw-from.yaw))
 if(!animate||view.map!==to.map||view.walk!==to.walk||debounceMotion||flat){view=to;motion=null}
 else motion={to,from,t:performance.now(),duration:580}
 modeUI();draw()
}
function modeUI(){
 const type=view.map?'map':view.walk||state==='walk'?'walk':'fly'
 all('nav button').forEach(b=>{b.classList.toggle('active',b.dataset.mode===type);b.setAttribute('aria-pressed',String(b.dataset.mode===type))})
 // The map is dragged. Beside an open card there is room for the lever only on foot.
 $('#steps').hidden=view.map||!view.walk&&!panel.hidden;letGo();remember()
}
// While the visitor moves, everything but the city and the lever steps aside.
let calm
function stir(){
 document.body.classList.add('moving')
 clearTimeout(calm)
 calm=setTimeout(()=>{if(keys.size||pt.size||$('#steps .held'))stir();else document.body.classList.remove('moving')},700)
}
const wayOf=v=>v.map?'map':v.walk?'walk':'fly'
// The last switch between the three ways of moving, the last view from above and,
// on the map, the place where the walk was left.
let switched=null,aloft=null,stood=null
function mode(type){
 if(state==='photos'&&type!=='map')closePanel(false)
 if(state==='walls'){
  if(type==='walk')closePanel()
  else return fly({...fortressView(),map:type==='map',angle:type==='map'?1.57075:.745,d:1310,x:424,z:45,yaw:0},false)
 }
 if(state==='walk')dismissPlate()
 stop()
 if(state==='walk'&&type==='map'){
  if(flat)walkAngle=0
  $('#printLayer').hidden=true
  const r=walkRect(),d=Math.max(635,766*r.h/r.w)*(flat?1:1.38)
  fly({x:125,z:-186,h:0,d,yaw:0,walk:false,map:true,angle:1.57078},false)
  all('#walkViews button').forEach(b=>b.setAttribute('aria-pressed','false'))
  return
 }
 if(state==='walk'&&type==='fly')return resetWalk(walkAngle)
 if(state==='walk'&&type==='walk'){
  const walkingSpots=[[233,36,1.57],[year<1800?318:year<1875?355:year<1975||year===1985?430:325,year<1875?-20:year<1975||year===1985?-23:-30,1.55],
   [241,-149,2.2],[132,-229,.94],[1,-320,.74],[-55,-362,.94],year===1985||year===1975?[-89,-474,.698]:[-141,-421,.698]]
  if(addressIndex>=0){
   const [X,Z,,yaw,angle,d]=addressView(walkAngle),r=d*Math.cos(angle)
   fly({x:X+Math.sin(yaw)*r,z:Z+Math.cos(yaw)*r,yaw,h:0,angle:-.114,d:0,map:false,walk:true},false)
   return
  }
  const [x,z,yaw]=walkingSpots[walkIndex]
  if(year<1800&&walkIndex>=3){toast('Здесь в те годы была река. Выберите более поздний год.');return}
  fly({x,z,yaw,h:0,angle:-.114,d:0,map:false,walk:true},false);return
 }
 if(motion)view=motion.to
 motion=null
 const from={...view},kind=wayOf(from)
 if(type===kind)return
 if(kind==='fly')aloft=from
 stood=type==='map'&&kind==='walk'?from:type==='walk'?stood:null
 let to
 // Nothing moved since the last switch: the way back leads to the very same view.
 if(switched&&wayOf(switched.from)===type&&['x','z','d'].every(k=>switched.to[k]===from[k]))to=switched.from
 else if(type==='map')to={...from,map:true,walk:false,angle:1.57078,h:0,d:kind==='walk'?900:Math.max(from.d,1570),yaw:0}
 else if(type==='fly')to={...from,map:false,walk:false,h:16,angle:.39,d:kind==='walk'?240:limit(from.d*.3,240,420),yaw:kind==='walk'?from.yaw:aloft?.yaw??.75}
 else{
  const kremlin=!stood&&(overFortress()||Math.hypot(from.x-130,from.z-39)<145||year<1817&&Math.hypot(from.x-100,from.z)<770)
  const near=kind==='map'?from:{x:from.x+Math.sin(from.yaw)*45,z:from.z+Math.cos(from.yaw)*45,yaw:from.yaw}
  to={...from,...kremlin?{x:298,z:42.6,yaw:1.56}:walkStart(near,buildingsAt(year,D)),angle:-.114,d:0,h:0,map:false,walk:true}
 }
 fly(to,false)
 $('#hint').hidden=true
 switched={from,to:{...view}}
 if(type==='walk')toast(touch?'Ведите пальцем, чтобы осмотреться. Рычаг справа ведёт, ползунок под ним поворачивает.':'Смотрите вокруг мышью. Шагайте стрелками или WASD, поворачивайте Q и E.')
}
function zoom(f){
 if(show){orbit.zoom=limit(orbit.zoom*f,.57,1.67);draw();return}
 motion=null;stop()
 if(view.walk){view.x+=Math.sin(view.yaw)*(f>1?6:-6);view.z+=Math.cos(view.yaw)*(f>1?6:-6)}
 else{
  const close=['house','place','walk'].includes(state)
  view.d=limit(view.d*f,view.map?(close?25:170):close?4:55,view.map?8200:4400)
 }
 draw()
}
function stop(){if(tour){clearInterval(tour);tour=null;put('#play',icon('Play'));$('#play').title='Смотреть смену эпох';$('#play').setAttribute('aria-label',$('#play').title)}}
function changeYear(y,scroll=true){
 const now=year;year=y
 if(y!==2026)previous=y
 const era=eras.find(t=>t[0]===y),event=wallEvent(y)
 const i=eras.findLastIndex(t=>t[0]<=y)
 put('#eyebrow',y===2026?'Сегодня · Астрахань':y+' год · '+(selected?.tag||'История города'))
 $('h1').textContent=era?.[1]||selected?.title||event?.title||'Астрахань'
 $('#subtitle').textContent=era?.[2]||selected?.where||event?.place||stories.find(s=>s.y===y)?.title||''
 let pct=era?i:i+(y-eras[i][0])/(eras[i+1][0]-eras[i][0]);$('#scale').dataset.middle=era?'':String(y)
 $('#scale').style.setProperty('--pct',(pct*100/(eras.length-1))+'%')
 all('#scale button').forEach((b,j)=>{
  b.dataset.current=String(y);b.className=j===i&&era?'active':j<=i?'past':''
  b.setAttribute('aria-pressed',String(b.className==='active'))
  if(scroll&&j===i){let r=$('#scroller');r.scrollTo({left:b.offsetLeft+$('#scale').offsetLeft-r.offsetLeft-r.clientWidth/2,behavior:now===y||debounceMotion?'instant':'smooth'})}
 })
 $('#earlier').disabled=y<=eras[0][0];$('#later').disabled=y>=2026
 const count=people.filter(p=>p.year===y&&!p.outside).length
 $('#explore').title=count?'Люди этого года · '+count:'Люди, транспорт и реки'
 put('#explore',icon('MapPin',16)+(count?'Люди · '+count:'Люди и город'))
 $('#walls').hidden=!overviewYear(y)
 wallRuns=wallDate(y)&&!fortified(y)?defensesAt(y).enclosure.filter(e=>e.work==='town'):[]
 put('#read',!era&&!stories.some(t=>t.y===y)?places.some(p=>p.year===y)?icon('MapPin',15)+' Жизнь города':fleet.some(r=>r.year===y)?icon('TramFront',15)+' В поездку':'Открыть хронику'+icon('ArrowRight',15):flat?'Читать историю'+icon('ArrowRight',17):icon('Play',15)+(y===2026?'Смотреть истории':'Смотреть сцену'))
 $('#swap').setAttribute('aria-label',y===2026?'Сравнить с '+previous:'Показать сегодня')
 put('#swap',icon('Layers2',16)+'<span>'+(y===2026?'Сравнить с '+previous:'Показать сегодня')+'</span><b>'+(y===2026?previous:'Сегодня')+'</b>')
 if(y!==2026)document.body.classList.remove('first')
 draw()
}
// The address and the Back button follow what is open. Whoever changes the page calls
// syncHash() or remember(), and settle() compares the page with the entry once, after
// the whole change. Only settle() writes to the history.
let address=location.hash.slice(1),queued=false,travelling=false
const shots=[],tops={}
let asking=''
const lists=['list','buildings','chronicle','fleet','life','search','help']
const room=gameRoom({icon,
 changed(){remember();draw()},
 failed(){toast('Игра не загрузилась. Проверьте связь и попробуйте ещё раз.')}})
function layer(){
 if(room.on)return LAYER.game
 if(!$('#library').hidden)return LAYER.archive
 if(!panel.hidden)return lists.includes(state)?LAYER.list:LAYER.card
 return view.walk||view.map&&!flat?LAYER.mode:LAYER.city
}
function syncHash(v){address=v?String(v):'';remember()}
function remember(){
 if(queued)return
 queued=true;queueMicrotask(()=>{queued=false;settle()})
}
const snapshot=page=>({...cityNow,asking,top:tops[page]||0})
// What is on the screen, for the visit counter in visit.js: the year, the way of moving, the open page.
const report=(...e)=>(window.visits??=[]).push(e)
function onScreen(){
 const card=readViewHash(address).id
 return {y:String(year),w:wayOf(view),o:room.on?'game-'+room.on:!$('#library').hidden?'archive':panel.hidden?'':card&&!/^\d+$/.test(card)?card:state}
}
function settle(fixed){
 if(travelling)return
 report('see',onScreen())
 const now=history.state,want=layer(),url=location.pathname+location.search+(address?'#'+address:'')
 const next=now?.stack?step(now.stack,want):{stack:[want]}
 try{
  if(next.push&&!fixed){
   shots[now.stack.length-1]=snapshot(now.page)
   history.pushState({stack:next.stack,page:state},'',url)
  }else if(next.go&&!fixed){travelling=true;history.go(next.go)}
  else{
   const stack=fixed==='travel'?now.stack:next.stack
   if(now?.stack?.join()!==stack.join()||now.page!==state||url!==location.pathname+location.search+location.hash)history.replaceState({stack,page:state},'',url)
  }
 }catch{travelling=false}
}
// Back or Forward: show the page of that entry. The city returns with its year and view.
function travel({state:entry}){
 if(!entry?.stack)return
 if(travelling){travelling=false;settle();return}
 const want=entry.stack.at(-1),shot=shots[entry.stack.length-1],page=entry.page
 const under=(room.on||!$('#library').hidden&&want<LAYER.archive)&&page===state&&!panel.hidden===want>=LAYER.list
 room.leave()
 $('#library').hidden=true;originSite=null
 address=location.hash.slice(1)
 if(under)draw()
 else if(want===LAYER.archive)library()
 else if(want<LAYER.list){
  closePanel(false)
  if(shot?.view){changeYear(shot.year);view={...shot.view};motion=null;modeUI();draw();address=year===2026?'':String(year)}
  else route()
 }else if(page==='search'){
  if(state!=='search')search()
  $('#term').value=shot?.asking||'';$('#term').oninput()
 }else if(page==='help'){if(state!=='help')$('#help').onclick()}
 else if(page===returnList?.[0]&&['moment','house'].includes(state))backToList()
 else{route();if(want===LAYER.list)body.scrollTop=shot?.top||0}
 settle('travel')
}
body.addEventListener('scroll',()=>{tops[state]=body.scrollTop})
// The route identifies a real place. The optional fragment after it describes
// a view, in world coordinates, so a phone can lay out its own viewport.
const isPinned=()=>state==='house'&&!!selected?.site||state==='walk'&&!!selected
function currentHash(){
 if(!isPinned()||matching)return address
 return viewHash(selected.id,motion?.to||view,state==='walk'?{walkAngle,locked,lens}:{})
}
let viewTimer,viewWritten
function persistView(){
 clearTimeout(viewTimer)
 if(!isPinned()||matching)return
 const hash=currentHash()
 if(hash&&hash!==address)syncHash(hash)
}
function queueView(){
 // Moving pedestrians also request frames. Don't rewrite browser history at their rate.
 const key=[selected.id,view.x,view.z,view.h,view.d,view.angle,view.yaw,view.map,view.walk,walkAngle,locked,lens?.key].join()
 if(viewWritten===key)return
 viewWritten=key
 clearTimeout(viewTimer)
 viewTimer=setTimeout(persistView,140)
}
// The page may close before a queued write.
function saveNow(){persistView();settle()}
$('#language')?.addEventListener('click',saveNow,true)
window.addEventListener('pagehide',saveNow)
function pick(y,auto=false,compare=false,leave=false){
 if(!auto)stop()
 if(!leave&&state==='house'&&selected?.site)return showSite(selected.site,y,true,auto)
 let initial=year===2026&&Math.abs(view.d-homeView().d)<1&&Math.abs(view.x-homeView().x)<1
 closePanel(false);changeYear(y);syncHash(y===2026?'':y)
 if(overviewYear(y)&&initial&&!auto&&!compare)fly(fortressView(),false)
}
for(const [y,title] of eras){
 let b=document.createElement('button');b.innerHTML='<span>'+label(y)+'</span>';b.title=title;b.setAttribute('aria-label',label(y)+' · '+title);b.onclick=()=>pick(y);$('#scale').append(b)
}
for(const [key,dir] of [['#earlier',-1],['#later',1]])$(key).onclick=()=>{
 const dates=eras.map(a=>a[0])
 const y=dir===1?dates.find(t=>t>year):dates.findLast(t=>t<year)
 if(y)pick(y)
}
$('#play').onclick=()=>{
 if(tour){stop();return}
 let i=eras.findLastIndex(t=>t[0]<=year)
 function next(){i=(i+1)%eras.length;pick(eras[i][0],true);if(i===eras.length-1)stop()}
 tour=setInterval(next,4700);put('#play',icon('Pause'));$('#play').title='Остановить показ';$('#play').setAttribute('aria-label',$('#play').title);next()
}
$('#swap').onclick=()=>pick(year===2026?previous:2026,false,true)
$('#read').onclick=()=>{tab='Все';const s=year===2026?stories[0]:find(eras.find(a=>a[0]===year)?.[3])||stories.find(s=>s.y===year);if(s)story(s);else if(wallEvent(year))moment(wallEvent(year).id);else if(places.some(r=>r.year===year))openPlace(places.find(r=>r.year===year));else if(fleet.some(r=>r.year===year))openRide(fleet.find(r=>r.year===year));else collection('chronicle',String(year))}
for(const b of all('[data-mode]'))b.onclick=()=>mode(b.dataset.mode)
$('#home').onclick=()=>{stop();closePanel();fly(homeView())}
$('#brand').onclick=()=>{pick(2026,false,false,true);fly(homeView())}
$('#night').onclick=()=>{night=!night;put('#night',icon(night?'Sun':'Moon'));scene.light(night);draw()}
$('#zoomIn').onclick=()=>zoom(.75);$('#zoomOut').onclick=()=>zoom(1.33);$('#compass').onclick=()=>fly({yaw:0})
let originSite=null
function closePanel(reset=true){
 room.leave()
 originSite=null
 asked++
 dismissPlate(false)
 if(state==='photos')photoOverlay.hidden=true
 const wasWalking=state==='walk'
 $('#printLayer').hidden=true
 document.body.classList.remove('walking','inspecting')
 stopReading()
 if(show)toggleStage(false)
 if((selected?.id==='white'&&reset)||state==='walls')fly(fortressView(),false)
 if(state==='place'&&portraits[selected?.point]&&!view.map&&!view.walk&&view.d<7){
  const r=placeById(selected.point)
  view={...view,x:r.x,z:r.z,h:r.h,d:r.d,yaw:r.yaw,angle:r.angle}
 }else if(state==='place'&&selected?.point==='raf'&&!view.map){
  const pos=riversideRoute(D).current(age)
  view.x=pos.x;view.z=pos.z;view.yaw=pos.a+1.09
 }else if(state==='place'&&selected?.point&&!view.map){
  const p=followPlace(selected.point,age);if(p){view.x+=p.x;view.z+=p.z}
 }
 if(selected||['list','buildings','chronicle','fleet','life'].includes(state))syncHash(year===2026?'':year)
 panel.hidden=true;document.body.classList.remove('panel-open');selected=null;state='';pinFilter=true;modeUI()
 if(reset&&keep&&keep.y===year){let v=keep.view;keep=null;fly(v)}
 if(wasWalking&&reset)changeYear(year)
 keep=null;draw()
}
function sheet(page,label,html,auto=false){
 room.leave()
 asked++
 dismissPlate(false)
 $('#printLayer').hidden=true
 document.body.classList.toggle('walking',page==='walk')
 document.body.classList.toggle('inspecting',page==='house')
 if(state==='place'&&reading&&page!=='place'&&view.d<7&&!view.walk&&portraits[reading.dataset.person])focusPerson(placeById(reading.dataset.person),false)
 stopReading()
 if(show)toggleStage(false)
 if(!auto)stop()
 if(!['place','story','moment'].includes(page))originSite=null
 if(originSite)label=icon('ChevronLeft',15)+' История места'
 state=page;panel.hidden=false;panel.classList.toggle('tall',!['story','moment','house','ride','place','walk','walls','photos'].includes(page))
 document.body.classList.add('panel-open');put('#backList',label);$('#sharePanel').hidden=['help','search'].includes(page);$('#backList').title=page==='walk'?'Карта прогулки':'';body.innerHTML=html;body.scrollTop=0;modeUI();draw()
}
const escape=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(s)=>'<button class="item" data-story="'+s.id+'"><b>'+s.y+'</b><span>'+s.title+'<small>'+s.place+' · '+s.tag+'</small></span>'+icon('ChevronRight',16)+'</button>'
const filtered=()=>stories.filter(s=>tab==='Все'||s.tag===tab)
let walkIndex=0,addressIndex=-1,walkAngle=0,locked=true
function atWallStop(){
 return state==='walk'&&trail[walkIndex]?.id==='wall'&&year===1793&&walkAngle===1&&view.d>=990&&(!view.map||flat)
}
function walkPlan(){
 const el=$('#walkPath')
 el.hidden=!(state==='walk'&&view.map&&(!flat||view.d>590)&&!atWallStop())
 if(el.hidden)return
 const early=year<1817
 // Stop selectors use the same positions as the model. The broken part is a
 // sight line across open water before the Kosa street grid was established.
 const coords=[[200,36],[year<1800?304:year<1975||year===1985?411:304,-24],[222,-136],...(early?
  [[86,-176],[59,-48],[-99,-159],year<1777?[-152,-96]:[-248,-136]]:[[141,-223],[-3,-324],[-67,-371],[-150,-432]])]
 const pts=coords.map(([x,z])=>scene.pos(x,z,0))
 if(pts.some(p=>!p)){el.hidden=true;return}
 const key=pts.flat().map(n=>n.toFixed(2)).join()+':'+year+':'+walkIndex
 if(el.dataset.key===key)return
 el.dataset.key=key
 const draw=points=>points.map(([x,z])=>x+','+z).join(' ')
 const route=early?pts.slice(0,3):pts
 let line='<polyline points="'+draw(route)+'"/>'
 if(early)line+='<polyline stroke-dasharray="4 7" points="'+draw(pts.slice(2))+'"/>'
 el.innerHTML='<svg width="100%" height="100%" fill="none" stroke="#ffe0a2" stroke-width="3">'+line+'</svg>'+pts.map(([x,y],j)=>'<button style="left:'+x+'px;top:'+y+'px" data-stop="'+j+'" aria-label="'+escape(trail[j].name)+'" aria-current="'+(j===walkIndex)+'">'+(j+1)+'</button>').join('')
}
$('#walkPath').onclick=e=>{const b=e.target.closest('button');if(b)walkMenuAt(+b.dataset.stop,year)}

const walkId=(i,y)=>addressIndex>=0?'nik-'+y+'-'+nikRoute[addressIndex].id:'walk-'+y+'-'+trail[i].id
const openAddress=(j,y,hold=false)=>walkMenuAt(nikRoute[j].parent,y,hold,j)
const onNikolskaya=y=>y===1896||y===1912
function addressView(n){
 const entry=nikRoute[addressIndex].scenes[year===1896?0:1]
 return n?entry.other:entry.focus
}
// Use the same frame and scale for the six views, even in the flat fallback.
function wallCamera(){
 const rect=walkRect(),scale=flat?1:view.map?.728:.89
 if(!mobile())rect.w=Math.max(100,rect.w-Math.max(14,innerWidth*.04))
 const d=view.d/1310*Math.max(860,(flat?1730:1860)*rect.h/rect.w)/scale
 return {...view,rect,d:flat?d*innerHeight/rect.h:d}
}
function sourceRow(id){
 if(!Object.hasOwn(lib,id))return ''
 const [name,author,,pic,date,source]=lib[id]
 const text='<span>'+escape(name)+'<small>'+escape(author)+' · '+escape(date)+'</small></span>'+icon('ArrowUp',14)
 return pic?'<button class="item ref" data-lib="'+id+'">'+text+'</button>':'<a class="item ref" target="_blank" rel="noopener" href="'+escape(source)+'">'+text+'</a>'
}
function wallPanel(y){
 const row=wallHistory.find(r=>r[0]===y)
 if(!row)return
 const [,title,text,refs]=row
 const choose=wallHistory.map(([date])=>'<button data-walls="'+date+'" aria-pressed="'+(date===y)+'" class="'+(date===y?'active':'')+'">'+date+'</button>').join('')
 const note=y===1793||y===1810||y===1817?'Точные границы уцелевших участков неизвестны.':y===1825?'Северный отрезок мог исчезнуть раньше.':''
 const caption=y===1826?'К 1826 году':y+' год'
 const bodyText='<div class="wall-copy"><div class="options wall-years" aria-label="Год обзора">'+choose+'</div><div class="label">'+caption+'</div><h2>'+title+'</h2><p>'+text+'</p>'+(note?'<p class="minor">'+note+'</p>':'')+'<h3>Свидетельства и планы</h3>'+refs.map(sourceRow).join('')+'</div>'
 const switching=state==='walls'
 sheet('walls',icon('ChevronLeft',15)+' Стены Белого города',bodyText)
 selected={id:'walls-'+y,title,tag:'Белый город'};pinFilter=false
 changeYear(y);syncHash(selected.id)
 if(!switching)fly({...fortressView(),x:424,z:45,d:1310,yaw:0},false)
 else $('#content .wall-years .active').focus({preventScroll:true})
}
function walkRect(){
 const r=panel.getBoundingClientRect(),portrait=mobile()&&innerHeight>550
 const x=portrait?0:r.right+11,y=portrait?112:70
 return {x,y,w:Math.max(100,innerWidth-x-(portrait?0:64)),h:Math.max(80,(portrait?r.top:innerHeight-85)-y)}
}
let matching=null,lens=null
function dismissPlate(restore=true){
 if(!matching)return
 const prev=matching
 matching=null
 document.body.classList.remove('matching')
 const root=$('#printLayer')
 root.hidden=true;root.classList.remove('plate');root.replaceChildren()
 if(restore){
  syncHash(walkId(walkIndex,year))
  lens=prev.lens;fly(prev.view,false)
  $('#comparePrint')?.focus({preventScroll:true})
 }
}
function plateOpen(plate){
 if(flat||!plate)return
 dismissPlate()
 const saved={view:{...view},lens}
 resetWalk(0)
 matching={...saved,plate,zoom:1,fx:.5}
 lens=plate
 keys.clear()
 syncHash('plate-'+plate.key)
 const root=$('#printLayer'),idx=plates.indexOf(plate)
 root.classList.add('plate');document.body.classList.add('matching')
 const controls='<div class="plate-bar"><button id="prevPlate" aria-label="Предыдущий вид">'+icon('ChevronLeft')+'</button><button id="readPrint">'+icon('BookOpen',16)+'<span>'+plate.credit+'</span></button><button id="nextPlate" aria-label="Следующий вид">'+icon('ChevronRight')+'</button><button id="closePrint" aria-label="Закрыть сравнение">'+icon('X')+'</button></div>'
 root.innerHTML=controls+'<div class="plate-fit"><div class="plate-view"><div class="exposure"><img draggable="false" alt="'+plate.title+'" src="'+lib[plate.pic][3]+'"></div><div class="edge"></div><input aria-label="Граница между архивным видом слева и городом справа" type="range" min="0" max="100" step="0.5" value="44"></div></div><div class="plate-info"><div class="plate-pair"><button id="fullScan">Архив</button><button id="bothViews">'+icon('Layers2',15)+' Вместе</button><button id="fullModel">Город</button><button id="zoomPlate" aria-label="Увеличить вдвое" aria-pressed="false">2×</button></div><div id="partsPlate" hidden><button aria-label="Левая часть" data-x="0">Слева</button><button data-x="0.5">Центр</button><button aria-label="Правая часть" data-x="1">Справа</button></div><div class="plate-note"><strong>'+plate.title+' · '+year+'</strong> '+plate.detail+'</div></div>'
 const range=root.querySelector('input'),frame=root.querySelector('.plate-view')
 function reveal(n){
  range.value=n;frame.style.setProperty('--divide',range.value+'%')
  range.setAttribute('aria-valuetext','Архив '+range.value+'%, город '+(100-range.value)+'%')
  frame.classList.toggle('whole',n==100||n==0)
  for(const [id,on] of [['#fullScan',n==100],['#fullModel',n==0],['#bothViews',n>0&&n<100]])$(id).setAttribute('aria-pressed',String(on))
 }
 range.oninput=()=>reveal(+range.value)
 function part(x){
  matching.fx=x
  all('#partsPlate button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.x===x)))
  draw()
 }
 all('#partsPlate button').forEach(b=>b.onclick=()=>part(+b.dataset.x))
 const zoom=$('#zoomPlate')
 zoom.onclick=()=>{
  const on=matching.zoom===1
  matching.zoom=on?2:1
  $('#partsPlate').hidden=!on
  zoom.setAttribute('aria-pressed',String(on))
  zoom.setAttribute('aria-label',on?'Вернуть весь кадр':'Увеличить вдвое')
  part(.5)
 }
 $('#fullScan').onclick=()=>reveal(100);$('#fullModel').onclick=()=>reveal(0);$('#bothViews').onclick=()=>reveal(50)
 $('#prevPlate').onclick=()=>goPlate(plates[(idx+plates.length-1)%plates.length])
 $('#nextPlate').onclick=()=>goPlate(plates[(idx+1)%plates.length])
 $('#readPrint').onclick=()=>library(plate.pic)
 $('#closePrint').onclick=()=>dismissPlate()
 root.hidden=false;reveal(44);range.focus({preventScroll:true});draw()
}
function goPlate(plate){
 const [y,stop]=plate.key.split('-')
 walkMenuAt(trail.findIndex(x=>x.id===stop),+y)
 if(!flat)plateOpen(plate)
}
function framedView(){
 const rect=walkRect()
 return flat?{...view,rect,d:view.d*innerHeight/rect.h}:{...view,rect}
}
function walkCamera(){
 const rect=walkRect()
 if(flat)return {...view,rect,d:view.d*innerHeight/rect.h}
 if(matching){
  const area=$('.plate-fit').getBoundingClientRect(),{plate,zoom,fx}=matching
  const [iw,ih,l,t,w,h]=plate.crop
  const factor=Math.min(area.width/w,area.height/h)*zoom
  const frame=$('.plate-view')
  frame.style.width=Math.min(area.width,w*factor)+'px'
  frame.style.height=Math.min(area.height,h*factor)+'px'
  const r=frame.getBoundingClientRect(),dx=(w*factor-r.width)*fx,dy=(h*factor-r.height)*.64
  Object.assign(frame.querySelector('img').style,{width:iw*factor+'px',height:ih*factor+'px',left:(-l*factor-dx)+'px',top:(-t*factor-dy)+'px'})
  return {...view,rect:cameraFrame(plate,{x:r.x-dx,y:r.y-dy,w:w*factor,h:h*factor}),print:true}
 }
 if(lens&&!view.map&&!view.walk)return {...view,rect:cameraFrame(lens,rect)}
 return {...view,rect}
}
function resetWalk(n=0){
 walkAngle=n
 const stop=trail[walkIndex],scene=stop.scenes[years.indexOf(year)]
 lens=addressIndex<0&&!n&&!flat?plates.find(p=>p.key===year+'-'+stop.id):null
 const [x,z,h,yaw,angle,dist]=addressIndex>=0?addressView(n):angles(stop,scene)[n]
 const rect=walkRect(),d=dist>=1000?Math.max(dist,(flat?1720:1850)*rect.h/rect.w):dist
 fly(flat?{x,z,h:0,yaw:0,angle:1.57078,d:Math.max(94,d*1.35),walk:false,map:true}:{x,z,h,yaw,angle,d,walk:false,map:false},false)
 all('#walkViews button').forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))
}
function compareSeven(){
 const dialog=document.createElement('dialog')
 dialog.className='seven'
 dialog.setAttribute('aria-label','Дом Гурболиковых в двух ракурсах')
 const picture=(src,x,y,w,h,caption)=>'<figure><div style="aspect-ratio:'+w*(src==='nik-view0'?1.5:2030/1301)+'/'+h+'"><img alt="'+caption+'" style="width:'+100/w+'%;left:'+(-x*100/w)+'%;top:'+(-y*100/h)+'%" src="'+lib[src][3]+'"></div><figcaption>'+caption+'</figcaption></figure>'
 dialog.innerHTML='<header><strong>Дом Гурболиковых</strong><button autofocus aria-label="Закрыть сравнение">'+icon('X',19)+'</button></header>'+
 '<p>Посчитайте окна верхнего этажа. Под окнами второго видны те же круглые медальоны.</p><section>'+
 picture('71e2653094',.229,.305,.228,.255,'Л. Шарбер · начало XX века')+picture('nik-view0',.489,.256,.481,.507,'Alexxx1979 · 9 мая 2015')+
 '</section><footer>Никольская, 13 / Адмиралтейская, 25<br><a target="_blank" rel="noopener" href="'+lib['71e2653094'][5]+'">Открытка</a> · <a target="_blank" rel="noopener" href="'+lib['nik-view0'][5]+'">Фото Alexxx1979</a> · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Фрагменты</footer>'
 dialog.onclick=e=>{if(e.target===dialog||e.target.closest('button'))dialog.close()}
 dialog.onclose=()=>dialog.remove()
 document.body.append(dialog);dialog.showModal()
}
function walkMenuAt(i,y,hold=false,j=-1){
 const step=trail[i],idx=years.indexOf(y)
 if(!step||idx<0)return
 const local=j>=0&&j<nikRoute.length
 addressIndex=local?j:-1
 const route=local?nikRoute:trail,pos=local?j:i,place=route[pos],end=pos===route.length-1
 const site=historyPlace((local?'nik-':'walk-')+place.id)
 const advance=k=>local?openAddress(k,year):walkMenuAt(k,year)
 const entry=local?site.scenes.find(s=>s.year===y):step.scenes[idx],next=route[(pos+1)%route.length]
 const [title,,,img,date]=entry?lib[entry.pic]:[]
 const cap=entry?escape(entry.caption||title.replace(' ('+date+')','')):''
 const plate=!local&&!flat&&plates.find(p=>p.key===y+'-'+step.id)
 const primary=local&&img?'<button class="walk-photo" data-lib="'+entry.pic+'"><img src="'+img+'" alt="'+cap+'"><span>'+icon('BookOpen',15)+' Открыть лист</span></button>':img?'<button class="walk-photo" id="comparePrint"><img src="'+img+'" alt="'+cap+'"><span>'+icon('Layers2',15)+(plate?' Сопоставить с городом':' Сравнить с видом')+'</span></button>':''
 const options=route.map((s,k)=>'<option value="'+k+'" '+(k===pos?'selected':'')+'>'+(k+1)+' / '+route.length+' · '+s.name+'</option>').join('')
 const top='<div class="walk-head"><button id="prevWalk" aria-label="Предыдущая остановка" '+(pos===0?'disabled':'')+'>'+icon('ChevronLeft',17)+'</button><select id="walkStop" aria-label="Остановка">'+options+'</select><button id="nextWalk" aria-label="'+(end?'К началу прогулки':'Дальше · '+next.name)+'">'+icon(end?'RotateCcw':'ChevronRight',18)+'</button></div>'
 const views='<div id="walkViews"><button>'+icon('Camera',15)+' К месту</button><button>'+icon('RotateCcw',14)+(step.id==='wall'&&y<=1793?' Вся крепость':' Другой вид')+'</button></div>'
 const branch=local?'<button class="branch" id="cityWalk">'+icon('Map',15)+' Весь маршрут от кремля</button>':onNikolskaya(y)&&i>=3?'<button class="branch" data-nik="'+[0,5,7,9][i-3]+'">'+icon('Footprints',16)+' Никольская · '+nikRoute.length+' остановок '+icon('ChevronRight',15)+'</button>':''
 const pair=place.id==='seven'?'<button class="branch pair" id="compareSeven">'+icon('Layers2',15)+' Сравнить два снимка</button>':''
 const headline=entry?.title||place.name
 const text=(pair||branch)+'<div class="walk-copy"><div class="label">'+y+' год</div><h2>'+escape(headline)+'</h2><p>'+escape(entry?.text||missingView(site,y))+'</p>'+views+(pair?branch:'')+'</div>'
 const source=img?'<figcaption><button data-lib="'+entry.pic+'">'+cap+' · '+escape(date)+' '+icon('BookOpen',14)+'</button></figcaption>':entry?sourceRow(entry.pic):''
 const more=entry?'<figure>'+primary+source+'</figure><details id="walkRefs"><summary>Источники · '+(entry.refs.length+1)+'</summary>'+[entry.pic,...entry.refs].map(sourceRow).join('')+'</details>':''
 const history='<button class="branch history-link" data-spot="'+site.id+'" data-keep="1">'+icon('Clock3',15)+' История места</button>'
 sheet('walk',icon('Map',16)+(local?' Никольская до Волги':' От кремля до Волги'),top+text+history+more+'<button class="walk-go">'+(end?(local?'К началу улицы':'Вернуться к кремлю'):'Дальше · '+next.name)+icon('ArrowRight',17)+'</button>')
 walkIndex=i
 pinFilter=false;selected={id:walkId(i,y),tag:local?'Никольская до Волги':'От кремля до Волги',title:headline,where:place.name}
 changeYear(y,false);syncHash(selected.id)
 all('#walkYears [data-year]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.year===y)))
 $('#walkStop').onchange=e=>advance(+e.target.value)
 $('#prevWalk').onclick=()=>advance(pos-1)
 $('#nextWalk').onclick=$('.walk-go').onclick=()=>advance((pos+1)%route.length)
 if(pair)$('#compareSeven').onclick=compareSeven
 if(local)$('#cityWalk').onclick=()=>walkMenuAt(i,year)
 all('#walkViews button').forEach((b,j)=>b.onclick=()=>resetWalk(j))
 if(img&&!local)$('#comparePrint').onclick=()=>{
  if(plate)return plateOpen(plate)
  const over=$('#printLayer')
  over.innerHTML='<img alt="'+cap+'" src="'+img+'"><div class="glass"><button id="readPrint">'+icon('BookOpen',14)+' '+escape(date)+'</button><input type="range" min="0" max="100" value="94" aria-label="Непрозрачность изображения"><button id="closePrint" aria-label="Закрыть сравнение">'+icon('X',17)+'</button></div>'
  over.hidden=false
  $('#printLayer input').oninput=e=>$('#printLayer img').style.opacity=+e.target.value/100
  $('#closePrint').onclick=()=>over.hidden=true;$('#readPrint').onclick=()=>library(entry.pic)
 }
 if(!hold)resetWalk()
 else{
  motion=null
  all('#walkViews button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===walkAngle)))
 }
 persistView()
 if(!local&&(y===1985&&step.id==='bank'||y===1912&&step.id==='street')&&!hold)scene.restart?.()
}
function startWalk(){
 locked=true;updateLock()
 walkMenuAt(0,years.includes(year)&&year!==2026?year:1896)
}
function updateLock(){
 const el=$('#walkLock')
 el.innerHTML=icon('LocateFixed',15)+(locked?'Ракурс закреплён':'Закрепить ракурс')
 el.setAttribute('aria-pressed',String(locked))
}
put('#walkYears','<button id="walkLock"></button><div>'+years.map(y=>'<button data-year="'+y+'">'+y+'</button>').join('')+'</div>')
$('#walkLock').onclick=()=>{locked=!locked;updateLock();if(!locked)resetWalk();persistView()}
updateLock()
all('#walkYears [data-year]').forEach(b=>b.onclick=()=>walkMenuAt(walkIndex,+b.dataset.year,locked||view.map&&(!flat||view.d>590),addressIndex))
$('#startWalk').onclick=startWalk
// Rare actions wait in one menu. Light and traffic keep it open to see the change.
function menu(open){$('#menu').hidden=!open;$('#more').setAttribute('aria-expanded',String(open))}
$('#allStories').onclick=()=>$('#stories').click()
$('#more').onclick=()=>menu($('#menu').hidden)
$('#menu').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!['night','live'].includes(b.id))menu(false)})
window.addEventListener('pointerdown',e=>{if(!$('#menu').hidden&&!e.target.closest('#menu,#more'))menu(false)},true)

function sections(active){
 return '<div class="sections">'+[['list','Истории'],['chronicle','Хроника'],['buildings','Здания']].map(([key,name])=>'<button data-section="'+key+'" aria-pressed="'+(key===active)+'">'+name+'</button>').join('')+'</div>'
}
const linkOut=(url,title)=>'<a href="'+escape(url)+'" rel="noopener noreferrer" target="_blank">'+escape(title)+' ↗</a>'
const vehicleName=r=>r.id==='xm'?'Х № 6 с прицепом М':r.name+(r.number?' № '+r.number:'')
let lifeGroup=groups[0],age=0,reading=null,quayMode=0
const defaults={words:'',era:'',mode:'',scroll:0}
let directory={...defaults}
const face=(id,alt='')=>{
 const p=likenesses[id]
 if(!p){
  const name=placeById(id).title
  return '<span class="likeness initials" aria-hidden="true">'+escape(name.split(' ').map(s=>s[0]).slice(0,2).join(''))+'</span>'
 }
 return '<img loading="lazy" decoding="async" class="likeness" style="object-position:'+p.focus+'" alt="'+escape(alt)+'" src="people/'+id+'.jpg">'
}
const visitPerson=r=>'<button class="visit" data-place="'+r.id+'">'+face(r.id)+'<span>'+escape(r.title)+'<small>'+escape(r.date||r.year)+' · '+escape(r.role||portraits[r.id].role)+'</small></span>'+icon('ChevronRight',16)+'</button>'
const placeButton=r=>'<button class="item" data-place="'+r.id+'">'+(people.includes(r)?face(r.id):'')+'<b>'+escape(people.includes(r)?r.outside?r.date:r.year:r.date||r.year)+'</b><span>'+escape(r.title)+(r.place?'<small>'+escape(r.place)+'</small>':'')+'</span>'+icon('ChevronRight',16)+'</button>'
const byEra={'old':[1300,1799],'imperial':[1800,1899],'silver':[1900,1917],'soviet':[1918,1945],'late':[1946,1999]}
function personResults(){
 const {words,era,mode}=directory,parts=terms(words),query=norm(words)
 const period=byEra[era]
 return people.filter(r=>{
  if(era&&(period?r.year<period[0]||r.year>period[1]:String(r.year)!==era))return false
  if(mode==='first'&&r.guide||mode==='model'&&!portraits[r.id]||mode==='photo'&&!likenesses[r.id])return false
  return matchParts(parts,norm([r.title,r.place,r.year,r.date,r.role||portraits[r.id].role,r.text,r.monologue].join(' ')))
 }).sort((a,b)=>Number(norm(b.title).includes(query))-Number(norm(a.title).includes(query)))
}
function directoryView(){
 const y=directory.era||String(year)
 const periods=[['','Все эпохи'],...(!byEra[y]&&people.some(r=>String(r.year)===y&&!r.outside)?[[y,y+' год']]:[]),['old','До 1800'],['imperial','XIX век'],['silver','1900–1917'],['soviet','1918–1945'],['late','После 1945']]
 const choose=(key,label,options)=>'<select aria-label="'+label+'" id="who-'+key+'">'+options.map(([value,name])=>'<option value="'+value+'"'+(directory[key]===value?' selected':'')+'>'+name+'</option>').join('')+'</select>'
 return '<div class="directory"><input type="search" aria-label="Поиск по людям" id="who-words" placeholder="Имя, год, улица или занятие" value="'+escape(directory.words)+'">'+
  '<div class="pickers">'+choose('era','Эпоха',periods)+choose('mode','Вид встречи',[['','Все встречи'],['first','От первого лица'],['model','На улице'],['photo','С портретом']])+'</div>'+
  '<div class="who-meta"><output id="who-count" aria-live="polite"></output><button id="who-reset">Сбросить</button></div></div><div id="who-list"></div>'
}
function walkMenu(){
 return '<h3>Три встречи за прогулку</h3>'+walks.map(w=>'<button class="item walk" data-place="'+w.ids[0]+'">'+face(w.ids[0])+'<span>'+escape(w.title)+'<small>'+escape(w.caption)+'</small></span>'+icon('ArrowRight',16)+'</button>').join('')
}
function stepsFor(w,r){
 const step=w.ids.indexOf(r.id)
 return '<div role="navigation" class="walk-steps" aria-label="'+escape(w.title)+'"><h3>'+escape(w.title)+'</h3>'+w.ids.map((id,i)=>{
  const t=placeById(id)
  return '<button data-place="'+id+'" '+(i===step?'aria-current="step" disabled':'')+'><b>'+(i+1)+'</b>'+face(id)+'<span>'+escape(t.title)+'<small>'+t.year+' · '+escape(t.role)+'</small></span>'+(i===step?'':icon('ChevronRight',15))+'</button>'
 }).join('')+'</div>'
}
function fillDirectory(){
 const rows=personResults()
 $('#who-count').textContent='Люди Астрахани · '+rows.length+' из '+people.length
 $('#who-reset').hidden=!directory.era&&!directory.mode&&!directory.words
 const highlights=['shevchenko','vera','velimir','shalyapin','nansen','klimashevskaya']
 const top=$('#who-reset').hidden?highlights.map(placeById):[]
 const featured=top.length?'<div class="featured">'+top.map(r=>'<button data-place="'+r.id+'">'+face(r.id)+'<span>'+escape(r.title.split(' ').pop())+'</span><small>'+r.year+'</small></button>').join('')+'</div>'+walkMenu()+'<h3>По времени</h3>':''
 put('#who-list',featured+(rows.map(placeButton).join('')||'<p>Совпадений нет. Измените запрос или сбросьте фильтры.</p>'))
}
function lifeMenu(key){
 lifeGroup=groups.find(g=>g.id===key)||lifeGroup
 const options=groups.map(g=>'<button data-group="'+g.id+'" aria-pressed="'+(lifeGroup===g)+'">'+icon(g.icon,16)+g.title+'</button>').join('')
 const addon=lifeGroup.id==='street'?'<button class="cta" data-fleet="yes">'+icon('TramFront')+' Десять поездок на трамвае</button>':''
 const directoryOpen=lifeGroup.id==='people'
 sheet('life',icon('MapPin')+' Жизнь города','<h2>'+(directoryOpen?'Люди Астрахани':'Астрахань вблизи')+'</h2><div class="life-tabs">'+options+'</div>'+(directoryOpen?directoryView():lifeGroup.rows.map(placeButton).join(''))+addon)
 syncHash(directoryOpen?'life':'life-'+lifeGroup.id);selected=null;pinFilter=true
 if(!directoryOpen)return
 for(const field of ['words','era','mode'])$('#who-'+field).oninput=e=>{directory[field]=e.target.value;directory.scroll=0;fillDirectory()}
 $('#who-reset').onclick=()=>{directory={...defaults};lifeMenu('people');$('#who-words').focus()}
 fillDirectory()
 body.scrollTop=directory.scroll
}
function account(r){
 const guide=guides[r.guide],content=guide?guide.text:r.monologue
 const label=guide?'Рассказ экскурсовода':'От первого лица · пересказ'
 const detail=r.monologue?'<p>'+escape(r.monologue)+'</p>':''
 const v=r.voice,clip=v&&v[useEnglish?'en':'ru']
 const original=v?'<section class="original-voice"><h3>Настоящий голос</h3><b>'+escape(v.title)+'</b><p>'+escape(v.about)+'</p>'+
  '<audio controls preload="none" aria-label="'+escape(v.title)+'" src="'+(useEnglish?'../':'')+'voices/'+clip.file+'.mp3"></audio>'+linkOut(clip.source,'Откуда запись')+'</section>':''
 const again=r.recreated
 const recreated=again?'<section class="original-voice"><h3>Голос воссоздан</h3><b>'+escape(again.title)+'</b><p>'+escape(again.about)+'</p>'+
  '<audio controls preload="none" aria-label="'+escape(again.title)+'" src="'+(useEnglish?'../':'')+'voices/'+again.file+'.mp3"></audio>'+
  '<details class="transcript"><summary>Текст письма</summary><p>'+escape(again.text)+'</p></details>'+linkOut(again.source,'Письмо целиком')+'</section>':''
 const recording=r.phonogram?'<div class="phonogram">'+linkOut(r.phonogram,r.id==='tolstoy'?'Голос Толстого · письмо Давыдову, 1908':'Голос Горького · выступление, 1934')+'</div>':''
 const where=r.outside?'<div class="minor">За городом · на карте современная Астрахань</div>':r.panorama?'<div class="minor">Панорама города</div>':''
 return where+'<div class="narrative">'+label+' · ИИ-озвучка</div>'+detail+'<p>'+escape(r.text)+'</p>'+original+recreated+recording+
  (guide?'<details class="transcript"><summary>Текст экскурсии</summary><p>'+escape(content)+'</p></details>':'')
}
function connections(r){
 const walk=walks.find(w=>w.ids.includes(r.id))
 const rows=(r.related||[]).filter(id=>!walk?.ids.includes(id)).map(placeById).filter(Boolean)
 const portrait=r.externalPortrait?'<div class="phonogram">'+linkOut(r.externalPortrait,'Фотография · '+r.title)+'</div>':''
 const building=catalogue.find(a=>a[0]===buildingsByPerson[r.id])
 const house=building?'<button class="visit" data-building="'+building[1]+'" data-date="'+r.year+'">'+icon('Landmark',19)+'<span>Дом в разные годы<small>'+escape(building[6])+'</small></span>'+icon('ChevronRight',16)+'</button>':linkedSites('people',r)
 const photos={nansen:[['04def568fd','Кремль · 1925'],['be9589aaf6','Кутум · 1925'],['003337d281','Рынок · 1925'],['349007830b','В порту · 1925']],chernetsov:[['300f6e8fb5','Акварель · 1838'],['0bd505af28','Фотография · 1864']],razin:[['4691a74daa','Гравюра · около 1719']]}[r.id]||[]
 const album=photos.length?'<div class="people-album">'+photos.map(([id,text])=>'<button data-lib="'+id+'"><img loading="lazy" alt="" src="img/'+id+'.webp">'+text+'</button>').join('')+'</div>':''
 const water=r.id==='kurakin'?'<button class="visit" data-place="cages">'+icon('Ship')+' К садку «Живая рыба»</button>':''
 return portrait+album+water+(walk?stepsFor(walk,r):'')+house+(rows.length?'<h3>Связанные истории</h3>'+rows.map(visitPerson).join(''):'')
}
function enlarge(r){
 const p=likenesses[r.id],dialog=document.createElement('dialog')
 dialog.className='portrait';dialog.setAttribute('aria-label',r.title)
 dialog.innerHTML='<button autofocus aria-label="Закрыть портрет">'+icon('X',20)+'</button>'+face(r.id,r.title)+'<p>'+escape(p.credit)+'</p>'+
 linkOut('https://commons.wikimedia.org/wiki/File:'+p.file,'Оригинал на Wikimedia Commons')+
 (p.cc?' · '+linkOut('https://creativecommons.org/licenses/'+p.cc+'/', 'CC '+p.cc.replace('/',' ').toUpperCase())+' · Уменьшенная копия':p.license?' · '+linkOut('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0'):'')
 dialog.onclick=e=>{if(e.target===dialog||e.target.closest('button'))dialog.close()}
 dialog.onclose=()=>dialog.remove()
 document.body.append(dialog);dialog.showModal()
}
function heading(r){
 const portrait=likenesses[r.id],p=portraits[r.id]
 return '<div class="biography">'+(portrait?'<button id="enlarge" aria-label="Увеличить изображение · '+escape(r.title)+'">'+face(r.id,r.title)+icon('Maximize',15)+'</button>':'')+'<div>'+
  '<div class="byline">'+escape(r.date||r.year)+' · '+escape(r.role||p?.role)+'</div><h2>'+escape(r.title)+'</h2>'+
  '<div class="minor">'+icon('MapPin',13)+' '+escape(r.place)+'</div></div></div>'+
  (r.guide?'<div class="guide-name">Аудиоэкскурсия · '+escape(guides[r.guide].title)+'</div>':'')+
  '<div class="soundtrack"><button id="narrate">'+icon('Play',15)+' Слушать</button>'+
  '<input type="range" min="0" max="1" value="0" step=".1" disabled aria-label="Позиция в рассказе" id="speechPos"><output id="speechTime">0:00</output>'+
  '<audio preload="metadata"></audio></div>'
}
function stopReading(){
 if(!reading)return
 const a=reading;reading=null
 a.pause()
 if(a.src.startsWith('blob:'))URL.revokeObjectURL(a.src)
 a.removeAttribute('src');a.load()
}
// Only one recording plays at a time: the narration or an original voice.
document.addEventListener('play',e=>{
 for(const a of document.querySelectorAll('audio'))if(a!==e.target)a.pause()
},true)
function prepareReading(r){
 const a=reading=$('.soundtrack audio'),btn=$('#narrate'),pos=$('#speechPos')
 const clock=n=>Math.floor(n/60)+':'+String(Math.floor(n)%60).padStart(2,'0')
 const progress=()=>{
  if(a!==reading||!Number.isFinite(a.duration))return
  pos.disabled=false;pos.max=a.duration;pos.value=a.currentTime
  pos.setAttribute('aria-valuetext',clock(a.currentTime)+' из '+clock(a.duration))
  $('#speechTime').textContent=clock(!a.currentTime||a.ended?a.duration:a.currentTime)
 }
 function update(){
  if(a!==reading)return
  btn.innerHTML=a.error?icon('RotateCcw',14)+' Повторить':a.ended?icon('RotateCcw',14)+' Ещё раз':
   !a.paused?icon('Pause',14)+' Пауза':icon('Play',14)+(a.currentTime?' Продолжить':' Слушать')
  progress()
 }
 a.ontimeupdate=a.onloadedmetadata=progress
 a.onpause=a.onplaying=a.onended=a.onerror=a.onseeked=update
 a.dataset.person=r.id
 // Loading only the open story as a small Blob makes seeking work on a
 // portable server without HTTP byte ranges. Discard a late response on exit.
 let pending
 async function loadClip(){
  if(pending)return pending
  pending=(async()=>{
   try{
    const response=await fetch('people/'+(r.guide||r.id)+'.mp3')
    if(!response.ok)throw Error('audio')
    const data=await response.blob()
    if(reading!==a)return
    if(a.src.startsWith('blob:'))URL.revokeObjectURL(a.src)
    a.src=URL.createObjectURL(data)
   }catch{
    if(reading===a)btn.innerHTML=icon('RotateCcw',14)+' Повторить'
   }finally{pending=null}
  })()
  return pending
 }
 loadClip()
 btn.onclick=async()=>{
  if(!a.paused){a.pause();return}
  if(a.error||!a.hasAttribute('src')){btn.innerHTML='Загрузка…';await loadClip()}
  if(a!==reading||!a.hasAttribute('src'))return
  if(a.ended)a.currentTime=0
  try{const playing=a.play();update();await playing}
  catch(e){if(reading===a&&e.name!=='AbortError'){update();toast('Запись не загрузилась. Нажмите ещё раз.')}}
 }
 pos.oninput=()=>{a.currentTime=+pos.value;progress()}
 if($('#enlarge'))$('#enlarge').onclick=()=>enlarge(r)
}
function focusPerson(r,close=true){
 const p=portraits[r.id]
 const target=close&&p?{x:p.x,z:p.z,h:(p.y||0)+.985,yaw:p.yaw,angle:.105,d:3.34}:r
 fly({x:target.x,z:target.z,h:target.h,yaw:flat?0:target.yaw,d:flat?Math.max(300,target.d):target.d,angle:flat?1.5707:target.angle,map:flat,walk:false},false)
}
function openPlace(r){
 if(!r)return
 lifeGroup=groups.find(g=>g.rows.includes(r))
 const {title}=lifeGroup,voice=lifeGroup.id==='people'
 const subset=voice?personResults():[]
 const rows=subset.length>1&&subset.includes(r)?subset:lifeGroup.rows,i=rows.indexOf(r)
 if(state==='life'&&voice)directory.scroll=body.scrollTop
 const jump=(n,label)=>'<button data-place="'+rows[(i+n+rows.length)%rows.length].id+'">'+label+'</button>'
 const more=(r.story?'<button data-story="'+r.story+'">'+icon('BookOpen',14)+' К истории</button>':'')+(r.archive?'<button data-lib="'+r.archive+'">'+icon('Library',14)+' Архив</button>':'')
 const placeSwitch=voice&&!flat&&portraits[r.id]?'<button id="framePerson"></button>':''
 const controls=!voice&&!flat?'<button id="lifePlay"></button><button data-place="'+r.id+'">'+icon('RotateCcw',13)+' Сначала</button>':''
 const ride=r.id==='raf'&&!flat
 const browse=ride?'<div class="quay"><label for="quayTime"><span>Савушкина</span><strong id="quayDist"></strong><span>Стадион</span></label><input id="quayTime" type="range" min="0" max="'+riversideRoute(D).duration+'" step=".1" value="0"><div class="options"><button data-quay="0">Бульвар</button><button data-quay="95">У Волги</button><button data-quay="999">Стадион</button><button id="quayView">Дорога впереди</button></div></div>':''
 sheet('place',icon('ChevronLeft',15)+title+' · '+(i+1)+' из '+rows.length,
  (voice?heading(r):'<div class="label">'+(r.date||r.year)+' · '+title+'</div><h2>'+escape(r.title)+'</h2>'+
  (r.place?'<div class="minor">'+icon('MapPin',14)+' '+escape(r.place)+'</div>':''))+
  '<div class="options life-tools">'+controls+placeSwitch+more+'</div>'+browse+
  (r.id==='nansen'?nansenTour():'')+
  (voice?account(r):'<p>'+escape(r.text)+'</p>')+
  (r.quote?'<blockquote>«'+escape(r.quote)+'»<small>'+escape(r.credit)+'</small></blockquote>':'')+
  (voice?connections(r):'')+'<div class="next">'+jump(-1,icon('ArrowLeft',15)+' Назад')+jump(1,'Дальше '+icon('ArrowRight',15))+'</div>'+
  '<h3>Источники</h3><div class="origins life-sources">'+linkOut(r.source,sourceLabels[r.source]||new URL(r.source).hostname)+(r.also?linkOut(r.also,'См. также · '+new URL(r.also).hostname):'')+(r.map?linkOut(r.map,'Снимок со спутника · 1979'):'')+(r.refs||[]).map((u,j)=>linkOut(u,sourceLabels[u]||(j+2)+' · '+new URL(u).hostname)).join('')+'</div>')
 selected={...r,id:'life-'+r.id,point:r.id,tag:title,where:r.place}
 keep=null;pinFilter=false
 if(ride){
  quayMode=0
  $('#quayView').onclick=e=>{quayMode=(quayMode+1)%3;e.currentTarget.textContent=['Дорога впереди','Сверху','К машине'][quayMode];draw()}
  $('#quayTime').oninput=e=>{age=+e.target.value;running=false;refreshLive();draw()}
  for(const b of all('[data-quay]'))b.onclick=()=>{age=Math.min(+b.dataset.quay,riversideRoute(D).duration);draw()}
 }
 if(voice){
  prepareReading(r)
  if($('#framePerson'))$('#framePerson').onclick=()=>focusPerson(r,view.map||view.walk||view.d>=7)
 }
 if(controls)$('#lifePlay').onclick=()=>$('#live').click()
 age=0;scene.restart?.();refreshLive();changeYear(r.outside?2026:r.year);syncHash(selected.id)
 if(r.outside){
  $('h1').textContent=r.title
  $('#subtitle').textContent=r.place
  put('#eyebrow','За пределами города · '+escape(r.date||r.year))
 }
 if(voice)return focusPerson(r)
 fly({x:r.x,z:r.z,h:r.h,angle:flat?1.5707:r.angle,yaw:flat?0:r.yaw,d:flat?450:r.d,map:flat,walk:false},false)
}
function placeCamera(t,dt){
 if(!flat&&portraits[selected.point]){
  const close=!view.map&&!view.walk&&view.d<7,b=$('#framePerson')
  if(b&&b.dataset.close!==String(close)){
   b.dataset.close=close
   b.innerHTML=icon(close?'MapPin':'Camera',14)+(close?' Показать место':' К герою')
  }
 }
 const rect=panel.getBoundingClientRect(),portrait=mobile()&&innerHeight>550
 const x=portrait?0:rect.right+9,y=portrait?102:69
 const w=innerWidth-x-(portrait?0:54),h=Math.max(90,(portrait?rect.top:innerHeight-94)-y)
 if(running&&!view.map&&!document.hidden&&$('#library').hidden)age+=dt
 if(selected.point==='raf'&&!flat&&!view.walk&&!view.map){
  let route=riversideRoute(D)
  if(age>=route.duration){
   age=route.duration
   if(running){running=false;refreshLive()}
   $('#lifePlay').innerHTML=icon('Play',13)+' Ещё раз'
  }
  const pose=route.current(age)
  $('#quayTime').value=age;$('#quayDist').textContent=distance(age*7)
  const rect={x,y,w,h},base={...view,elapsed:age,rect}
  if(quayMode===1){
   const tilt=pose.a-1.57079633
   return {...base,x:pose.x-9*Math.sin(tilt),z:pose.z-9*Math.cos(tilt),h:1.55,yaw:tilt,d:6.32,angle:.012}
  }
  if(quayMode===2)return {...base,x:pose.x,z:pose.z,d:69,h:.18,angle:1.03,yaw:pose.a-1.571}
  // At the last corner, lift the camera to reveal the stadium behind the
  // trees. The vehicle remains at the end of the attested outbound segment.
  const approach=limit((age-route.duration+9)/8,0,1)
  const lift=approach*approach*(3-2*approach)
  return {...base,x:pose.x+26*lift,z:pose.z-102*lift,h:view.h+3*lift,
    yaw:pose.a+1.092+view.yaw-selected.yaw-1.14*lift,angle:view.angle+.231*lift,
    d:(view.d+210*lift)*Math.max(1,1.22*h/w)}
 }
 const p=view.map||view.walk?null:followPlace(selected.point,age)
 return {...view,x:view.x+(p?.x||0),z:view.z+(p?.z||0),elapsed:age,rect:{x,y,w,h},
  d:view.d*(flat?innerHeight/h:view.walk||view.map||portraits[selected.point]&&view.d<7?1:Math.max(1,1.26*h/w))}
}
$('#explore').onclick=()=>{
 if(state==='life')return closePanel()
 directory={...defaults,era:people.some(p=>p.year===year&&!p.outside)?String(year):''}
 lifeMenu('people')
}

function fleetMenu(){
 sheet('fleet',icon('TramFront')+' Трамваи Астрахани',
  '<div class="label">1900–2003</div><h2>По городу на трамвае</h2><div class="minor">Выберите вагон. Во время поездки можно менять скорость и перемещаться по линии.</div><div class="rolling-list">'+fleet.map(r=>'<button class="item" data-ride="'+r.id+'"><b>'+(r.date||r.year)+'</b><span>'+escape(vehicleName(r))+'<small>'+(r.id==='xm'?'':escape(routeName(r))+' · ')+escape(r.label)+'</small></span>'+icon('ChevronRight',16)+'</button>').join('')+'</div>'+tramLink)
 selected=null;pinFilter=true;syncHash('fleet')
}
function photoLabel(url){
 const u=new URL(url)
 if(u.host==='commons.wikimedia.org')return url.includes('plan')?'План Астрахани 1903 года':'Открытка · Никольская улица'
 if(u.host==='pastvu.com')return 'Старая Астрахань · PastVu '+u.pathname.split('/')[2]
 if(u.host==='history.astrakhan.ws')return 'Правила остановки по требованию'
 if(u.host==='transphoto.org')return u.pathname.includes('photo')?'Фотография · TransPhoto '+u.pathname.split('/')[2]:'Подвижной состав · TransPhoto'
 if(u.host==='arbuztoday.ru')return 'По следам астраханского трамвая · Арбуз '+(u.pathname.match(/chast-(\d+)/)?.[1]||'')
 if(u.host==='astmuseum.ru')return 'Астраханский музей-заповедник'
 if(u.host==='ru.wikipedia.org')return 'Справка · '+(useEnglish?latin: String)(decodeURIComponent(u.pathname.split('/').pop()).replaceAll('_',' '))
 return u.pathname.includes('/map/')?'Схема линий':u.pathname.endsWith('/lines.html')?'История маршрутов':u.pathname.endsWith('/line.html')?'Пути и контактная сеть':u.pathname.endsWith('/cars.html')?'Вагоны астраханского трамвая':'Фотолетопись электротранспорта'
}
function openRide(row){
 if(!row)return
 const i=fleet.indexOf(row),line=lineFor(row)
 const span=line.loop?'Круг от вокзала через центр, Татар-Базар и Большие Исады':row.from+' → '+row.to
 const jump=(n,name)=>'<button data-ride="'+fleet[(i+n+fleet.length)%fleet.length].id+'">'+name+'</button>'
 const detail=row.id==='ural'?' Пассажирский маршрут этого вагона неизвестен.':row.id==='ktm2'?' Номер маршрута на фотографии не читается.':''
 const points=timetable(line).stops
 const links=[...new Set([...row.sources,row.photo,...points.flatMap(p=>[p.source,p.rules]).filter(Boolean)])]
 sheet('ride',icon('ChevronLeft',15)+' Трамваи · '+(i+1)+' из 10',
  '<div class="label">'+dateOf(row)+' · '+routeName(row)+'</div><h2>'+escape(vehicleName(row))+'</h2><div class="service-name">'+escape(row.label)+'</div>'+
  '<button class="cta" id="watchAgain">'+icon('Play',14)+' В поездку</button>'+
  '<div class="rail-plan"><canvas id="trackPlan" width="640" height="260" aria-label="Схема пути"></canvas><i id="currentCar"></i></div>'+
  '<div class="minor">'+(line.loop?'Кольцо':'Участок')+' · '+distance(line.length)+'<br>'+escape(span)+'</div>'+
  '<div class="options trip-jumps"><button id="fromStart">'+icon('RotateCcw',13)+' С начала</button><button id="toPhoto">'+icon('Camera',14)+' К вагону</button></div>'+
  (points.length?'<h3>По пути</h3><div class="stop-list">'+points.map(p=>'<button data-distance="'+p.d+'">'+icon('MapPin',14)+'<span>'+escape(p.name)+(p.request?'<small>По требованию</small>':p.landmark?'<small>Ориентир</small>':'')+'</span></button>').join('')+'</div>':'')+
  '<p>'+escape(row.text+detail)+'</p><div class="next">'+jump(-1,icon('ArrowLeft',15)+' Назад')+jump(1,'Дальше '+icon('ArrowRight',15))+'</div>'+
  '<h3>Фотографии и источники</h3><div class="origins">'+links.map(url=>linkOut(url,url===row.photo?'Контактная сеть на фото':photoLabel(url))).join('')+'</div>')
 selected={id:'ride-'+row.id,car:row,line,tag:'Трамваи',title:row.name,where:row.label,x:row.focus[0],z:row.focus[1],h:4}
 keep=null;pinFilter=false
 changeYear(row.year);syncHash(selected.id);focusSpot(selected)
 $('#watchAgain').onclick=()=>toggleStage(true)
 $('#fromStart').onclick=()=>{if(!show)toggleStage(true);at=0;then=0;playing=true;playerUI();draw()}
 $('#toPhoto').onclick=()=>{if(!show)toggleStage(true);at=show.initial;then=0;playing=false;playerUI();draw()}
 toggleStage(true)
}
$('#fleet').onclick=()=>state==='fleet'?closePanel():fleetMenu()
$('#rate').onclick=()=>{
 show.rate=show.rate===1?4:show.rate===4?12:1
 $('#rate').textContent=show.rate+'×';then=0;draw()
}
$('#rideView').onclick=()=>{
 show.mode=(show.mode+1)%3;orbit={yaw:0,height:0,zoom:1}
 $('#rideView').title=['Вид из кабины','Вид сверху','Вид сбоку'][show.mode]
 put('#rideView',icon(['Camera','Map','TramFront'][show.mode]));draw()
}
const tramLink='<button class="cta" data-lib="Трамвай">'+icon('TramFront',16)+' Трамвай в фотографиях и схемах</button>'
const momentRow=e=>'<button class="item" data-moment="'+e.id+'"><b>'+e.year+'</b><span>'+escape(e.title)+'<small>'+escape(e.place)+'</small></span>'+icon('ChevronRight',16)+'</button>'
// Everyone who has a card: the catalogue at once, the other monuments of the register with
// loadFacts(). number → {key: contour, id, name, date, street, x, z}, for some a fact with its
// source. Only the catalogue has a group and the year.
const cards=new Map(catalogue.map(([key,id,group,start,name,date,street,x,z])=>[id,{key,id,group,start,name,date,street,x,z}]))
// Fifty rows «Жилой дом» say nothing, so in the list such a house goes by its address.
const nameless=a=>a.street&&/^(Жилой дом( с (магазином|лавками|хозяйственной пристройкой|лавками и хоз.+))?|Городская усадьба|Усадьба|Особняк|Лавка|Торговый корпус|Флигель|Административное здание|Общежитие|Хозпостройка|Residential house( with .+)?|Town estate|Estate|Mansion|Shop|Commercial building|Wing|Administrative building|Hostel|Outbuilding|House with shops)$/.test(a.name)
const houseRow=a=>{const [title,...rest]=nameless(a)?[a.street,a.name,a.date]:[a.name,a.street,a.date];return '<button class="item" data-building="'+a.id+'">'+icon('Landmark',17)+'<span>'+escape(title)+'<small>'+rest.filter(Boolean).map(escape).join(' · ')+'</small></span>'+icon('ChevronRight',16)+'</button>'}
const order=new Intl.Collator(useEnglish?'en':'ru',{numeric:true}).compare
const plain=t=>t.replace(/^(улица|переулок|набережная|площадь) /,'')
let byName
const sortHouses=()=>byName=[...cards.values()].map(a=>[a,nameless(a),plain(nameless(a)?a.street:a.name)]).sort((a,b)=>a[1]-b[1]||order(a[2],b[2])).map(([a])=>a)
sortHouses()
const matchParts=(words,source)=>words.every(p=>/^\d+$/.test(p)?source.split(' ').includes(p):source.includes(p))
const housesFor=words=>byName.filter(a=>matchParts(words,norm([a.name,a.street,a.id,a.date].join(' '))))
const houseRows=rows=>{
 const i=rows.findIndex(nameless),all=rows.map(houseRow)
 if(i>0)all.splice(i,0,'<h3>По адресам</h3>')
 return all
}
const changesFor=words=>chronicle.filter(e=>matchParts(words,norm([e.date,e.title,e.place,e.summary].join(' '))))
function collection(key,query=''){
 selected=null;pinFilter=true;syncHash(key)
 let isTime=key==='chronicle'
 sheet(key,icon('BookOpen')+' Город во времени',sections(key)+'<h2>'+(isTime?'Как менялся город':'Дома Астрахани')+'</h2><input type="search" aria-label="Поиск по списку" placeholder="'+(isTime?'Год, место или событие':'Название или адрес')+'" id="query"><div id="matches"></div>')
 let q=$('#query');q.value=query
 q.oninput=()=>{
  const words=terms(q.value)
  const additions=places.filter(r=>!['drainage','locks','piles','crossings','lindens'].includes(r.id)&&matchParts(words,norm([r.date,r.year,r.title,r.place,r.text].join(' '))))
  let rows=isTime?[...changesFor(words),...additions].sort((a,b)=>a.year-b.year).map(e=>e.source?placeButton(e):momentRow(e)):houseRows(housesFor(words))
  put('#matches',(isTime&&!q.value?tramLink:'')+(rows.join('')||'<p>Ничего не найдено</p>'))
 }
 q.oninput()
 if(!isTime)refill(q)
}
// The other monuments arrive with the first list or search. Fill it again, in place.
const refill=q=>{if(!factsReady)loadFacts().then(()=>{if(q.isConnected){const top=body.scrollTop;q.oninput();body.scrollTop=top}})}
const terms=t=>norm(t).split(' ').filter(a=>a&&!['улица','ул','дом','д'].includes(a))
let returnList=null
function rememberList(){
 if(state==='search')returnList=['search',$('#term').value,body.scrollTop]
 else if(['buildings','chronicle'].includes(state))returnList=[state,$('#query').value,body.scrollTop]
 else if(!['moment','house'].includes(state))returnList=null
}
function pinPlace(id,title,xz,h){
 selected={id,title,x:xz?.[0],z:xz?.[1],h,tag:'История города'}
 pinFilter=false
 if(xz)focusSpot(selected)
}
function moment(id){
 const e=chronicle.find(e=>e.id===id)
 if(!e)return
 rememberList()
 let scene=find(id)
 let related=chronicle.filter(a=>a.xz&&e.xz&&a.xz[0]===e.xz[0]&&a.xz[1]===e.xz[1])
 let near=related.length>1?'<h3>На том же месте</h3><div class="options">'+related.map(a=>'<button data-moment="'+a.id+'" class="'+(e===a?'active':'')+'">'+a.year+'</button>').join('')+'</div>':''
 const sceneId={drain:'drainage',locks:'locks',canalwork:'piles',canal:'crossings',limes:'lindens'}[id]
 let extras=sceneId?'<button class="cta" data-place="'+sceneId+'">К каналу '+icon('ArrowRight',14)+'</button>':id==='merchant'||id==='bank'||id==='puppet'?'<button class="cta" data-building="3010032002">Дом в разные годы '+icon('ArrowRight',14)+'</button>':''
 if(!extras)extras=linkedSites('events',e)
 if(wallHistory.some(r=>r[4]===id))extras='<button class="cta" data-walls="'+e.year+'">'+icon('Castle',15)+' Стены по годам</button>'
 sheet('moment',icon('ChevronLeft',15)+' Хроника','<div class="label">'+escape(e.date)+'</div><h2>'+escape(e.title)+'</h2><div class="minor">'+icon('MapPin',14)+' '+escape(e.place)+'</div><p>'+escape(e.summary)+'</p>'+(scene?'<button class="cta" data-story="'+id+'">'+icon(flat?'BookOpen':'Play',14)+(flat?' Читать историю':' Смотреть сцену')+'</button>':'')+extras+near+'<h3>Источники</h3><div class="origins">'+[e.url,e.url2].filter(Boolean).map(u=>linkOut(u,new URL(u).hostname.replace('www.',''))).join('')+'</div>')
 pinPlace('event-'+id,e.title,e.xz,e.xz?.[0]===200?21:8)
 changeYear(e.year);syncHash('event-'+id)
}
function linkedSites(field,item){
 return historyPlaces.filter(p=>p[field].includes(item)).map(p=>
  '<button class="visit" data-spot="'+p.id+'">'+icon('MapPin',17)+'<span>История места<small>'+escape(p.name)+'</small></span>'+icon('ChevronRight',16)+'</button>').join('')
}
async function openHouse(code,date){
 if(!historyPlace('house-'+code)){
  const turn=++asked
  await loadFacts()
  if(turn!==asked)return
 }
 const site=historyPlace('house-'+code)
 if(site)showSite(site,validYear(+date)?+date:year)
}
// Keep the initial scene independent of the two lazy register files.
let factsLoad,factsReady=false
const extraKeys=new Set(carded)
const loadFacts=()=>factsLoad??=Promise.all([unpack([(useEnglish?'../':'')+'data/houses.bin']),unpack(['data/monuments.bin'])]).then(([fields,found])=>{
 addFields(fields)
 for(const [id,[key,x,z,name,date,street,fact,source,yearSource,misnamed]] of Object.entries(found.houses)){
  const card={key,id,name,date,street,x,z,fact,misnamed,sources:[...new Set([source,yearSource])].filter(Boolean)}
  cards.set(id,card);addMonument(card)
 }
 for(const [id,[fact,source]] of Object.entries(found.facts)){
  const card=cards.get(id)
  if(card)addMonument(Object.assign(card,{fact,sources:[source]}))
 }
 sortHouses();cityIndex=null;factsReady=true
}).catch(()=>{factsLoad=null})
const factText=({type,values},v)=>values?values[v][useEnglish?'en':'ru']:type==='text'&&useEnglish?latin(v):v
const factRows=i=>{const all=houseFacts(i,D);return Object.entries(houseFields).filter(([k,f])=>f.card&&all[k].state==='known').map(([k,f])=>({...all[k],field:k,text:(f.card[useEnglish?'en':'ru']?f.card[useEnglish?'en':'ru']+': ':'')+factText(f,all[k].value)}))}
const factLinks=i=>{const all=houseFacts(i,D);return Object.entries(houseFields).filter(([k,f])=>f.link&&all[k].state==='known').map(([k,f])=>linkOut(all[k].value,f.link[useEnglish?'en':'ru']))}
const sites={'shella-la.livejournal.com':'Живой Журнал shella-la','ru.wikivoyage.org':'Викигид'}
const factSource=({by,source})=>{
 if(!/^https?:/.test(source))return '<span>'+escape(source)+'</span>'
 const site=new URL(source).hostname.replace('www.','')
 return linkOut(source,by==='osm'?'OpenStreetMap · ODbL':by==='dataset'?'how-old-is-this.house · ODbL':sites[site]||site)
}
// The same site can be reached from a search result, a map tap, a record or
// a walk. Its identity survives years without a documented view of the house.
let addressIndexByPoint
const book=()=>addressIndexByPoint??=makeBook(D,addresses())
async function goToAddress(title,x,z){
 const found=book().at(x,z,title)
 if(!factsReady&&extraKeys.has(found?.key)){
  const turn=++asked
  await loadFacts()
  if(turn!==asked)return
 }
 if(found)showSite(addressPlace(D,x,z)||found,year)
}
const validYear=y=>Number.isInteger(y)&&y>=eras[0][0]&&y<=2026
const closestScene=(site,y)=>site.scenes?.reduce((a,b)=>!a||Math.abs(b.year-y)<Math.abs(a.year-y)?b:a,null)
const siteRoute=(site,y)=>site.id.startsWith('address-')||site.id.startsWith('parcel-')?
 site.id.replace('-', '-'+y+'-'):site.id.startsWith('house-')?site.id+'-'+y:'spot-'+y+'-'+site.id
function missingView(site,y){
 if(y===2026&&!site.scenes?.length)return site.key==null?'Здесь пока есть только отметка на карте.':'Когда построили нынешний дом, пока неизвестно.'
 if(site.house&&y<site.house[3])return 'Для этого года у нас есть адрес участка. Нынешнее здание показано в более поздние годы.'
 if(site.nik&&y<1817)return 'Здесь ещё нет Никольской. Метка показывает место будущей улицы.'
 if(site.scenes?.length)return 'Вид этого места за выбранный год пока не найден. Можно посмотреть его в другие годы.'
 if(guessed(site.key,y))return 'Дом в модели условный: план 1901 года показывает здесь застроенный квартал, но не отдельные дома.'
 return 'Как выглядело это место в выбранном году, пока неизвестно.'
}
function placeView(site){
 const {x,z,key}=site,map=view.map
 const height=key==null?9:heightOf(key,D)
 const d=map?flat?282:385:Math.max(145,height*3.6)
 const preset=site.nik?.scenes[1]?.focus
 if(key===cinemaKey){
  if(map)fly({x:723,z:-22,h:0,yaw:0,angle:1.57078,d:flat?175:240,map,walk:false},false)
  else fly({x:705.5,z:-33,h:8.6,yaw:-2.52,angle:-.054,d:45,map,walk:false},false)
 }else if(preset&&!map&&year>=1858){
  const [x,z,h,yaw,angle,d]=preset
  fly({x,z,h,yaw,angle,d,map:false,walk:false},false)
 }else fly({x,z,h:map?0:height*.45,d,yaw:map?0:.71,angle:map?1.57078:.5,map,walk:false},false)
}
function shortYear(site,y){
 const item=site.scenes?.find(s=>s.year===y)||site.events?.find(e=>e.year===y)||site.stories?.find(e=>e.y===y)
 return item?.title||site.people?.find(p=>p.year===y)?.title
}
function yearList(site,y,dates){
 return '<div class="options site-dates" role="group" aria-label="Сравнить годы">'+dates.map(n=>
  '<button data-year-at="'+n+'" aria-pressed="'+(n===y)+'" title="'+escape(shortYear(site,n)||label(n))+'" class="'+(n===y?'active':'')+'">'+label(n)+'</button>').join('')+'</div>'
}
function photoFigure(photo,record){
 return record?.[3]?'<figure><button data-lib="'+photo+'"><img alt="'+escape(record[0])+'" src="'+record[3]+'"></button><figcaption><button data-lib="'+photo+'">'+icon('BookOpen',14)+escape(record[0])+' · '+escape(record[4])+'</button></figcaption></figure>':''
}
function evidence(site,y){
 if(site.key===cinemaKey)return '<section class="site-evidence"><p>'+escape(cinemaHistory(y).text)+'</p></section>'
 // A lost church has a text for its own years and one line for the others.
 if(site.church){
  const {from,to,text,before,after}=site.church
  return '<section class="site-evidence"><p>'+escape(y<from?before:y<to?text:after)+'</p></section>'
 }
 const current=site.scenes?.find(s=>s.year===y),event=site.events?.find(s=>s.year===y)
 const story=site.stories?.find(s=>s.y===y),person=site.people?.find(s=>s.year===y)
 const item=current||event||story||person
 // The modern photograph is dated 2015. Keep that date on the image even
 // when it is offered as a reference for the present-day model.
 const recent=site.id==='nik-seven'&&(y===2015||y===2026)
 if(!item&&!recent)return ''
 const photo=recent?'nik-view0':current?.pic||(item===story?story.pic:null),record=lib[photo]
 if(recent)return '<section class="site-evidence">'+photoFigure(photo,record)+'</section>'
 const narrative=item===person&&!person.guide?'<div class="narrative">От первого лица · пересказ</div>':''
 const image=photoFigure(photo,record)
 return '<section class="site-evidence"><h3>'+escape(item.title)+'</h3>'+narrative+'<p>'+escape(item.text||item.summary)+'</p>'+image+'</section>'
}
function registerDetails(site,y){
 if(site.key===cinemaKey)return {html:'',sources:cinemaHistory(y).sources.map(([url,title])=>linkOut(url,title)),dates:[]}
 if(site.about)return {html:'<div class="site-register">'+escape(site.about.fact)+'</div>',sources:site.about.sources.map(url=>factSource({source:url})),dates:[]}
 if(site.key==null)return {html:'',sources:[],dates:[]}
 const i=site.key,record=houseFacts(i,D),built=record.year,end=record.demolished?.value
 const source=site.house?[linkOut(modernSource(site.house[2]),'Памятники Астрахани · '+site.house[1])]:[]
 const dates=[],notes=[]
 const card=site.card
 if(card?.fact)notes.push(escape(card.fact))
 for(const url of card?.sources||[])source.push(factSource({source:url}))
 if(card?.date){
  notes.push(escape(card.date))
  if(built.by==='monument'&&validYear(built.value))dates.push(built.value)
 }else if(site.house)notes.push(escape(site.house[5]))
 else if(built.source&&['known','before','construction'].includes(built.state)){
  source.push(factSource(built))
  if(built.state==='construction'){
   if(y>=built.value)notes.push('В этом году участок отмечен как стройка.')
  }else if(built.state==='before')notes.push('Построен до '+built.value)
  else{
   notes.push('Год постройки по реестру · '+built.value)
   if(validYear(built.value))dates.push(built.value)
  }
 }
 if(built.state==='place'&&built.source){
  notes.push('Спутниковые снимки показывают застройку на участке к '+built.value+(useEnglish?'.':' году.')+' '+'Когда построили нынешний дом, пока неизвестно.')
  source.push(linkOut(built.source,'World Settlement Footprint · © DLR'))
 }
 if(end&&validYear(end)){
  notes.push('Снесён в '+end)
  source.push(factSource(record.demolished));dates.push(end)
 }
 const bare=record.roofless?.value,fire=record.fire?.value
 if(bare&&y>=bare){
  notes.push(fire?'Горел в '+fire+' · с тех пор без крыши':'Остался без крыши к '+bare)
  source.push(factSource(record.roofless));dates.push(bare)
 }
 // Do not backdate the name or architect of a later building on this plot.
 if(!card?.misnamed&&!(end&&y>=end)&&y>=(built.value||2026)&&built.state!=='place'&&built.state!=='construction'){
  for(const row of factRows(i)){
   if(row.field==='name')continue
   notes.push(escape(row.text))
   source.push(factSource(row))
  }
 }
 return {html:notes.length?'<div class="site-register">'+notes.join('<br>')+'</div>':'',sources:[...source,...(card?.misnamed||!site.house&&!card?[]:factLinks(card?.key??i))],dates}
}
function recordList(site,sources){
 const records=(site.refs||[]).filter(k=>Object.hasOwn(lib,k))
 const urls=[...(site.church?.sources||[]),...(site.events||[]).flatMap(e=>[e.url,e.url2]),...(site.people||[]).flatMap(p=>[p.source,p.also])]
 const related=urls.filter(u=>u&&/^https?:/.test(u)).map(u=>linkOut(u,sourceLabels[u]||new URL(u).hostname.replace('www.','')))
 const links=[...new Set([...sources,...related])]
 if(!records.length&&!links.length)return ''
 return '<details class="site-sources"><summary>Источники · '+(records.length+links.length)+'</summary>'+records.map(sourceRow).join('')+
  (links.length?'<div class="origins">'+links.join('')+'</div>':'')+'</details>'
}
function siteTimeline(site,y){
 const rows=new Map()
 for(const s of site.scenes||[])rows.set(s.year,s.title)
 if(site.id==='nik-seven')rows.set(2015,lib['nik-view0'][0])
 for(const e of site.stories||[])rows.set(e.y,e.title)
 for(const e of site.events||[])rows.set(e.year,e.title)
 if(!rows.size)return ''
 return '<h3>Как менялось место</h3><div class="site-time">'+[...rows].sort(([a],[b])=>a-b).map(([n,title])=>
  '<button data-year-at="'+n+'" aria-pressed="'+(y===n)+'"><b>'+n+'</b><span>'+escape(title)+'</span>'+icon('ChevronRight',15)+'</button>').join('')+'</div>'
}
function historyWalk(site){
 if(!site.nik&&!site.walk)return ''
 return '<button class="branch history-link" data-site-walk="1">'+icon('Footprints',16)+(site.nik?' Никольская до Волги':' От кремля до Волги')+icon('ChevronRight',14)+'</button>'
}
function showSite(site,y,hold=false,auto=false){
 if(!site||!validYear(y))return
 const same=state==='house'&&selected?.site===site
 if(!same&&!originSite)rememberList()
 if(originSite)returnList=originSite.list
 const key=site.key,name=key===cinemaKey?cinemaHistory(y).name:site.name||'Участок на карте'
 const described=evidence(site,y),facts=registerDetails(site,y)
 const moments=(site.events||[]).map(momentRow).join('')
 const tales=(site.stories||[]).map(btn).join('')
 const guests=(site.people||[]).map(visitPerson).join('')
 const dates=[...new Set([...(site.years||[]),...facts.dates,y,2026])].filter(validYear).sort((a,b)=>a-b)
 const header='<div class="site-heading"><div class="label">'+icon('MapPin',14)+label(y)+' · История места</div>'+
  '<button data-recenter="1" title="К месту" aria-label="К месту">'+icon('LocateFixed',17)+'</button></div><h2>'+escape(name)+'</h2>'+
  (site.address?'<div class="minor">'+escape(site.address)+'</div>':'')
 const skip=site.about||!site.scenes?.length&&(site.house&&y>=site.house[3]||facts.html&&y===2026)
 const message=described||(skip?'':'<p class="site-gap">'+missingView(site,y)+'</p>')
 const comparison=site.id==='nik-seven'?'<button class="branch history-link" id="compareSeven">'+icon('Layers2',15)+' Сравнить два снимка</button>':''
 const extra=(moments||tales?'<h3>События и рассказы</h3>'+moments+tales:'')+(guests?'<h3>Люди и дом</h3>'+guests:'')
 const history=siteTimeline(site,y)
 const info='<div class="place-history">'+header+yearList(site,y,dates)+message+'<div id="siteRegister">'+facts.html+'</div>'+comparison+historyWalk(site)+history+extra+
  '<div id="siteSources">'+recordList(site,facts.sources)+'</div></div>'
 sheet('house',icon('ChevronLeft',15)+(returnList?.[0]==='search'?' Поиск':' Здания'),info,auto)
 const strip=$('.site-dates'),active=strip.querySelector('.active')
 strip.scrollLeft=active.offsetLeft-strip.offsetLeft-(strip.clientWidth-active.offsetWidth)/2
 const slot=$('#siteRegister'),sources=$('#siteSources')
 if(key!=null)loadFacts().then(()=>{
  if(!slot.isConnected)return
  const updated=registerDetails(site,y)
  slot.innerHTML=updated.html;sources.innerHTML=recordList(site,updated.sources)
 })
 if(comparison)$('#compareSeven').onclick=compareSeven
 pinFilter=false;keep=null;lens=null
 selected={id:siteRoute(site,y),site,x:site.x,z:site.z,title:name,tag:'История места',h:key==null?7:heightOf(key,D)}
 changeYear(y)
 if(!hold&&!same)placeView(site)
 persistView()
}
function backToList(){
 if(originSite){
  const {hash,list,scroll}=originSite
  syncHash(hash);route()
  returnList=list;body.scrollTop=scroll
  return
 }
 if(state==='photos'){location.assign(nansenPath(selected.number));return}
 if(state==='walk'){mode('map');return}
 if(state==='place')return lifeMenu()
 if(state==='ride')return fleetMenu()
 if(state==='story')return list()
 if(state!=='moment'&&state!=='house')return closePanel()
 let [page,q,scroll]=returnList||[state==='moment'?'chronicle':'buildings','',0]
 if(page==='search'){
  search();const input=$('#term');input.value=q;input.oninput();body.scrollTop=scroll;return
 }
 collection(page,q);body.scrollTop=scroll
}
function nansenTour(){
 const path=useEnglish?'/en/nansen/':'/nansen/?lang=ru'
 return '<a class="life-link nansen-tour" href="'+path+'#6d224">'+icon('Camera',19)+'<span>Астрахань глазами Нансена<small>Аудиоэкскурсия · 15 фотографий</small></span>'+icon('ArrowRight',17)+'</a>'
}
function filmLink(){
 return '<a class="life-link nansen-tour" href="'+(useEnglish?'/en/promo/':'/promo/?lang=ru')+'">'+icon('Film',19)+'<span>Астрахань за минуту<small>Фильм · 12 сцен</small></span>'+icon('ArrowRight',17)+'</a>'
}
function list(){
 syncHash('stories');selected=null;pinFilter=true
 sheet('list',icon('BookOpen')+' Город во времени',sections('list')+'<h2>Прогулка во времени</h2>'+nansenTour()+filmLink()+'<button class="life-link" data-walk-start>От кремля до Волги '+icon('Footprints',15)+'</button><button class="life-link" data-nik="0">Никольская · 11 остановок '+icon('Map',15)+'</button>'+(flat?'':'<button class="life-link" data-plate="0">Никольская на старых снимках '+icon('Camera',15)+'</button>')+'<button class="life-link" data-group="people">Люди Астрахани '+icon('ArrowRight',15)+'</button><div class="options">'+['Все','Свидетели','Фотографии','Город','События','Кино'].map(k=>'<button data-tag="'+k+'" class="'+(k===tab?'active':'')+'">'+k+'</button>').join('')+'</div><div style="margin-top:10px">'+filtered().map(btn).join('')+'</div><button class="cta" data-lib="">Весь архив '+icon('ArrowRight')+'</button>')
}
// Where to look so that the spot stands clear of the open panel.
function beside(s,{yaw,d,map}){
 const offset=mobile()?0:(panel.offsetWidth*.53/innerHeight)*d*.913
 const down=mobile()?d*(map?.16:.33):0
 return {x:(s.x??0)-Math.cos(yaw)*offset+Math.sin(yaw)*down,z:(s.z??0)+Math.sin(yaw)*offset+Math.cos(yaw)*down}
}
// Where the side matters: a front worth seeing, or the city beyond an empty field. Distance, side, tilt.
const aim={volga55:[52,3.4,.13],turn75:[60,.5,.66],school11:[104,2.5,0.3],school46:[112,0.85,0.24],school10:[128,1.12,0.26],school59:[62,0.55,0.24],pioneers:[34,-0.55,0.2],berth75:[92,-1.0,.2],anchors:[34,.35,.2],bank80:[150,-2.7,.13],post87:[22,-2.15,.2],prizyv:[78,-1.05,.28],victory:[22,1.35,.3],nature:[78,.9,.26],town83:[40,-.5,.42],yard62:[34,.5,.22],luch:[50,-1.95,.62],lotos:[72,.2],rybak:[104,1.2],parkgate:[60,1],soda:[19,.55,.24],tu124:[70,-2.6],chunki:[70,-.8,.42],skates:[92,-1.9,.42],slony:[560,-1.75,.2],nochleg:[330,-1.95,.24],plotiki:[330,-1.75,.24],maidan:[620,.12,.2],coins:[80,-.75,.4],falconry:[80,2.05,.52],leninsq:[118,-.5],tram58:[62,-2],laundry58:[52,1.5],train58:[430,-.8],arcade:[88,-2.6],alchiki:[150,-1.05,.47],arkadia:[86,1.15],modern:[80,-2.7],oktyabr:[88,-2.6],arkadia75:[86,2.05]}
function focusSpot(s){
 if(s.id==='white'){
  const v=fortressView()
  if(mobile()){v.z+=v.d*(v.map?.16:.33)}
  else{
   const width=innerWidth-panel.getBoundingClientRect().right-88
   v.d=Math.max(1070,(v.map&&!flat?2420:1830)*innerHeight/Math.max(310,width))
   v.x=400-(panel.getBoundingClientRect().right-70)*.5*v.d*(v.map&&!flat?.73:flat?1:.89)/innerHeight
  }
  fly(v,false);return
 }
 const map=view.map,sm=mobile(),near=!map&&aim[s.id],d=near?near[0]*(sm?1.35:1):map?limit(view.d,640,2460):s.x==null?2350:s.id==='wood'||s.id==='stone'?680:s.id==='smoke'?460:s.id==='enemyplan'?900:s.place==='Волга'?580:s.id==='rail'||s.id==='event-rail'?131:s.id?.startsWith('house-')?179:sm?340:311
 let yaw=map?0:near?near[1]:s.place==='Волга'?-2.13:s.id==='rail'||s.id==='event-rail'?-1.84:s.id==='house-3010032002'?.23:.76
 let angle=map?1.57077:near?near[2]??.3:s.h>35?.25:.47
 fly({...beside(s,{yaw,d,map}),yaw,angle,d,h:map?0:s.h*.56,map,walk:false},false)
}
function story(s){
 if(!s)return
 const filmed=!flat&&!still.has(s.id)
 if(tab!=='Все'&&tab!==s.tag)tab='Все'
 selected=s;pinFilter=false;syncHash(s.id)
 let route=filtered(),i=route.indexOf(s),same=stories.filter(t=>t.place===s.place)
 let jumps=same.length>1&&s.x!=null?'<h3>Здесь в другие годы</h3><div class="options">'+same.map(o=>'<button title="'+o.title+'" data-story="'+o.id+'" class="'+(o===s?'active':'')+'">'+o.y+'</button>').join('')+'</div>':''
 if(s.id.startsWith('tram'))jumps='<h3>Трамвай в разные годы</h3><div class="options">'+stories.filter(t=>t.id.startsWith('tram')).map(t=>'<button data-story="'+t.id+'" class="'+(t.id===s.id?'active':'')+'">'+t.y+'</button>').join('')+'</div><button class="cta" data-fleet="1">Поездки на трамвае</button>'+tramLink
 const ref=r=>{let [name,author,p]=lib[r];return '<button class="item ref" data-lib="'+r+'">'+icon('BookOpen',16)+'<span>'+escape(name)+'<small>'+escape(author)+(p?' · лист '+p:'')+'</small></span>'+icon('ChevronRight',16)+'</button>'}
 const f=s.pic&&lib[s.pic]?.[3]?'<figure><button data-lib="'+s.pic+'"><img alt="'+s.legend+'" src="'+lib[s.pic][3]+'"></button><figcaption>'+s.legend+'</figcaption></figure>':''
 if(s.id==='white')jumps='<button class="cta" data-walls="1744">'+icon('Castle',15)+' Как исчезали стены</button>'+jumps
 const guests=people.filter(r=>r.story===s.id)
 const meeting=guests.length?'<h3>Люди и события</h3>'+guests.map(visitPerson).join(''):''
 const next='<div class="next"><button data-story="'+route[(i+route.length-1)%route.length].id+'">'+icon('ArrowLeft',15)+' Назад</button><button data-story="'+route[(i+1)%route.length].id+'">'+(i===route.length-1?'С начала':'Дальше')+' '+icon('ArrowRight',15)+'</button></div>'
 sheet('story',icon('ChevronLeft',15)+(tab==='Все'?'Все истории':tab)+' · '+(i+1)+' из '+route.length,'<div class="label">'+s.y+' · '+s.tag+(filmed?' · Реконструкция':'')+'</div><h2>'+s.title+'</h2><div class="minor">'+icon('MapPin',14)+' '+s.where+'</div>'+(s.id==='nansen'?nansenTour()+'<button class="cta" data-region="224">'+icon('Map',16)+' Места съёмки</button>':'')+(gameOf(s.id)?'<button class="cta" data-game="'+gameOf(s.id)+'">'+icon('Play',14)+' '+games[gameOf(s.id)].button+'</button>':'')+(!filmed?'':'<button id="watchAgain" class="cta">'+icon('Play',14)+' Смотреть сцену</button>')+'<p>'+s.text+'</p>'+(!flat&&['nik','bank'].includes(s.id)?'<button class="cta" data-plate="'+(s.id==='nik'?0:2)+'">'+icon('Camera',16)+' Сопоставить с городом</button>':'')+linkedSites('stories',s)+meeting+'<button class="source" data-lib="'+s.refs[0]+'">'+icon('BookOpen',15)+' '+escape(lib[s.refs[0]][0])+'</button>'+next+jumps+f+'<h3>Откуда мы это знаем</h3>'+s.refs.map(ref).join('')+(s.pic&&!lib[s.pic]?.[3]&&!s.refs.includes(s.pic)?ref(s.pic):'')+'<button class="cta" id="compare">'+icon('Layers2',15)+' Сравнить с сегодняшним видом</button>')
 changeYear(s.y);focusSpot(s)
 if(filmed){
  $('#watchAgain').onclick=()=>toggleStage(true)
  toggleStage(true)
 }
 $('#compare').onclick=()=>{pick(2026);toast('Сегодня · '+s.where)}
}
$('#backList').onclick=backToList
$('#stories').onclick=()=>{if(state==='list')closePanel();else {tab='Все';list()}}
$('#close').onclick=()=>closePanel()
body.addEventListener('click',e=>{
 if(e.target.id==='geo-save'){
  e.preventDefault();let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'}));a.download='Astrakhan-OSM-ODbL.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);return
 }
 let item=e.target.closest('button')?.dataset;if(!item)return
 if(state==='house'&&selected?.site&&(item.story||item.moment||item.place)){
  originSite={hash:currentHash(),list:returnList,scroll:body.scrollTop}
 }
 if(item.recenter&&selected?.site)return placeView(selected.site)
 if(item.spot)return showSite(historyPlace(item.spot),year,item.keep==='1')
 if(item.yearAt&&selected?.site)return showSite(selected.site,+item.yearAt,true)
 if(item.siteWalk&&selected?.site){
  const spot=selected.site
  const y=years.includes(year)?year:closestScene(spot,year)?.year
  locked=true;updateLock()
  if(spot.nik)return openAddress(nikRoute.indexOf(spot.nik),y)
  return walkMenuAt(trail.indexOf(spot.walk),y)
 }
 if(item.game)return room.start(item.game)
 if(item.region)return photoMap(+item.region)
 if(item.walls)return wallPanel(+item.walls)
 if('plate' in item)return goPlate(plates[+item.plate])
 if('walkStart' in item)return startWalk()
 if('nik' in item)return openAddress(+item.nik,onNikolskaya(year)?year:1912)
 if(item.place)return openPlace(placeById(item.place))
 if(item.group){
  if(item.group==='people')directory={...defaults}
  return lifeMenu(item.group)
 }
 if(item.distance){
  if(!show)toggleStage(true)
  at=show.timeAt(+item.distance);then=0;playing=false;playerUI();draw();return
 }
 if(item.section){if(item.section==='list')list();else collection(item.section)}
 else if(item.ride)openRide(byCar(item.ride))
 else if(item.fleet)fleetMenu()
 else if(item.building)openHouse(item.building,item.date)
 else if(item.moment)moment(item.moment)
 else if(item.story)story(find(item.story))
 else if(item.tag){tab=item.tag;list()}
 else if('lib' in item)library(item.lib,item.query)
 else if(item.pos){
  const [x,z]=item.pos.split(',').map(Number)
  goToAddress(item.label,x,z)
 }
})
function library(id='',query=''){
 reading?.pause()
 stop();then=0;let div=$('#library');div.hidden=false;remember()
 let frame=div.querySelector('iframe')
 if(!frame){
  frame=document.createElement('iframe');frame.title='Исторический архив Астрахани'
  const url=new URL('archive.html',location.href)
  url.searchParams.set('lang',document.documentElement.lang)
  if(query)url.searchParams.set('q',query)
  url.hash=encodeURIComponent(id)
  frame.src=url.href;div.append(frame)
 }else frame.contentWindow.postMessage({openRecord:id,query},location.origin)
 frame.focus()
}
$('#archive').onclick=()=>library()
window.addEventListener('message',e=>{
 if(e.source!==$('#library iframe')?.contentWindow||e.origin!==location.origin)return
 if(typeof e.data?.placeRefs==='string'){
  const record=e.data.placeRefs,site=archivePlace(record)
  const spots=site?[{id:site.id,name:site.name}]:[]
  e.source.postMessage({record,spots},location.origin);return
 }
 if(typeof e.data?.goSpot==='string'){
  const site=historyPlace(e.data.goSpot)
  if(site){$('#library').hidden=true;showSite(site,year,site===selected?.site)}
  return
 }
 if(e.origin===location.origin && e.data?.language===(useEnglish?'ru':'en')){
  $('#language').dataset.archive='1'
  $('#language').click()
 }
 if(e.data==='close-archive'){$('#library').hidden=true;remember();(matching?$('#readPrint'):canvas).focus();draw()}
 if(e.data?.goStory){$('#library').hidden=true;story(find(e.data.goStory))}
})
import {normal,queryOf,addressList,findAddresses,makeIndex,findRows,formerStreets,findFormer} from './search'
const norm=normal
let addressRows,searchData,searchTask,cityIndex
const addresses=()=>addressRows??=addressList(D,useEnglish)
let formerRows
function buildIndex(data){
 const add=makeIndex(data?.names)
 return {
  spots:historyPlaces.map(p=>add(p,[p.name,p.address,...p.aliases],[p.house?.[1],p.house?.[5],p.card?.date,p.card?.fact,p.about?.fact,...p.scenes.flatMap(s=>[s.title,s.text])])),
  life:places.map(r=>add(r,[r.title,r.place,r.role||portraits[r.id]?.role,r.year],[r.text,r.monologue,r.date])),
  rides:fleet.map(r=>add(r,[r.name,vehicleName(r),routeName(r),r.label,r.year,'Трамвай '+r.number,'Трамвай '+r.route],['Трамвай',r.from,r.to,r.text,...timetable(lineFor(r)).stops.map(s=>s.name)])),
  stories:stories.map(s=>add(s,[s.title,s.where,s.place,s.y],[s.text,s.tag])),
  events:chronicle.map(r=>add(r,[r.title,r.place,r.year],[r.date,r.summary])),
  walks:[...walks,...Object.values(guides)].map(r=>add(r,[r.title],[r.caption,r.text])),
  archive:(data?.archive||[]).map(([id,ru,en])=>add([id,...(useEnglish?en:ru).slice(0,3)],[ru[0],en[0],id],[...ru.slice(1),...en.slice(1)]))
 }
}
function search(){
 if(state==='search'){closePanel();return}
 loadFacts()
 sheet('search',icon('Search')+' Найти в городе','<input type="search" aria-label="Поиск по городу и архиву" id="term" placeholder="Имя, адрес, событие или год"><div id="results"></div>')
 const q=$('#term'),results=$('#results')
 function render(){
  asking=q.value
  const raw=q.value.trim(),query=queryOf(raw)
  const more='<button class="cta" data-lib="" data-query="'+escape(raw)+'">Поиск в архиве '+icon('ArrowRight',16)+'</button>'
  if(!query.text){
   results.innerHTML='<h3>Популярные истории</h3>'+['razin','india','bees','film'].map(find).map(btn).join('')+more
   return
  }
  const index=cityIndex??=buildIndex(searchData)
  const isYear=/^\d{4}$/.test(query.text),groups=[]
  const item=(attribute,id,symbol,name,hint)=>'<button class="item" data-'+attribute+'="'+escape(id)+'">'+icon(symbol,16)+'<span>'+escape(name)+(hint?'<small>'+escape(hint)+'</small>':'')+'</span>'+icon('ChevronRight',16)+'</button>'
  const group=(title,rows,view,order=0)=>{
   if(rows.length)groups.push({title,rows,view,score:rows[0].score+order})
  }
  const spots=findRows(index.spots,query,true)
  group('Места и дома',spots,p=>item('spot',p.id,'Landmark',p.name,p.address||p.house?.[5]||(p.nik?'Никольская до Волги':p.walk?'От кремля до Волги':'')),isYear?2:0)
  group('Трамваи',findRows(index.rides,query,true),r=>item('ride',r.id,'TramFront',vehicleName(r),dateOf(r)+' · '+r.label))
  group('Жизнь города',findRows(index.life,query),placeButton)
  group('Истории',findRows(index.stories,query),btn)
  group('Хроника',findRows(index.events,query),momentRow)
  group('Исторические прогулки',findRows(index.walks,query),r=>item('place',r.ids[0],'Footprints',r.title,r.caption||placeById(r.ids[0])?.title))
  group('Архив',findRows(index.archive,query),([id,title,date,kind])=>item('lib',id,'BookOpen',title,kind+' · '+date),1)
  if(query.text.length>1&&!isYear){
   const old=findFormer(formerRows??=formerStreets(D,useEnglish),query)
   if(old.length)groups.push({title:'Прежние названия улиц',rows:old,score:1.5,view:({street,name,door:[title,x,z],years})=>'<button class="item" data-label="'+escape(title)+'" data-pos="'+x+','+z+'">'+icon('MapPin')+'<span>'+escape(street)+'<small>'+escape(name)+', '+years+'</small></span></button>'})
   const skip=new Set(spots.map(({item:p})=>p.x+','+p.z))
   const hits=findAddresses(addresses(),query,skip)
   if(hits.length)groups.push({title:'На современной карте',rows:hits,score:query.number?2.5:5,view:([name,x,z])=>'<button class="item" data-label="'+escape(name)+'" data-pos="'+x+','+z+'">'+icon('MapPin')+'<span>'+escape(name)+'</span></button>'})
  }
  results.replaceChildren()
  for(const {title,rows,view} of groups.sort((a,b)=>a.score-b.score)){
   const section=document.createElement('section')
   const draw=count=>{
    section.innerHTML='<h3>'+title+(rows.length>4?' · '+rows.length:'')+'</h3>'+rows.slice(0,count).map(r=>view(r.item||r)).join('')
    if(rows.length>count){
     const next=document.createElement('div')
     next.className='options';next.innerHTML='<button>Другие совпадения '+icon('ChevronRight',14)+'</button>'
     next.firstChild.onclick=()=>draw(count+20)
     section.append(next)
    }
   }
   draw(4);results.append(section)
  }
  const note=!searchData?(searchTask?'Открываем архив…':'Каталог пока недоступен. Поиск по городу работает.'):groups.length?'':'Совпадений нет. Можно проверить старое название в книгах.'
  results.insertAdjacentHTML('beforeend',(note?'<p>'+note+'</p>':'')+more)
 }
 if(!searchData){
  searchTask??=unpack([(useEnglish?'../':'')+'data/search.bin']).then(data=>{searchData=data;cityIndex=null}).catch(()=>{searchTask=null})
  searchTask.then(()=>{if(q.isConnected&&q.value)render()})
 }
 q.oninput=render;render();q.focus();refill(q)
}
$('#search').onclick=search
// The address already names the open story, place or year. Pin the language in
// the shared copy, so that the recipient sees the page the sender was reading.
async function share(){
 const url=new URL(location.origin+(useEnglish?'/en/':'/?lang=ru'))
 url.searchParams.set('from','share')
 url.hash=currentHash()
 report('did','d:share')
 const heading=!panel.hidden&&body.querySelector('h2')?.textContent.trim()
 if(navigator.share){
  try{await navigator.share({title:(heading?heading+' · ':'')+document.title,url:url.href});return}
  catch(e){if(e.name==='AbortError')return}
 }
 try{await navigator.clipboard.writeText(url.href);toast('Ссылка скопирована')}
 catch{toast('Скопируйте ссылку из адресной строки')}
}
for(const b of all('[data-share]'))b.onclick=share
$('#help').onclick=$('#accuracy').onclick=()=>{
 if(state==='help'){closePanel();return}
 sheet('help',icon('CircleHelp')+' О проекте','<h2>Как смотреть город</h2><h3>Один ракурс, разные годы</h3><p>Выберите год на шкале. Одной кнопкой можно вернуться в сегодняшний день и сравнить. Треугольник листает годы сам.</p><h3>Истории</h3><p>Нажмите на метку в городе или выберите историю из списка. Сцену можно остановить и повернуть. Под рассказом лежат старые снимки и записи очевидцев.</p><button class="cta" data-lib="Фотографии">Старые фотографии '+icon('ArrowRight',16)+'</button><h3>Люди Астрахани</h3><p>Ищите по фамилии, профессии или улице. Кнопка «На улице» покажет человека прямо в городе.</p><button class="cta" data-group="people">К рассказам '+icon('ArrowRight',16)+'</button><h3>Годы домов</h3><p>Дома появляются в том году, когда их построили. Годы взяты из открытого набора how-old-is-this.house, у старых домов они бывают неточными. Если год неизвестен, мы смотрим по спутниковым снимкам, было ли место уже застроено. О снесённых домах набор не знает.</p><h3>Навигация</h3><p>'+(flat?'Открыта плоская схема, так как WebGL 2 недоступен. ':'')+'Мышью двигаете город, с Shift или правой кнопкой поворачиваете, колёсиком приближаете. На телефоне один палец двигает, два поворачивают и приближают. Рычаг справа ведёт, ползунок под ним поворачивает: чем дальше от середины, тем быстрее. На клавиатуре это стрелки или WASD, поворот Q и E. «Назад» возвращает туда, где вы были. Заблудились: кнопка с прицелом вернёт к кремлю.</p><button class="cta" data-lib="Карты">Планы города '+icon('ArrowRight',16)+'</button><h3>Посещения</h3><p>Посещения мы считаем без cookie: откуда пришли, из какого города и с какого устройства, что открывали. IP-адреса не храним.</p><p class="minor">Данные © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">участники OpenStreetMap</a>, ODbL. Выгрузка <a href="https://download.geofabrik.de/russia/south-fed-district/" target="_blank" rel="noopener">Geofabrik</a>. <a href="#" id="geo-save">Скачать производную базу</a>. Сведения о памятниках © <a href="https://ru.wikivoyage.org/wiki/Культурное_наследие_России/Астраханская_область" target="_blank" rel="noopener">участники Викигида</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Годы постройки и часть памятников: <a href="'+hoith+'" target="_blank" rel="noopener">how-old-is-this.house</a>, ODbL, изменено. Застройка 1985–2010 годов: <a href="'+wsf+'" target="_blank" rel="noopener">World Settlement Footprint Evolution</a>, © DLR, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, изменено. Графика Three.js, Earcut и Lucide. Шрифты Lora и Manrope.</p>')
}
// A second tap zooms. Cancel a delayed selection if another panel has opened.
let tap=null,tapTimer,lastTap=-1000
function tapHouse(key,church){
 const turn=++asked
 lastTap=performance.now()
 tapTimer=setTimeout(async()=>{
  if(!factsReady&&extraKeys.has(key))await loadFacts()
  if(turn!==asked)return
  const site=church?historyPlace(church):placeForKey(key)||book().parcel(key)
  if(site!==selected?.site)showSite(site,year)
 },280)
}
// Above the city one finger or the main button moves it, as on any map, and two fingers,
// Shift or the other button turn it. Around a person, a house, a stop of the walk or the walls
// one finger still turns.
const overCity=()=>!view.map&&!view.walk&&!['place','house','walk','walls','photos'].includes(state)
let taught=false
canvas.onpointerdown=e=>{
 clearTimeout(tapTimer)
 tap=performance.now()-lastTap>=280&&!pt.size&&e.isPrimary&&e.button===0&&!e.shiftKey&&(!state||state==='house')&&!show?
  {x:e.clientX,y:e.clientY,id:e.pointerId,time:e.timeStamp}:null
 if(mobile()&&!panel.hidden&&state!=='story'&&state!=='ride'&&state!=='place'&&state!=='walk'&&state!=='walls'&&state!=='photos'&&state!=='house')closePanel()
 stop();motion=null;canvas.setPointerCapture(e.pointerId)
 pt.set(e.pointerId,[e.clientX,e.clientY]);panning=e.shiftKey||e.button!==0
}
canvas.onpointermove=e=>{
 const prev=pt.get(e.pointerId);if(!prev)return
 if(tap&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>5)tap=null
 const dx=e.clientX-prev[0],dy=e.clientY-prev[1];pt.set(e.pointerId,[e.clientX,e.clientY])
 if(pt.size>1){
  let [x,z]=[...pt].find(([k])=>k!==e.pointerId)[1]
  let d1=Math.hypot(x-prev[0],z-prev[1]),d2=Math.hypot(x-e.clientX,z-e.clientY)
  if(d1>5&&d2>5&&(show||!view.walk))zoom(d1/d2)
  if(!show&&overCity()&&d1>5&&d2>5){
   const a=Math.atan2(e.clientY-z,e.clientX-x)-Math.atan2(prev[1]-z,prev[0]-x)
   view.yaw+=Math.atan2(Math.sin(a),Math.cos(a))
  }
 }
 if(show){
  if(pt.size===1){orbit.yaw=selected?.car?orbit.yaw-dx*.006:limit(orbit.yaw-dx*.004,-.82,.82);orbit.height=limit(orbit.height+dy*.002,-.09,.61)}
  draw();return
 }
 stir()
 if(overCity()?!panning&&pt.size===1:panning||view.map||pt.size>1){
  if(!taught&&overCity()){taught=true;toast(touch?'Одним пальцем двигаете город, двумя поворачиваете и приближаете.':'Мышью двигаете город, с Shift или правой кнопкой поворачиваете.',5200)}
  const k=(view.walk?26:view.d)*.9/innerHeight/pt.size,v=dy/Math.max(.4,Math.sin(view.angle))
  view.x-=(dx*Math.cos(view.yaw)+v*Math.sin(view.yaw))*k
  view.z-=(-dx*Math.sin(view.yaw)+v*Math.cos(view.yaw))*k
 }else{
  view.yaw+=dx*(view.walk?.005:-.005)/pt.size
  view.angle=limit(view.angle+dy*(view.walk?-.004:.004)/pt.size,view.walk?-1.15:lens||state==='house'||state==='walk'?-.2:.048,1.42)
 }
 draw()
}
canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>{
 const clicked=tap&&tap.id===e.pointerId&&e.type==='pointerup'&&e.timeStamp-tap.time<450&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<=5
 tap=null
 if(pt.delete(e.pointerId)&&scene.sharp?.able)draw()
 if(clicked){
  const hit=scene.pickLot?.(e.clientX,e.clientY)
  if(hit)tapHouse(hit.key,hit.site)
 }
}
canvas.oncontextmenu=e=>e.preventDefault()
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(limit(e.deltaY*.00125,-.48,.48)))},{passive:false})
canvas.ondblclick=()=>zoom(.67)
// The lever moves the camera, the slider below it turns it: the further from the
// middle, the faster. Let go, and both spring back.
const lever={x:0,y:0,turn:0}
const pull=n=>Math.sign(n)*n*n
function letGo(){
 lever.x=lever.y=lever.turn=0
 for(const el of all('#steps [data-lever]')){el.classList.remove('held');el.firstElementChild.style.transform=''}
}
for(const el of all('#steps [data-lever]')){
 const knob=el.firstElementChild,turning=el.dataset.lever==='turn'
 let held=null
 const lead=e=>{
  const r=el.getBoundingClientRect(),reach=(r.width-knob.offsetWidth)/2-3
  let x=e.clientX-r.x-r.width/2,y=turning?0:e.clientY-r.y-r.height/2
  const far=Math.hypot(x,y),k=far>reach?reach/far:1
  x*=k;y*=k
  knob.style.transform='translate('+x+'px,'+y+'px)'
  if(turning)lever.turn=pull(x/reach)
  else{const n=Math.min(1,far/reach);lever.x=x/reach*n;lever.y=y/reach*n}
  draw()
 }
 el.onpointerdown=e=>{if(held!==null)return;stop();motion=null;held=e.pointerId;el.setPointerCapture(held);el.classList.add('held');lead(e)}
 el.onpointermove=e=>{if(e.pointerId===held&&el.classList.contains('held'))lead(e)}
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
  if(e.pointerId!==held)return
  held=null;el.classList.remove('held');knob.style.transform=''
  if(turning)lever.turn=0;else lever.x=lever.y=0
  draw()
 }
 el.oncontextmenu=e=>e.preventDefault()
}
window.addEventListener('keydown',e=>{
 if($('dialog[open]'))return
 if(e.key==='Escape'){
  if(!$('#menu').hidden){menu(false);$('#more').focus()}
  else if(!$('#library').hidden){$('#library').hidden=true;remember();if(matching)$('#readPrint').focus();draw()}
  else if(matching)dismissPlate()
  else if(!$('#printLayer').hidden)$('#printLayer').hidden=true
  else if(show)toggleStage(false)
  else closePanel()
  return
 }
 if(matching){
  if(e.key==='Tab'&&$('#library').hidden){
   const els=all('#printLayer button,#printLayer input').filter(el=>el.getClientRects().length),dir=e.shiftKey?-1:1
   els[(els.indexOf(document.activeElement)+dir+els.length)%els.length].focus()
   e.preventDefault()
  }
  return
 }
 if(['INPUT','SELECT'].includes(e.target.tagName)||!$('#library').hidden)return
 if(e.code==='Slash'){e.preventDefault();search();return}
 if(show){
  if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('#replay').click()}
  return
 }
 if(['KeyW','KeyS','KeyA','KeyD','KeyQ','KeyE','ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(e.code)){
  e.preventDefault();motion=null;keys.add(e.code);draw()
 }
})
window.addEventListener('keyup',e=>keys.delete(e.code))
window.onblur=()=>{letGo();keys.clear();if(pt.size&&scene.sharp?.able)draw();pt.clear()}
window.addEventListener('resize',()=>{
 scene.resize()
 if(isPinned()&&state==='house'){
  const r=$('#scroller'),b=$('#scale button.active')||all('#scale button.past').at(-1)
  if(b)r.scrollLeft=b.offsetLeft+$('#scale').offsetLeft-r.offsetLeft-r.clientWidth/2
 }
 draw()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)scene.release?.();scene.sharp?.skip();draw()})
$('#live').hidden=flat
$('#live').onclick=()=>{if(selected?.point==='raf'&&age>=riversideRoute(D).duration)age=0;running=!running;refreshLive();draw()}
function refreshLive(){
 let btn=$('#lifePlay')
 if(btn)btn.innerHTML=running?icon('Pause',13)+' Пауза':icon('Play',13)+' Оживить'
 let b=$('#live');b.innerHTML=icon(running?'Pause':'Play',17);b.title=running?'Остановить движение на улицах':'Оживить улицы';b.setAttribute('aria-label',b.title)}
refreshLive()
// On a phone the line about the scale is shown on the first visit only, until a year is picked.
try{if(!localStorage.getItem('astrakhan.scale')){localStorage.setItem('astrakhan.scale','1');document.body.classList.add('first')}}catch{}
modeUI();changeYear(2026)

async function route(){
 const saved=readViewHash(address)
 const {id}=saved
 clearTimeout(viewTimer)
 viewWritten=null
 if(id.startsWith('house-')&&!historyPlace(id.split('-').slice(0,2).join('-'))){
  const turn=++asked
  await loadFacts()
  if(turn!==asked)return
 }
 openRoute(id)
 if(!isPinned()||matching||!saved.view)return
 if(state==='walk'){
  walkAngle=saved.walkAngle;locked=saved.locked;updateLock()
  lens=plates.find(p=>p.key===saved.lens)||null
  all('#walkViews button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===walkAngle&&!saved.view.map)))
 }
 const v=saved.view
 fly(flat&&!v.map?{...v,h:0,yaw:0,angle:1.57078,map:true,walk:false,d:Math.max(94,v.d*1.35)}:v,false)
 persistView()
}
function openRoute(id){
 const site=/^(spot|address|parcel)-(\d{4})-(.+)$/.exec(id)
 if(site){
  const found=site[1]==='spot'?historyPlace(site[3]):book().read(site[1]+'-'+site[3])
  if(found&&validYear(+site[2]))return showSite(found,+site[2])
  return pick(2026,false,false,true)
 }
 const photo=id.match(/^photo-6d(2[23]\d)$/)
 if(photo&&locatePhoto(+photo[1]))return photoMap(+photo[1])
 const street=id.match(/^nik-(\d{4})-([a-z]+)$/)
 const walls=id.match(/^walls-(\d{4})$/)
 const walk=id.match(/^walk-(\d{4})-([a-z]+)$/)
 if(plates.some(p=>id==='plate-'+p.key))goPlate(plates.find(p=>id==='plate-'+p.key))
 else if(walls&&wallDate(+walls[1]))wallPanel(+walls[1])
 else if(street&&years.includes(+street[1])&&nikRoute.some(s=>s.id===street[2]))openAddress(nikRoute.findIndex(s=>s.id===street[2]),+street[1])
 else if(id==='walk')walkMenuAt(0,1896)
 else if(walk&&years.includes(+walk[1])&&trail.some(s=>s.id===walk[2]))walkMenuAt(trail.findIndex(s=>s.id===walk[2]),+walk[1])
 else if(find(id))story(find(id))
 else if(id==='life'){directory={...defaults};lifeMenu('people')}
 else if(id.startsWith('life-')&&placeById(id.slice(5)))openPlace(placeById(id.slice(5)))
 else if(id.startsWith('life-')&&groups.some(g=>g.id===id.slice(5)))lifeMenu(id.slice(5))
 else if(id==='fleet')fleetMenu()
 else if(id.startsWith('ride-')&&byCar(id.slice(5)))openRide(byCar(id.slice(5)))
 else if(id==='stories')list()
 else if(id==='trams')library('Трамвай')
 else if(['chronicle','buildings'].includes(id))collection(id)
 else if(id.startsWith('event-'))moment(id.slice(6))
 else if(id.startsWith('house-'))openHouse(...id.slice(6).split('-'))
 else if(onScale(+id)){
  pick(+id,false,false,true);if(overviewYear(+id))fly(fortressView(),false)
 }else if(state||year!==2026)pick(2026,false,false,true)
}
route()
settle('load')
// changeYear() has already queued tick(), so this runs right after the first frame is drawn.
requestAnimationFrame(()=>openCity.stage('ready'))
const initialURL=new URL(location.href)
if(initialURL.searchParams.get('archive')==='1'){
 initialURL.searchParams.delete('archive')
 history.replaceState(history.state,'',initialURL)
 library()
}
// A typed address or a link comes without a state of ours. Back and Forward come with one.
window.addEventListener('hashchange',()=>{if(!history.state?.stack){address=location.hash.slice(1);route()}})
window.addEventListener('popstate',travel)
