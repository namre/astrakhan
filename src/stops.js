// Neighbourhood details visible in the period photographs linked from each ride.
// Coordinates are always in the shared city grid. Dates are scene bounds,
// not dates of construction or a claim that the modern structures are identical.
export const frontViews=new Map([
 [3610,[1958,8.35,0xe6d6af]],     // Sverdlova, two storeys, trees and cornices
 [10550,[1965,3.54,0x76513b]],    // Volzhskaya, low timber frontage
 [3550,[1970,7.85,0xedc6ac]],     // office beside the approach to the depot
 [271,[2003,14.4,0xd7a478]]       // flats beside Barbyusa
])
export function details(k,key,a,h,year){
 if(year>=2011||!frontViews.has(key))return
 const trim=0xf2e5c7
 let [i,j]=key===3610?[2,4]:key===3550?[6,0]:key===271?[2,4]:[6,0]
 const x=a[i],z=a[i+1],dx=a[j]-x,dz=a[j+1]-z,w=Math.hypot(dx,dz)
 k.push(x,0,z,Math.atan2(-dz,dx))
 const s=key===3610||key===3550?-1:1
 if(key===10550){
  for(let j=0;j<20;j++)k.box(w/2,.132+j*.173,.019,w,.145,.081,0x73503e)
  k.box(w/2,.255,.08,w,.488,.123,0x564738)
  for(let i=0;i<3;i++){
   const u=w*(i+.5)/3
   k.box(u,1.828,.114,1.72,2.088,.12,trim)
   k.box(u,1.828,.181,1.385,1.805,.048,0x314d55)
   k.box(u,1.828,.228,.081,1.86,.064,trim)
   k.box(u,2.22,.228,1.41,.089,.057,trim)
   for(let q of [-1,1])k.box(u+q*.449,3.019,.15,1.027,.179,.241,trim,-q*.353)
  }
  for(let j=0;j<10;j++)k.box(w+.175+j*.258,.875,.111,.23,1.657,.123,0x71533e)
 }else{
  for(const [y,b] of [[.265,.393],[h,.209],[h-.277,.077],[h/2,.21],[h/2-.144,.047]]){
   k.box(w/2,y,0,w+.163,b,.483,y<.5?0x807064:trim)
  }
  const n=Math.max(1,Math.round(w/3.6))
  for(let i=0;i<n;i++){
   let x=w*(i+.5)/n
   if(key===271){
    if(i%3)continue
    for(let j=1;j<=3;j++){
     let y=h*j/4
     k.box(x,y,.492,2.75,.113,1.182,trim)
     k.box(x,y+.424,1.067,2.709,.835,.058,0x94715a)
     k.box(x,y+.881,1.067,2.721,.05,.077,0x4f5656)
    }
   }else for(let j=0;j<2;j++){
    const y=h*(.25+.5*j),c=w/n
    k.box(x,y+1.251,s*.071,c*.615,.143,.279,trim)
    k.box(x,y-1.206,s*.071,c*.566,.12,.277,trim)
    for(let q of [-1,1])k.box(x+c*.244*q,y,s*.081,.121,2.373,.101,trim)
   }
  }
 }
 k.pop()
}
export function lineSide(k,year,tree){
 if(year>=1958&&year<2011){
  for(const [x,z,r] of [[1354,-67,6],[1366,-64,7],[1380,-60,6],[1388,-58,7]])tree(x,z,r)
 }
 if(year>=1970&&year<=2007){
  // Boundary and open gates, seen from the access track.
  k.push(2248,0,-277,-.336)
  for(let s of [-1,1]){
   k.box(0,1.48,s*3.58,.57,2.96,.57,0xb39374)
   k.box(0,3,s*3.58,.79,.147,.791,0x6b5753)
   k.box(0,1.04,s*15.794,.259,2.08,24,0xab9d80)
   for(let n=0;n<12;n++)k.box(0,1.116,s*(4.064+2*n),.465,2.232,.196,0x938469)
   for(let y of [.23,2.246])k.box(1.502,y,s*3.54,3.005,.116,.104,0x485855)
   for(let j=0;j<14;j++)k.box(.262+.212*j,1.297,3.54*s,.046,2.215,.046,0x344442)
  }
  k.pop()
 }
 if(year>=1991&&year<=2007){
  for(let i=0;i<17;i++)tree(2024+Math.sin(i*3),-683+i*6.7,5.9+1.45*Math.cos(i*2))
  for(const s of [-1,1])k.box(2008.2+4.141*s,.042,-620.01,1.809,.144,25.2,0xbdaa8a,.0,.032)
 }
 if(year>=2003&&year<=2007){
  // Low roadside barrier at the fork, behind the running line.
  k.push(1414,0,-1307,3.053)
  for(const off of [-42,15]){
   for(let j=0;j<=26;j++)k.box(off+j,.484,-5.954,.05,.967,.052,0x50817a)
   for(const y of [.26,.53,.966])k.box(off+13,y,-5.954,26,.046,.054,0x43736b)
  }
  k.pop()
  for(let i=0;i<7;i++)tree(1436+7.86*i,-1293+i*.95,6+Math.sin(i))
  for(let i=0;i<5;i++)tree(-196-7.5*i,-59+11*i,7.6+Math.sin(i))
 }
}
