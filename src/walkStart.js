import {occupied} from './satellite'
// Where to put a walker near the point: out of the houses, with room to look ahead.
export function walkStart({x,z,yaw},lots){
 const at=occupied(lots),clear=(x,z)=>!at(x,z,3)
 const spot=()=>{
  for(let r=0;r<=150;r+=6)for(let i=0;i<(r?12:1);i++){
   const u=x+Math.cos(i*Math.PI/6)*r,v=z+Math.sin(i*Math.PI/6)*r
   if(clear(u,v))return [u,v]
  }
  return [x,z]
 }
 const [u,v]=spot()
 const ahead=a=>{let s=4;while(s<80&&clear(u-Math.sin(a)*s,v-Math.cos(a)*s))s+=4;return s}
 let best=yaw,room=ahead(yaw)
 if(room<32)for(let i=1;i<16;i++){const a=yaw+i*Math.PI/8,s=ahead(a);if(s>room){room=s;best=a}}
 return {x:u,z:v,yaw:best}
}
