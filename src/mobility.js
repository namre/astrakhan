import {rafView} from './raf'
import {PI,mod,wheel,car,hash} from './figures'
import {stencil} from './rolling'

// One lane in each of the two separate carriageways. Coordinates are sampled
// from city road 20, 2020 and 1999. Do not extrapolate these into entire routes.
const lanes=[
 [[1397,-2407],[1368,-2185],[1337,-1908],[1283,-1402]],
 [[1326,-1609],[1332,-1635],[1361,-1906],[1389,-2132],[1418,-2400]],
 [[1318,-1316],[1462,-1303],[1656,-1273],[1753,-1252]]
].map(points=>{
 let length=0,parts=[]
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[X,Z]=points[i],len=Math.hypot(X-x,Z-z),a=Math.atan2(z-Z,X-x)
  parts.push({x,z,at:length,len,a});length+=len
 }
 function along(d,side=2.2){
  let p=parts.findLast(p=>p.at<=d)||parts[0],{x,z,a}=p,u=d-p.at
  return {x:x+u*Math.cos(a)+side*Math.sin(a),z:z-u*Math.sin(a)+side*Math.cos(a),a}
 }
 return {along,length,parts}
})
const paths={
 ziu5:[0,531,6.1],ziu9:[0,666,6.7],liaz:[2,126,5.6],gaz:[2,94,6.2],blue:[2,30,6.35]
}
function vehicleAt(id,t){
 const [lane,start,speed]=paths[id],track=lanes[lane]
 return track.along(12+mod(start-12+speed*t,track.length-24))
}
export function vehicleOffset(id,t){
 if(!Object.hasOwn(paths,id))return
 const p=vehicleAt(id,t),q=vehicleAt(id,0)
 return {x:p.x-q.x,z:p.z-q.z}
}
const trolley='https://ru.wikipedia.org/wiki/Астраханский_троллейбус'
export const trafficViews=[
 {id:'ziu5',year:1967,title:'Первый троллейбус',place:'Савушкина',text:'5 ноября от Центрального стадиона до кинотеатра «Родина» пошли ЗиУ-5. Линия длиной 7,3 километра проходила по Савушкина, Анри Барбюса, Победы, Свердлова и Желябова. Машины ночевали в трамвайном парке.',source:trolley},
 {id:'ziu9',year:1985,title:'Три двери ЗиУ-9',place:'Савушкина',text:'В 1978 году в Астрахань пришли первые ЗиУ-9. Узнать их можно по трём дверям и угловатому кузову. Обе штанги скользят по проводам. Старые двухдверные машины ещё ходят по городу, последний ЗиУ-5 спишут в 1988 году.',source:trolley},
 rafView,
 {id:'liaz',year:2009,title:'ЛиАЗ и «ГАЗель»',place:'Анри Барбюса',text:'В июле 2009 года на одной фотографии оказались бело-синий ЛиАЗ-5256.40 и белая «ГАЗель». Большой автобус шёл по маршруту № 20, рядом с ним ехала маршрутка № 70с.',source:'https://fotobus.msk.ru/photo/181085',also:'https://fotobus.msk.ru/photo/992746'},
 {id:'gaz',year:2022,title:'Маршрутка № 35с',place:'Анри Барбюса',text:'Этот белый микроавтобус с номером АК 281 30 дважды попал в объектив. В июне 2021 года его сняли на Савушкина. Следующей весной та же «ГАЗель Next» шла по улице Анри Барбюса.',source:'https://fotobus.msk.ru/photo/3012793',also:'https://fotobus.msk.ru/photo/2683383'},
 {id:'blue',year:2023,title:'Синий автобус М1',place:'Анри Барбюса',text:'3 июля на Анри Барбюса сфотографировали синий Volgabus-5270.G4 № 10701. Высокий кожух на крыше скрывает газовые баллоны. Над улицей уже нет пары проводов, по которым скользили троллейбусные штанги. Последние троллейбусы вышли на линию 30 октября 2017 года.',source:'https://fotobus.msk.ru/photo/3093396',also:'https://astrakhan-electro.narod.ru/'}
].map(r=>{
 if(r.id==='raf')return r
 let p=vehicleAt(r.id,0)
 return {...r,x:p.x,z:p.z,yaw:p.a+.974,d:r.id==='gaz'?8.55:12.9,angle:.226,h:r.id==='gaz'?1.46:1.88}
})
const wire=0x32353a,insulator=0x583f34,cream=0xffecc9,glass=0x24414c,coal=0x202c31
const hasWires=year=>year>=1967&&year<=2017
const hasBus=year=>year>=2009&&year<=2013||year>=2021
export const transportLane=(y,x,z)=>(hasWires(y)&&z<-1385&&z>-2580&&Math.abs(x-(1295-(z+1400)*.112))<26)||(hasBus(y)&&x>1300&&x<1760&&Math.abs(z-(-1316+(x-1318)*.145))<15)
export function roadside(k,year,D,tree){
 if(hasWires(year)){
  for(const [j,lane] of lanes.slice(0,2).entries()){
   for(const seg of lane.parts){
    let n=Math.ceil(seg.len/33)
    const at=(d,s)=>lane.along(seg.at+seg.len*d/n,s)
    for(let i=0;i<n;i++){
     const {x,z,a}=at(i,8.52)
     k.push(x,0,z,a)
     k.part('t',0,4.12,0,.343,8.24,.343,0x94897c)
     k.part('c',0,.52,0,.365,1.04,.365,0x615756)
     k.rod([0,5.97,0],[0,5.97,-7.2],.067,wire)
     k.rod([0,7.88,0],[0,5.97,-6.84],.033,wire)
     k.rod([0,6.84,0],[0,8.31,-2.61],.068,wire)
     k.part('r',0,8.27,-2.97,.34,.19,1.01,0xcac1ab)
     for(const s of [-.3,.3]){
      k.part('c',0,5.877,-6.32+s,.119,.197,.119,insulator)
      const p=at(i,2.2+s),q=at(i+1,2.2+s)
      k.pop()
      k.rod([p.x,5.77,p.z],[q.x,5.77,q.z],.037,wire)
      k.push(x,0,z,a)
     }
     k.pop()
     if(i%2===0)tree(x+Math.sin(a)*3.2,z+Math.cos(a)*3.2,5.6+hash(i+j)*3.5)
    }
   }
  }
 }
 if(year>=1991)for(let i=0;i<15;i++)tree(1387+i*10,-1299+1.23*i+hash(i)*1.46,6.31+2.32*hash(i+3))
}
export function bus(k,id,travel,detail=true){
 const liaz=id==='liaz',van=id==='gaz'||id==='minibus',old=id==='ziu5',trolley=old||id==='ziu9',modern=!trolley
 const length=van?5.67:old?11.8:11.42,e=length*.5,w=van?.982:1.25,H=van?2.662:3.09
 const paint=van?0xf9f7ec:old?0x2a8793:trolley?0xb93727:0x1671ce
 const lower=liaz?0xf9f8eb:modern?paint:cream,frame=modern&&!liaz?coal:cream
 const base=van?.362:.48,mid=van?1.31:1.516,top=H-.329
 k.shade(0,0,length+.76,w*2.35,.034)
 k.part('r',0,1.07,0,length,1.423,w*2,lower)
 k.part(old?'r':'b',0,(H+mid)*.5,0,length-.023,H-mid,2*w-.043,frame)
 k.part('r',0,H-.104,0,length-.033,.313,w*2,modern?paint:cream)
 k.box(0,.64,0,length+.008,.241,2*w+.018,paint)
 if(!van)k.box(0,1.273,0,length+.035,.297,2*w+.017,paint)
 if(old)k.egg(0,H-.019,0,length-.1,.417,w*2,cream)
 if(liaz){
  for(let y of [1.32,1.43])k.box(0,y,0,length+.041,.055,2*w+.018,paint)
  k.box(0,1.18,0,length+.044,.193,2*w+.02,lower)
  k.box(0,H-.104,0,length,.301,2*w,lower)
 }
 if(id==='blue')k.part('r',-.87,H+.247,0,6.48,.449,1.965,paint)
 if(van){
  k.part('r',e+.42,1.02,0,1.01,.739,1.99,paint)
  k.part('r',e+.888,.853,0,.321,.603,1.917,coal)
  k.box(e+.937,1.19,0,.07,.29,1.133,wire)
 }
 const wh=van?.352:.501
 const count=van?5:old?10:9,spacing=(length-.23)/count
 for(let side of [-1,1]){
  const y=(top+mid)*.5,z=side*w
  for(let i=0;i<count;i++){
   let x=(i+.5-count/2)*spacing
   let door=side===1&&(van?i===3:i===0||i===count-1||!old&&i===4)
   if(door){
    k.box(x,y-.41,z,spacing-.076,top-.42,.045,coal)
    for(const a of [-1,1]){
     k.box(x+a*spacing*.23,y-.341,z+.022,spacing*.389,top-.724,.033,glass)
     k.box(x+a*spacing*.23,mid-.08,z+.049,spacing*.405,.08,.046,frame)
     if(trolley)k.box(x+a*spacing*.23,1.03,z+.062,spacing*.409,.897,.039,lower)
    }
   }else{
    k.part('r',x,y,z,spacing-.072,top-mid,.048,old?wire:glass)
    k.box(x,y,side*(w+.025),spacing-.148,top-mid-.068,.019,glass)
    if(detail){
     k.box(x,y+.28,side*(w+.038),spacing-.152,.035,.021,frame)
     if(i%3!==1){
      k.egg(x+.078,y-.16,side*(w+.045),.218,.27,.043,0xba8a6c)
      k.egg(x+.054,y-.053,side*(w+.058),.243,.125,.043,0x3e322f)
      k.egg(x+.06,y-.382,side*(w+.047),.391,.227,.044,0x45646f)
     }
    }
   }
  }
  for(const axle of [van?e-.084:e-2.67,van?-e+1.32:-e+2.73]){
   k.egg(axle,wh,z,wh*2.28,wh*2.28,.074,coal)
   wheel(k,axle,wh,side*(w-.036),wh,travel/wh)
  }
  const face=side*e
  k.box(face,y,0,.053,top-mid+.092,2*w-.208,glass)
  k.box(face*1.001,y,0,.078,top-mid+.092,.056,frame)
  if(detail){
   for(let j of [-1,1]){
    k.part('c',face+side*.055,1.082,j*w*.727,.235,.093,.235,side>0?0xffefb5:0xb11e13,0,0,PI/2)
    k.rod([face+side*.051,mid,j*.51],[face+side*.051,y+.06,j*.255],.029,coal)
   }
   k.box(e-.21,top,side*(w+.132),.083,.061,.46,wire)
   k.part('r',e-.21,top-.169,side*(w+.322),.099,.345,.19,wire)
   k.box(face+side*.049,base+.138,0,.135,.174,w*1.99,modern?coal:0x8e8982)
  }
 }
 if(id==='ziu9'||van||liaz){
  k.box(e+.059,mid+.192,-.69,.041,.309,.495,0xffedb5)
  stencil(k,liaz?'20':id==='minibus'?'70':van?'35':'1',e+.087,mid+.195,-.69,PI/2,.235,coal)
 }
 if(!trolley)return
 for(let s of [-1,1]){
  k.box(.31,H+.182,s*.331,1.34,.217,.254,wire)
  k.rod([.52,H+.22,s*.33],[-5.21,5.736,s*.3],.069,wire)
  k.box(-5.21,5.734,s*.3,.29,.069,.083,coal)
  k.rod([-4.94,5.606,s*.31],[-e-.076,1.373,s*.54],.017,wire)
  k.part('c',-e-.079,1.39,s*.54,.345,.14,.345,wire,PI/2)
 }
}
export function traffic(k,y,t,cp,visible){
 const emit=(p,id,d,i=0)=>{
  const dist=Math.hypot(cp.x-p.x,cp.z-p.z)
  if(dist>422||!visible(p.x,p.z))return
  k.push(p.x,.006,p.z,p.a)
  if(id)bus(k,id,d,dist<69)
  else car(k,i,y,d)
  k.pop()
 }
 if(hasWires(y)){
  const id=y<1984?'ziu5':'ziu9'
  emit(vehicleAt(id,t),id,t*paths[id][2])
  emit(lanes[1].along(mod(t*6.67+127,760)+10),id,t*6.67)
 }
 if(hasBus(y)){
  const id=y>=2023?'blue':y>=2021?'gaz':'liaz'
  if(id==='liaz')emit(lanes[2].along(mod(122+t*5.6,lanes[2].length),-2.36),'minibus',t*5.6)
  emit(vehicleAt(id,t),id,t*paths[id][2])
 }
 for(let [j,l] of lanes.entries()){
  if(j===2?!hasBus(y):!hasWires(y))continue
  if(j===2&&y<=2013)continue
  for(let i=0;i<l.length/46;i++)emit(l.along(mod(i*46+t*8.15,l.length),-2.4),'',t*8.15,i+74)
 }
}
