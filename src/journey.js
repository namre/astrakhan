import {kinds} from './rolling'
import {isWater} from './fortifications'

export const distance=m=>m<995?Math.round(m)+' м':(m/1000).toFixed(1).replace('.',',')+' км'
export const routeName=r=>r.route==='А'?'Кольцо А':r.route?'Маршрут № '+r.route:r.id==='ural'?'К депо':r.double?'Поезд с прицепом':'Узкая колея'
export const dateOf=r=>['xm','ktm2','605','ural'].includes(r.id)?'Около '+r.year:r.year
// Render one small street plan per trip. Only the marker moves during playback.
function guide(D,line){
 const {path,year}=line.row
 const X=[],Z=[]
 for(let i=0;i<path.length;i+=2){X.push(path[i]);Z.push(path[i+1])}
 const west=Math.min(...X),north=Math.min(...Z),w=Math.max(...X)-west,h=Math.max(...Z)-north
 const scale=Math.min(294/w,106/h),tx=160-(west+w/2)*scale,tz=65-(north+h/2)*scale
 const canvas=document.querySelector('#trackPlan'),dot=document.querySelector('#currentCar'),g=canvas.getContext('2d')
 g.setTransform(2,0,0,2,0,0);g.fillStyle='#eee6d4';g.fillRect(0,0,320,130)
 g.translate(tx,tz);g.scale(scale,scale)
 function pathTo(a){g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1])}
 for(let [canal,polys] of D.w)if(isWater(year,canal,polys)){g.beginPath();polys.forEach(pathTo);g.fillStyle='#a1c6c5';g.fill('evenodd')}
 g.strokeStyle='#fffcf0';g.lineWidth=.97/scale;g.beginPath()
 for(let [size,,a] of D.r)if(size>=5)pathTo(a)
 g.stroke();g.lineJoin=g.lineCap='round'
 g.beginPath();pathTo(path);g.lineWidth=5/scale;g.stroke()
 g.lineWidth=2.7/scale;g.strokeStyle='#235657';g.stroke()
 if(!line.loop)for(const d of [0,line.length]){
  const p=line.along(d)
  g.beginPath();g.arc(p.x,p.z,3/scale,0,2*Math.PI);g.fillStyle='#fff9eb';g.fill();g.lineWidth=1.6/scale;g.stroke()
 }
 return p=>{dot.style.left=(tx+p.x*scale)/3.2+'%';dot.style.top=(tz+p.z*scale)/1.3+'%'}
}
const hints=[
 [364,-578,'Коммерческий мост'],[-617,593,'Таможенный мост'],[1698,721,'Ивановский мост'],[1903,257,'Красный мост'],
 [2020,-352,'У трамвайного парка'],[1797,-1149,'Вокзальная площадь'],[2135,-1023,'У вокзала'],[200,130,'У кремля']
]
export function journey(scene,line,D,flat){
 const {row,margin,loop,length}=line
 const [size,,,,gap]=kinds[row.id]
 const start=loop?row.start:margin,span=loop?length:length-margin-size/2-.65
 const nominal=row.year<=1903?3.5:row.id==='ural'?2.9:5.25
 const duration=Math.round(100*span/nominal)/100,speed=span/duration
 const mark=guide(D,line)
 const result={
  duration,initial:loop?0:(row.start-margin)/speed,rate:1,mode:0,dispose(){},
  render(t,rect,orbit){
   const f=Math.min(span,t*speed),d=line.wrap(start+f)
   const {motor:m,trailer:b}=line.pose(d)
   const center=line.along(d-(gap||0)/2,row.double?1.564:0)
   let x=b?(m.x+b.x)/2:m.x,z=b?(m.z+b.z)/2:m.z,h=2.21
   const dir=b?Math.atan2(b.z-m.z,m.x-b.x):m.a
   const aspect=rect.w/Math.max(1,rect.h)
   let yaw=dir+(row.id==='xm'?Math.PI-.74:row.id==='ktm1'?-.59:.74),angle=.207,dist=Math.max(9.9+(gap?6:0),((size+(gap||0))*1.12+4.3)/aspect+size*.22)
   if(result.mode===1){
    const from=line.along(d+size/2+.24,row.double?1.564:0)
    const a=from.a-Math.PI/2
    yaw=a;x=from.x-9*Math.sin(a);z=from.z-9*Math.cos(a);angle=.018;dist=9;h=2.35
   }else if(result.mode===2){angle=1.18;yaw=.09;dist=Math.max(62,68/aspect);h=.14}
   if(flat){dist=410*innerHeight/rect.h;x=center.x;z=center.z}
   scene.render({x,z,h,angle:Math.min(1.558,angle+orbit.height),yaw:yaw+orbit.yaw,d:dist*orbit.zoom,rect,ride:{d,time:t,cut:result.mode===0?dir:null}},t*1000,false)
   result.position=center
   const nearby=hints.find(([x,z])=>Math.hypot(center.x-x,center.z-z)<108)
   result.caption=nearby?.[2]||row.label
   if(t>=result.duration-.001)result.caption=loop?'Кольцо пройдено':row.to
   result.counter=distance(f*length/span)+' / '+distance(length)
   mark(center)
  }
 }
 return result
}
