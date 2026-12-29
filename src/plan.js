import {network} from './railway'
import {yards,channelPath,canalAt,roadsAt,buildingsAt,surfaceColours} from './layers'
import {belt,fortified,banks,lanes,oldLots,isWater} from './fortifications'
export function flatScene(c,D){
 let g=c.getContext('2d'),v,ratio=1,current,profile,lines=[],night=false
 function resize(){c.width=innerWidth;c.height=innerHeight}
 resize()
 function pos(x,z){const r=v.rect;return [(r?r.x+r.w/2:innerWidth/2)+(x-v.x)*ratio,(r?r.y+r.h/2:innerHeight/2)+(z-v.z)*ratio]}
 function path(a,close=true){
  for(let i=0;i<a.length;i+=2){if(i)g.lineTo(a[i],a[i+1]);else g.moveTo(a[i],a[i+1])}
  if(close)g.closePath()
 }
 function paint(a,fill,key){g.fillStyle=fill;g.beginPath();path(a);for(const ring of yards(key))path(ring);g.fill('evenodd')}
 function render(o){
  v=o;ratio=c.height/v.d;g.setTransform(1,0,0,1,0,0);g.fillStyle=night?'#354657':'#e5d7b4';g.fillRect(0,0,c.width,c.height)
  g.translate(o.rect?o.rect.x+o.rect.w/2:c.width/2,o.rect?o.rect.y+o.rect.h/2:c.height/2);g.scale(ratio,ratio);g.translate(-v.x,-v.z)
  if(current>=1975)for(const a of D.g)paint(a,night?'#204342':'#aaba88')
  for(const [w,a] of D.w)if(isWater(current,w,a)){g.fillStyle=night?'#143144':'#5e999f';g.beginPath();a.forEach(k=>path(k));g.fill('evenodd')}
  if(current<1817)for(let water of banks.slice(0,current<1744?3:1))paint(water,night?'#143144':'#5e999f')
  if(['cut','blocked','works'].includes(canalAt(current))){
   g.beginPath();path(current===1744?channelPath.slice(0,8):channelPath,false);g.strokeStyle='#62949c';g.lineWidth=current===1744?7:16;g.stroke()
  }
  const streets=roadsAt(current,D)
  paint([-335,209,-258,95,4,-63,222,-136,182,195,-70,208],night?'#437663':'#c6b588')
  g.lineWidth=7;g.strokeStyle=current===1558?'#68422d':'#fffbe8';g.stroke()
  if(fortified(current)){
   g.beginPath();path(belt.flatMap(([x,z])=>[x,z]),false);g.lineWidth=7;g.strokeStyle='#81472b';g.stroke()
   for(let [x,z,gate] of belt){let a=gate?11:7;g.fillStyle=gate?'#af3a1c':'#81472b';g.fillRect(x-a,z-a,a*2,a*2)}
  }
  for(const [w,b,a,surf] of streets){g.beginPath();path(a,false);g.lineWidth=w;g.strokeStyle=night?'#5c6872':'#'+surfaceColours[surf].toString(16).padStart(6,'0');g.stroke()}
  for(const {key,a,kind} of buildingsAt(current,D,streets))if(Math.abs(v.x-a[0])<c.width/ratio+100&&Math.abs(v.z-a[1])<v.d+100)paint(a,night?'#ae9283':kind==='heritage'?'#99512f':kind==='front'?'#c79f74':'#b8825c',key)
  for(const {row:{path:a}} of lines){g.beginPath();path(a,false);g.lineWidth=2.7;g.strokeStyle='#9a3219';g.stroke()}
  if(current>=1838&&current<=1917)paint([321,-47,335,-47,335,9,321,9],'#a04b2d')
  const wall=night?'#868f8c':'#efe3c1'
  if(current>=1670&&current<1817){
   paint([276,-49,330,-49,330,-41,284,-41,284,1,330,1,330,8,276,8],'#985a3a')
  }
  if(current>=1838&&current<=1925)paint([252,-86,318,-86,318,-78,262,-78,262,9,322,9,322,18,252,18],current===1925?'#b49d81':'#aa805a')
  if(current>=1875&&current<1943)paint([354,-81,439,-81,439,33,354,33],'#91a36c')
  if(current>=1884)paint([407,-28,415,-28,415,-20,407,-20],'#634f35')
  if(current>=1975)paint([300,-37,308,-37,308,-29,300,-29],'#765442')
  if(current<1765||current>=1813){
   const w=current<1710?4:11,h=current>=1910?17:11
   paint([200-w,36-h,200+w,36-h,200+w,36+h,200-w,36+h],'#286a61')
   for(const z of current>=1910?[23,36,49]:[36])paint([200-w,z-1.6,200+w,z-1.6,200+w,z+1.6,200-w,z+1.6],wall)
  }
  paint([216,-142,229,-142,228,-130,215,-130],current>=1817&&current<1974?wall:'#386059')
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
 return {resize,render,pos,setYear(y,row){if(y!==current||row!==profile)lines=network(y,row);current=y;profile=row},invalidate(){},light:x=>night=x}
}
