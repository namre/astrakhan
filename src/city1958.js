// The city of 1958-1960. No plan of the whole town is known for these years, so the
// plan of 1942 stays underneath and the dated houses of the register stand over it.
// roads:  today's axes that run beside houses dated by 1958 and are not on the plan of
//         1942. That the street was there follows from the houses, its width is a guess.
// Lenin Square: the monument, the steps, the beds and the lamps after photographs of
// 1958-1959, https://pastvu.com/p/2467914 and https://pastvu.com/p/210695. Sizes by eye.
// Boats below the Red Bridge: https://pastvu.com/p/2494275. Where each one lay is a guess.
import S from './city1958.json'
const {PI,cos,sin,hypot,atan2,ceil,floor}=Math
export const postwar=year=>year>=1958&&year<1961
export const STREET58=-40000
let made
export function roads58(year,D){
 if(!postwar(year))return []
 if(made?.D!==D){
  const rows=[]
  for(let i=0;i<S.roads.length;i+=4){
   const [j,a,b,w]=S.roads.slice(i,i+4)
   rows.push([w,0,D.r[j][2].slice(2*a,2*b+2),'unclassified','',STREET58-i])
  }
  made={D,rows}
 }
 return made.rows
}
// Lenin Square, 6 and 10: still going up on https://pastvu.com/p/2569392. The register
// dates them 1960 and 1959. Index in D.b, the walls reached, the last year of the works.
export const shells=[{key:23,h:10.5,until:1960},{key:22,h:7,until:1959}]
export const shellsAt=year=>postwar(year)?shells.filter(s=>year<s.until):[]
export const shellLots=(year,D)=>shellsAt(year).map(s=>({key:s.key,a:D.b[s.key][2],h:s.h,kind:'dated',style:'brick'}))
const brick=0xa9624a,stone=0x8d8a86,granite=0x7a4f45,bronze=0x4d4a40,asphalt=0x8f8b84,grass=0x6f8d49,sand=0xc2b08c
const steel=0xb0893a,cast=0x39413d,glow=0xfff0c8,plank=0x9a7a54
// The square in front of the kremlin wall. The stadium stood here until the mid-1950s.
export const square=[-274,226,149,214,144,287,-262,310]
export const monument=[-64,250]
function shell(k,a,h){
 const n=a.length/2,storey=3.5
 for(let i=0;i<n;i++){
  const x=a[2*i],z=a[2*i+1],X=a[(2*i+2)%a.length],Z=a[(2*i+3)%a.length],L=hypot(X-x,Z-z)
  if(L<1)continue
  k.push(x,0,z,-atan2(Z-z,X-x))
  const bays=Math.max(1,floor(L/3.4)),step=L/bays
  for(let y=0;y<h;y+=storey){
   k.box(L/2,y+.5,0,L,1,.6,brick);k.box(L/2,y+3.1,0,L,.8,.6,brick)
   for(let j=0;j<=bays;j++)k.box(Math.min(L-.6,Math.max(.6,j*step)),y+1.85,0,1.2,1.7,.6,brick)
  }
  // The last course is not finished.
  for(let j=0;j<bays;j++)if((j*7+i)%3)k.box((j+.5)*step,h+.45,0,step*.7,.9,.6,brick)
  k.pop()
 }
}
function crane(k,x,z,yaw){
 k.push(x,0,z,yaw)
 for(const s of [-1.9,1.9]){k.box(0,.12,s,26,.16,.14,cast);k.box(0,.7,s,4.6,.7,.5,steel)}
 k.box(0,1.3,0,4.4,.6,4.4,steel);k.box(-1.2,2.3,0,1.6,1.4,3.4,stone)
 const top=24
 for(const u of [-.7,.7])for(const v of [-.7,.7])k.rod([u,1.6,v],[u,top,v],.16,steel,'b')
 for(let y=1.6,i=0;y<top-1;y+=2.2,i++)for(const v of [-.7,.7]){
  k.rod([i%2?-.7:.7,y,v],[i%2?.7:-.7,y+2.2,v],.1,steel,'b')
  k.rod([v,y,i%2?-.7:.7],[v,y+2.2,i%2?.7:-.7],.1,steel,'b')
 }
 k.box(.9,top-1.4,0,1.7,2,1.6,0x5e7c78)
 k.rod([0,top,0],[19,top+4,0],.42,steel,'b');k.rod([0,top+4.5,0],[19,top+4,0],.09,cast);k.rod([0,top,0],[0,top+4.5,0],.3,steel,'b')
 k.rod([0,top+4.5,0],[-1.9,1.9,0],.07,cast)
 k.rod([19,top+4,0],[19,13,0],.07,cast);k.box(19,12.6,0,.5,.7,.5,cast)
 k.pop()
}
function lamp(k,x,z,globes){
 k.part('t',x,.35,z,.6,.7,.6,cast);k.rod([x,.6,z],[x,4.3,z],.14,cast)
 const at=globes===3?[-.55,0,.55]:[-.42,.42]
 k.box(x,4.15,z,1.2,.08,.08,cast)
 for(const u of at)k.part('orb',x+u,u?4.45:4.75,z,.44,.44,.44,glow)
}
function bed(k,x,z,w,d,yaw=0){
 k.push(x,0,z,yaw)
 k.box(0,.09,0,w,.2,d,stone);k.box(0,.14,0,w-.5,.22,d-.5,grass)
 const n=floor(w/1.5)
 for(let i=0;i<n;i++)for(const s of [-1,1])k.egg((i+.5)*w/n-w/2,.34,s*(d/2-.75),.7,.4,.6,[0xc94f4a,0xe3b04b,0xe9e2d0][(i+(s>0))%3])
 k.pop()
}
function statue(k){
 const [x,z]=monument
 k.push(x,0,z)
 for(let i=0;i<4;i++)k.box(0,.13+i*.26,0,13-i*1.5,.27,11-i*1.5,stone)
 k.box(0,1.5,0,4.6,.9,4.6,granite);k.box(0,4.1,0,3.3,4.6,3.3,granite);k.box(0,6.5,0,3.8,.35,3.8,granite)
 // A standing figure in an open coat, facing the square, 4.6 m.
 k.push(0,6.68,0,-PI/2,1.32)
 k.box(0,.06,0,1.1,.12,1.1,bronze)
 for(const s of [-.2,.2])k.part('t',s>0?.12:-.04,.62,s,.34,1.1,.32,bronze)
 k.part('t',-.03,1.35,0,.8,1.15,.95,bronze);k.part('t',0,2.15,0,.68,1.05,.88,bronze)
 k.egg(0,2.62,0,.62,.42,1.02,bronze);k.egg(.05,3.08,0,.46,.56,.42,bronze)
 k.rod([0,2.62,.45],[.12,1.9,.6],.23,bronze);k.rod([.12,1.9,.6],[.42,1.75,.34],.19,bronze)
 k.rod([0,2.62,-.45],[-.05,1.92,-.6],.23,bronze);k.rod([-.05,1.92,-.6],[.1,1.35,-.55],.19,bronze)
 k.pop()
 k.pop()
 for(const s of [-1,1]){
  bed(k,x+s*15,z+2,12,4);bed(k,x+s*31,z+2.5,13,4)
  for(const [u,v,n] of [[8.6,6.8,3],[22.5,6.5,2],[39,6,2],[8.6,-5,2]])lamp(k,x+s*u,z+v,n)
 }
}
// Boats side by side along both banks of the Kutum, above and below the bridge. The west
// shore runs from (1852, 180) to (1915, 324), the water is 34 m wide. Every other one
// carries washing.
export const boats58=[188,195,202,209,216,223,230,237,278,285,292,299,306,313].flatMap((z,i)=>{
 const x=1852+(z-180)*.437
 return [[x+2.6,z,1.16],...i%3?[[x+31.4,z+3,-1.98]]:[]]
})
const linen=[0xf1ece0,0xa9c0cc,0xe8d9c4,0xd9a79a,0xf4f1e8]
function boats(k,skiff){
 for(const [i,[x,z,a]] of boats58.entries()){
  k.push(x,.02,z,-a);skiff(k,null)
  if(i%2){
   for(const u of [-2.2,2.1])k.rod([u,.5,0],[u,2.7,0],.08,plank)
   k.rod([-2.2,2.6,0],[2.1,2.6,0],.03,cast)
   for(let j=0;j<5;j++)k.box(-1.66+j*.81,2.14,0,.66,.86+(i+j)%3*.14,.04,linen[(i+j)%5])
  }
  k.pop()
 }
}
export function works58(k,year,D,skiff){
 if(!postwar(year))return
 statue(k)
 for(const u of [-196,-150,20,66,112])bed(k,u,256-.036*(u+64),17,6,.036)
 for(let u=-250;u<=130;u+=38)if(Math.abs(u+64)>44)lamp(k,u,284-.036*(u+64),2)
 for(const s of shellsAt(year))shell(k,D.b[s.key][2],s.h)
 // Both cranes stand on the yard side, where the photograph has one.
 for(const s of shellsAt(year)){
  const a=D.b[s.key][2];let x=0,z=0
  for(let i=0;i<a.length;i+=2){x+=a[i];z+=a[i+1]}
  crane(k,2*x/a.length+4,2*z/a.length+(s.key===22?15:17),s.key===22?1.9:1.1)
 }
 boats(k,skiff)
}
