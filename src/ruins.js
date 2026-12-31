// A house that has lost its roof: outer walls with a broken top, the walls between the
// rooms and rubble on the floor. The outline and the year come from satellite pictures,
// the height of what is left and the inner walls are assumed.
import earcut from 'earcut'
const {sin,hypot,round,max,abs}=Math
const inside=(a,x,z)=>{
 let hit=false
 for(let i=0,j=a.length-2;i<a.length;j=i,i+=2)if((a[i+1]>z)!==(a[j+1]>z)&&x<a[i]+(a[j]-a[i])*(z-a[i+1])/(a[j+1]-a[i+1]))hit=!hit
 return hit
}
// Kirova 39/1 is only partly gone: shares of its length from the west, October 2025.
const shares=new Map([[4747,[[0,.28,'whole'],[.28,.66,'rubble'],[.66,1,'walls']]]])
// The parts of a lot in this state: [outline, whole | walls | rubble].
export function ruinParts({key,a}){
 const cut=shares.get(key)
 if(!cut)return [[a,'walls']]
 const [x,z,X,Z,U,V,u,v]=a,at=(p,q,P,Q,t)=>[p+(P-p)*t,q+(Q-q)*t]
 return cut.map(([from,to,state])=>[[...at(x,z,X,Z,from),...at(x,z,X,Z,to),...at(u,v,U,V,to),...at(u,v,U,V,from)],state])
}
const brick=0x9a705a,soot=0x6f5a4d,rubble=0x9b8270
function heaps(b,a,y,step,seed){
 let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity
 for(let i=0;i<a.length;i+=2){x0=Math.min(x0,a[i]);x1=max(x1,a[i]);z0=Math.min(z0,a[i+1]);z1=max(z1,a[i+1])}
 let n=seed
 for(let x=x0+step/2;x<x1;x+=step)for(let z=z0+step/2;z<z1;z+=step){
  const r=step*(.42+.2*sin(++n*2.1)),px=x+sin(n*5.3)*.6,pz=z+sin(n*3.7)*.6
  if(![[0,0],[r,0],[-r,0],[0,r],[0,-r]].every(([u,v])=>inside(a,px+u,pz+v)))continue
  const top=[px+sin(n)*.3,y+.55+.45*abs(sin(n*1.7)),pz],p=[0,1,2,3,4].map(i=>{const t=i*1.2566+n;return [px+r*Math.cos(t),y,pz+r*sin(t)]})
  for(let i=0;i<5;i++)b.tri(p[i],p[(i+1)%5],top,n%3?rubble:brick)
 }
}
export function ruin(b,a,h,hue,type,state,seed=1){
 const ix=earcut(a),y=.35,p=i=>[a[2*i],y,a[2*i+1]]
 for(let i=0;i<ix.length;i+=3)b.tri(p(ix[i]),p(ix[i+1]),p(ix[i+2]),soot)
 heaps(b,a,y,state==='rubble'?2.4:3.6,seed%97)
 if(state==='rubble')return
 let area=0
 for(let i=0;i<a.length;i+=2){const j=(i+2)%a.length;area+=a[i]*a[j+1]-a[j]*a[i+1]}
 const turn=area>0?1:-1,T=.55,q=type*128,rows=max(1,round(h/3.6))
 // The top is broken, but no storey is missing on the pictures.
 const top=(x,z)=>h-.25-.55*abs(sin(x*.83+z*.57+seed%7))-.35*abs(sin(x*2.3-z*1.9))
 for(let i=0;i<a.length;i+=2){
  const j=(i+2)%a.length,x=a[i],z=a[i+1],X=a[j],Z=a[j+1],n=hypot(X-x,Z-z)
  if(n<.1)continue
  const dx=-(Z-z)/n*T*turn,dz=(X-x)/n*T*turn,u=max(1,round(n/3.6)),m=max(1,round(n/1.8))
  for(let s=0;s<m;s++){
   const f=s/m,g=(s+1)/m,A=[x+(X-x)*f,z+(Z-z)*f],B=[x+(X-x)*g,z+(Z-z)*g],ha=top(...A),hb=top(...B)
   const o=[A[0],0,A[1]],w=[B[0],0,B[1]],O=[A[0],ha,A[1]],W=[B[0],hb,B[1]],I=[A[0]+dx,ha,A[1]+dz],J=[B[0]+dx,hb,B[1]+dz]
   b.tri(o,w,W,hue);b.uv(q+f*u,0,q+g*u,0,q+g*u,hb/h*rows)
   b.tri(o,W,O,hue);b.uv(q+f*u,0,q+g*u,hb/h*rows,q+f*u,ha/h*rows)
   b.quad(O,W,J,I,brick);b.quad([I[0],0,I[2]],[J[0],0,J[2]],J,I,brick)
  }
 }
 // Walls between the rooms, across the longest side.
 let best=0,yaw=[1,0],from=[a[0],a[1]]
 for(let i=0;i<a.length;i+=2){const j=(i+2)%a.length,n=hypot(a[j]-a[i],a[j+1]-a[i+1]);if(n>best){best=n;yaw=[(a[j]-a[i])/n,(a[j+1]-a[i+1])/n];from=[a[i],a[i+1]]}}
 const [c,s]=yaw,reach=max(...a.filter((_,i)=>!(i%2)).map((x,i)=>hypot(x-from[0],a[2*i+1]-from[1])))
 const wall=(u,v,U,V)=>{
  const L=h*(.62+.2*sin(u*1.3+v)),e=.18,P=(u,v,y)=>[from[0]+u*c-v*s,y,from[1]+u*s+v*c],[du,dv]=u===U?[e,0]:[0,e]
  for(const k of [-1,1])b.quad(P(u+du*k,v+dv*k,0),P(U+du*k,V+dv*k,0),P(U+du*k,V+dv*k,L),P(u+du*k,v+dv*k,L),brick)
  b.quad(P(u-du,v-dv,L),P(U-du,V-dv,L),P(U+du,V+dv,L),P(u+du,v+dv,L),brick)
 }
 const within=(u,v)=>inside(a,from[0]+u*c-v*s,from[1]+u*s+v*c)
 const line=(at,along)=>{
  let start=null
  for(let t=-reach;t<=reach+1;t++){
   const hit=t<=reach&&within(...along?[t,at]:[at,t])
   if(hit&&start===null)start=t
   if(!hit&&start!==null){if(t-1-start>1)along?wall(start,at,t-1,at):wall(at,start,at,t-1);start=null}
  }
 }
 for(let u=-Math.floor(reach/6)*6+.5;u<reach;u+=6)line(u,false)
}
