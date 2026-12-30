import {PI,person,wheel,hash,car} from './figures'

// The 1979 satellite image confirms the street sequence. Only the outbound
// leg is described in the oral account. No route number, turning loop or
// scheduled stops are inferred. Distance is measured on the road centreline.
const cache=new WeakMap()
export function riversideRoute(D){
 if(cache.has(D))return cache.get(D)
 const parts=[]
 let length=0
 for(const i of [1727,1008,1740]){
  const a=D.r[i][2]
  for(let n=2;n<a.length;n+=2){
   const [x,z,X,Z]=a.slice(n-2,n+2),size=Math.hypot(X-x,Z-z)
   parts.push({x,z,dx:(X-x)/size,dz:(Z-z)/size,at:length,size,i})
   length+=size
  }
 }
 function at(d,side=2.2){
  const pos=v=>{
   const p=parts.findLast(p=>p.at<=v)||parts[0],f=v-p.at
   return [p.x+f*p.dx,p.z+f*p.dz]
  }
  const [x,z]=pos(d),[a,b]=pos(d-6),[u,v]=pos(d+6)
  const angle=Math.atan2(b-v,u-a)
  if(side===2.2&&d<325)side+=1.141*Math.min(1,(325-d)/12)
  return {x:x+Math.sin(angle)*side,z:z+Math.cos(angle)*side,a:angle}
 }
 const duration=(length-36)/7
 const current=t=>at(18+Math.max(0,Math.min(t,duration))*7)
 const route={at,current,duration,length,parts}
 cache.set(D,route);return route
}
export const rafView={id:'raf',year:1985,date:'1980-е',title:'На «рафике» к стадиону',place:'Савушкина · Комсомольская набережная',
 x:1349,z:-2178,h:1.28,yaw:3.789,d:7.55,angle:.214,
 text:'По этой набережной в восьмидесятые бегали маленькие «рафики», так запомнил один астраханец. А на вокзале их сфотографировали ещё в 1977 году.',
 source:'https://fotobus.msk.ru/photo/1826450',also:'https://pastvu.com/p/2389639',
 map:'https://www.etomesto.ru/map-astrahan_sputnik-1979/?y=46.374&x=48.045'}
const dark=0x1e292e,glass=0x294350,ivory=0xf6edd8,metal=0xa9aea9,tyre=0x222020
export function raf(k,d){
 k.shade(0,0,4.98,2.1,.025)
 k.part('r',-.01,.745,0,4.96,.955,2.022,ivory)
 k.part('r',-.21,1.52,0,4.48,1.045,1.948,ivory)
 k.part('r',-.246,2.035,0,4.406,.133,1.97,ivory)
 k.part('r',2.296,1.207,0,.387,.36,1.947,ivory)
 k.part('r',2.139,1.644,0,.218,.976,1.944,ivory,.556)
 k.part('r',2.249,1.686,0,.063,.804,1.79,dark,.556)
 k.box(2.273,1.701,0,.026,.732,1.701,glass,.556)
 k.part('r',2.478,.745,0,.056,.418,1.804,dark)
 for(let i=0;i<17;i++)k.box(2.515,.741,.066*(i-8),.025,.294,.022,0x444846)
 for(let s of [-1,1]){
  const z=s*.986
  k.box(-.127,1.219,z,4.618,.042,.059,metal)
  k.box(-.061,.494,z,4.601,.037,.063,dark)
  for(const [x,w] of [[-1.865,.934],[-.762,1.092],[.354,.991],[1.468,.99]]){
   k.part('r',x,1.622,z,w,.662,.042,dark)
   k.box(x,1.624,z+s*.023,w-.064,.596,.023,glass)
   k.box(x-.133,1.624,z+s*.042,.03,.601,.015,metal)
   k.egg(x+.099,1.605,z+s*.045,.177,.23,.019,0x9d7155)
   k.egg(x+.088,1.701,z+s*.052,.191,.113,.025,dark)
   k.egg(x+.061,1.381,z+s*.04,.35,.148,.019,0x415761)
  }
  for(const p of s>0?[-.194,.927,2.074]:[.927,2.074])k.box(p,.846,s*1.017,.014,.721,.018,metal)
  k.box(1.088,1.082,s*1.035,.172,.037,.051,metal)
  for(const x of [-1.47,1.15]){
   k.egg(x,.354,s*1.005,.786,.789,.059,tyre)
   wheel(k,x,.342,s*.972,.342,d/.342)
   k.part('c',x,.342,s*1.116,.332,.031,.332,metal,0,0,PI/2)
  }
  k.rod([1.98,1.246,z],[2.13,1.505,s*1.18],.029,metal)
  k.part('r',2.13,1.543,s*1.182,.087,.211,.152,dark)
  k.part('c',2.53,.742,.727*s,.297,.069,.297,metal,PI/2)
  k.part('c',2.578,.742,.727*s,.231,.041,.231,0xffefb8,PI/2)
  k.box(-2.486,.765,s*.842,.053,.141,.229,0xb23b28)
  k.box(s*2.502,.438,0,.137,.126,2.067,metal)
  k.box(s*2.501,.461,0,.165,.066,2.11,dark)
  k.rod([2.47,1.403,.392*s],[2.448,1.47,.392*s-.46],.025,dark)
  for(let i=0;i<5;i++)k.box(2.506,1.162+(i%2?.024:-.024),s*(.196+.051*i),.013,.051,.052,dark)
 }
 k.box(-2.473,1.61,0,.038,.659,1.72,dark)
 k.box(-2.498,1.612,0,.017,.577,1.65,glass)
 k.part('c',2.51,1.162,0,.152,.04,.203,wireBlue,PI/2)
 k.box(2.541,1.167,0,.013,.087,.022,ivory);k.box(2.541,1.211,0,.013,.019,.101,ivory)
}
const wireBlue=0x385562
// Entrance and terraces of the stadium. PastVu 213405, 276766 and 15 Sept 1979.
// The bowl was closed in 1980. Before that only the sides had concrete stands (1974),
// how the ends looked is not known, here they are turf. The masts are from 1968.
// The earth bank of 1955 is in landmarks20.js. The bowl kept its shape until the
// works of 2013: https://volgar-fc.ru/stadium.
function stadium(k,tree,y){
 const closed=y>=1980
 k.push(1514,0,-3452,-.12)
 const cream=0xf5dfb2,body=0xb3a282
 k.box(0,.134,0,closed?116:96,.06,closed?174:112,0xb36a43)
 if(!closed)for(const z of [-56,56])k.part('c',0,.134,z,97,.06,97,0xb36a43)
 k.box(0,.19,0,72,.025,105,0x78914d)
 for(const s of [-1,1]){
  for(let i=0;i<11;i++)k.box(s*(48+i*1.86),.4+i*.52,0,2.1,1.13,112,i%2?body:0xa79172)
  for(let j=0;j<20;j++){
   const a=(j+.5)*PI/20
   k.push(57*Math.cos(a),0,s*(56+48*Math.sin(a)),-s*a)
   for(let i=0;i<(closed?6:3);i++)k.box(3.21*i-8,.46+i*.92,0,3.8,1.31,10.65,closed?i%2?body:0xaf9e88:0x81955a)
   k.pop()
  }
  for(const z of [-71,71]){
   k.rod([s*63,3,z],[s*63,22,z],.421,dark)
   k.box(s*63,23,z,6.45,3.69,.325,metal)
   for(let i=0;i<6;i++)for(let j=0;j<3;j++)k.box(s*63+i-2.5,22+j,z+.22,.78,.72,.21,cream)
  }
 }
 k.pop()
 k.push(1498,0,-3338,-.091)
 for(let s of [-1,1]){
  for(let j=0;j<7;j++){
   const u=s*(6+j*5.7)
   k.box(u,2.16,0,.934,4.32,.932,cream)
   k.box(u,4.37,0,1.25,.25,1.31,ivory)
   if(j===6)continue
   k.box(u+s*2.85,4.11,0,5.78,.44,.92,cream)
   for(let i=0;i<22;i++)k.box(u+s*(.73+i*.2),1.46,0,.061,2.92,.082,wireBlue)
  }
 }
 k.pop()
 for(let n=0;n<16;n++)tree(1411+n*11,-3330+Math.sin(n)*1.3,10+hash(n)*5)
}
export function avenue(k,D,y,tree){
 if(y<1975)return
 if(y<2013)stadium(k,tree,y)
 const {at,length,parts}=riversideRoute(D)
 for(let p of parts){
  if(p.i!==1727)continue
  k.push(p.x,0,p.z,Math.atan2(-p.dz,p.dx))
  k.box(p.size/2,.016,0,p.size,.098,2.9,0xcac1a3)
  k.box(p.size/2,.084,0,p.size,.042,2.62,0x86994b)
  k.pop()
 }
 const n=Math.floor(length/12)
 for(let i=2;i<n-4;i++){
  const d=i*12
  for(let s of [-1,1]){
   const p=at(d,s*(10.52+hash(i)))
   if(i%4){
    tree(p.x,p.z,7.88+hash(37*i+s)*5.05)
    continue
   }
   k.push(p.x,0,p.z,p.a)
   k.part('t',0,3.8,0,.237,7.6,.243,0x8e877d)
   k.rod([0,7.34,0],[0,8.35,-s*2.06],.067,dark)
   k.part('r',0,8.287,-s*2.222,.33,.23,.939,metal)
   k.pop()
  }
 }
 // The board, bicycles and apartment blocks appear in the 1987–88 pair.
 if(y>1991)return
 k.push(1002,0,-2548,1.09)
 for(let s of [-1,1])k.box(s*1.68,1.19,0,.137,2.38,.13,wireBlue)
 k.box(0,1.867,0,3.81,1.588,.149,wireBlue)
 for(let i=0;i<6;i++)k.box(-1.465+i*.579,1.79,-.092,.513,1.054,.031,i%3?ivory:0xd19c7d)
 for(let j=0;j<3;j++){
  k.push(1.76*j-1.77,0,-.644,.1*j)
  for(let s of [-1,1]){
   k.part('ring',s*.543,.352,0,.694,.694,.56,tyre)
   k.rod([s*.543,.351,0],[0,.338,0],.033,wireBlue)
   k.rod([s*.543,.351,0],[s*.27,.923,0],.044,wireBlue)
   k.rod([0,.338,0],[s*.27,.923,0],.038,wireBlue)
  }
  k.box(-.27,.937,0,.214,.062,.141,tyre);k.box(.27,.967,0,.062,.045,.597,dark)
  k.pop()
 }
 k.pop()
}
export function isQuayStreet(a,D){
 return a===D.r[1727][2]||a===D.r[1008][2]||a===D.r[1740][2]
}
export function rafTraffic(k,D,y,t,cp,visible){
 if(y!==1985&&y!==1987)return
 const route=riversideRoute(D),p=route.current(t),stands=route.stands??=[]
 if(visible(p.x,p.z)&&Math.hypot(cp.x-p.x,cp.z-p.z)<350){
  k.push(p.x,.002,p.z,p.a);raf(k,t*7);k.pop()
 }
 for(let d=0;d<route.length;d+=32){
  const a=stands[d/32]??=route.at(d,6.42)
  if(visible(a.x,a.z)&&Math.hypot(cp.x-a.x,cp.z-a.z)<103&&Math.hypot(cp.x-a.x,cp.z-a.z)>3.65){
   k.push(a.x,.019,a.z,a.a-PI/2);person(k,Math.round(d)+17,y,t,null,'',true);k.pop()
  }
  if(!(d%96)){
   let b=route.at((route.length*2+d-8*t%route.length)%route.length,-2.83)
   if(visible(b.x,b.z)&&Math.hypot(cp.x-b.x,cp.z-b.z)<176){
    k.push(b.x,.002,b.z,b.a+PI);car(k,d+1,y,8*t);k.pop()
   }
  }
 }
}
