import {cinemaBlock} from './cinemaSite'
import {network} from './railway'
import {pickPlan} from './pickLot'
import {yards,channelPath,canalAt,roadsAt,buildingsAt,surfaceColours} from './layers'
import {fencesAt} from './whitetown'
import {palisadeAt} from './oldTown'
import {wholeGarden} from './parade'
import {squareAt} from './oblupinskaya'
import {core,watersAt,defensesAt,nikAngle,stores} from './fortifications'
export function flatScene(c,D){
 let g=c.getContext('2d'),v,ratio=1,current,profile,lines=[],night=false,lots=[]
 function resize(){c.width=innerWidth;c.height=innerHeight}
 resize()
 function pos(x,z){const r=v.rect;return [(r?r.x+r.w/2:innerWidth/2)+(x-v.x)*ratio,(r?r.y+r.h/2:innerHeight/2)+(z-v.z)*ratio]}
 function visible(a){return Math.abs(v.x-a[0])<c.width/ratio+100&&Math.abs(v.z-a[1])<v.d+100}
 function pickLot(clientX,clientY){
  if(!v)return null
  const [cx,cy]=pos(v.x,v.z)
  return pickPlan(lots,v.x+(clientX-cx)/ratio,v.z+(clientY-cy)/ratio,yards,visible)
 }
 function path(a,close=true){
  for(let i=0;i<a.length;i+=2){if(i)g.lineTo(a[i],a[i+1]);else g.moveTo(a[i],a[i+1])}
  if(close)g.closePath()
 }
 function paint(a,fill,key){g.fillStyle=fill;g.beginPath();path(a);for(const ring of yards(key))path(ring);g.fill('evenodd')}
 function render(o){
  v=o;ratio=c.height/v.d;g.setTransform(1,0,0,1,0,0);g.fillStyle=night?'#354657':'#e5d7b4';g.fillRect(0,0,c.width,c.height)
  g.translate(o.rect?o.rect.x+o.rect.w/2:c.width/2,o.rect?o.rect.y+o.rect.h/2:c.height/2);g.scale(ratio,ratio);g.translate(-v.x,-v.z)
  if(current>=1975)for(const a of D.g)paint(a,night?'#204342':'#aaba88')
  for(const {rings:a} of watersAt(current,D)){g.fillStyle=night?'#143144':'#5e999f';g.beginPath();a.forEach(k=>path(k));g.fill('evenodd')}
  if(['cut','blocked','works'].includes(canalAt(current))){
   g.beginPath();path(current===1744?channelPath.slice(0,8):channelPath,false);g.strokeStyle='#62949c';g.lineWidth=current===1744?7:16;g.stroke()
  }
  const streets=roadsAt(current,D)
  const fort=defensesAt(current),stone=night?'#c7c1af':'#fffbe8'
  paint(core.slice(0,-1).flat(),night?'#437663':'#c6b588')
  if(fort.yardHere)for(const [x,z,w,h] of stores){
   g.save();g.translate(x,z);g.rotate(-.05);g.fillStyle='#885c3c';g.fillRect(-w/2,-h/2,w,h);g.restore()
  }
  for(const points of fort.outer){
   g.beginPath();path(points.flat(),false);g.lineWidth=17;g.strokeStyle='#8c6b4d';g.stroke()
   g.lineWidth=6;g.strokeStyle='#c19f67';g.stroke()
  }
  for(const [w,b,a,surf] of streets){g.beginPath();path(a,false);g.lineWidth=w;g.strokeStyle=night?'#5c6872':'#'+surfaceColours[surf].toString(16).padStart(6,'0');g.stroke()}
  lots=cinemaBlock(buildingsAt(current,D,streets),current)
  for(const {type,a,b} of [...fencesAt(current,lots),...palisadeAt(current)]){
   g.beginPath();path([...a,...b],false);g.lineWidth=type==='wall'?2.6:1.1;g.strokeStyle=type==='wall'?'#8f4a30':'#94704c';g.stroke()
  }
  for(const {key,a,kind} of lots)if(visible(a))paint(a,night?'#ae9283':kind==='heritage'?'#99512f':kind==='church'?'#2a756b':kind==='front'?'#c79f74':kind==='site'?'#cdb48a':'#b8825c',key)
  for(const {row:{path:a}} of lines){g.beginPath();path(a,false);g.lineWidth=2.7;g.strokeStyle='#9a3219';g.stroke()}
  if(current>=1838&&current<=1917)paint([321,-47,335,-47,335,9,321,9],'#a04b2d')
  const wall=night?'#868f8c':'#efe3c1'
  if(current>=1670&&current<1817){
   paint([276,-49,330,-49,330,-41,284,-41,284,1,330,1,330,8,276,8],'#985a3a')
  }
  if(current>=1838&&current<=1925)paint([252,-86,318,-86,318,-78,262,-78,262,9,322,9,322,18,252,18],current===1925?'#b49d81':'#aa805a')
  if(current>=1875&&current<1926)paint([354,-81,439,-81,439,33,354,33],'#91a36c')
  const green=[wholeGarden(current),squareAt(current)?.lawn].filter(Boolean)
  for(const a of green)paint(a,night?'#437663':'#91a36c')
  if(current>=1884)paint([407,-28,415,-28,415,-20,407,-20],'#634f35')
  if(current>=1975)paint([300,-37,308,-37,308,-29,300,-29],'#765442')
  for(const {a:[x,z,gate],from,to,type} of fort.enclosure){
   g.beginPath();g.moveTo(...from);g.lineTo(...to)
   g.lineWidth=type==='pale'?2.4:type==='ruin'?4.7:7
   g.strokeStyle=type==='ruin'?'#9b795a':type==='pale'?'#805031':'#81472b';g.stroke()
   if((type==='white'||type==='yard')&&gate!==2){
    let a=gate?8:6;g.fillStyle=gate?'#af3a1c':'#81472b';g.fillRect(x-a,z-a,a*2,a*2)
   }
  }
  for(const {a,b} of fort.curtain){
   g.beginPath();path([...a,...b],false);g.lineWidth=7;g.strokeStyle=fort.wood?'#68422d':stone;g.stroke()
  }
  for(const {i,type,size,p:[x,z]} of fort.towers){
   g.save();g.translate(x,z)
   const light=i===3&&current>=1737&&current<1974||i===5&&current>=1791
   g.fillStyle=fort.wood?'#68422d':light?wall:'#386059'
   if(i===1&&!fort.wood){
    g.beginPath();g.arc(0,0,size/2,0,2*Math.PI);g.fill()
    if(type==='watch'||type==='standard'){g.fillStyle=wall;g.beginPath();g.arc(0,0,4.7,0,2*Math.PI);g.fill()}
   }else if(i===2&&!fort.wood){
    g.rotate(nikAngle);g.fillRect(-size/2,-6,size,12)
    g.fillStyle=wall
    for(const a of current>=1738&&current<1800?[-7.1,0,7.1]:[0])g.fillRect(a-1.6,-6,3.2,12)
   }else if(i===4){
    const w=current<1710?4:11,h=current>=1910?17:11
    g.fillRect(-w,-h,2*w,2*h);g.fillStyle=wall
    for(const a of current>=1910?[-13,0,13]:[0])g.fillRect(-w,a-1.6,2*w,3.2)
   }else g.fillRect(-size/2,-size/2,size,size)
   g.restore()
  }
  paint([144,52,174,52,174,82,144,82],'#2a756b')
  if(current>=1858&&current<=1925||[1975,1985].includes(current)){
   g.save();g.translate(-150,-432);g.rotate(-.698);g.fillStyle='#885c3c'
   if(current<=1925)g.fillRect(current===1858?-4.5:-9.5,-10,current===1858?9:19,14)
   else {g.fillRect(72.5,-13,3,17);g.fillRect(60,-18,28,10);g.fillRect(-81,-13,15,5);g.fillRect(-75,-11,2,14)}
   g.restore()
  }
  if(o.ride){
   const p=lines[0].along(o.ride.d)
   g.translate(p.x,p.z);g.rotate(-p.a)
   g.beginPath();g.arc(0,0,9/ratio,0,Math.PI*2);g.fillStyle='#cc5020';g.fill()
   g.lineWidth=2/ratio;g.strokeStyle='#fffbea';g.stroke()
   g.beginPath();g.moveTo(-2/ratio,-4/ratio);g.lineTo(3/ratio,0);g.lineTo(-2/ratio,4/ratio);g.stroke()
  }
 }
 return {resize,render,pos,pickLot,setYear(y,row){if(y!==current)lots=[];if(y!==current||row!==profile)lines=network(y,row);current=y;profile=row},invalidate(){},light:x=>night=x}
}
