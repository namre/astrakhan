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
  if(current>=1838&&current<=1912)paint([321,-47,335,-47,335,9,321,9],'#a04b2d')
  paint([130,50,175,50,175,86,130,86],'#2a756b')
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
