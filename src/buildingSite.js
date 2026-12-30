// A house under construction: bare earth, a fence with a gate and the first columns.
// How far the work has come is unknown, so nothing here stands for a real stage.
import {inside} from './fortifications'
const {atan2,hypot,ceil,sin,cos}=Math
export function buildingSite(k,a){
 const p=a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]]),sides=p.map(([x,z],i)=>{const [X,Z]=p[(i+1)%p.length];return {x,z,X,Z,n:hypot(X-x,Z-z)}})
 const front=sides.reduce((s,b)=>b.n>s.n?b:s),yaw=atan2(front.Z-front.z,front.X-front.x)
 for(const s of sides){
  const {x,z,X,Z,n}=s,part=(from,to)=>k.box(x+(X-x)*(from+to)/2/n,1.05,z+(Z-z)*(from+to)/2/n,to-from,2.1,.14,0x8fa0a3,0,-atan2(Z-z,X-x))
  if(s===front&&n>9){part(0,n/2-2.5);part(n/2+2.5,n)}else if(n>.3)part(0,n)
 }
 // Columns on a grid of 6 m along the longest side, 1.5 m clear of the fence.
 const c=cos(yaw),s=sin(yaw),r=ceil(Math.max(...p.map(([x,z])=>hypot(x-front.x,z-front.z)))/6)
 for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){
  const u=i*6+3,v=j*6+3,x=front.x+u*c-v*s,z=front.z+u*s+v*c
  if([[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].every(([d,e])=>inside(x+d,z+e,p)))k.box(x,1.6,z,.45,3.2,.45,0xb9b4aa,0,-yaw)
 }
}
