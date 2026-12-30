// Scenery cut into neighbourhoods, so a turning camera skips what is behind it.
import * as T from 'three'
// Triangles in one part. A smaller part is skipped more often but costs a draw call:
// at 9000 the densest year, 1912, stays near 200 calls in the worst direction.
const LIMIT=9000

// Groups what stands close together. The pieces are p[start[i]] to p[start[i+1]] and the
// last one ends at n. A piece is never cut, its place is at p[start+at], p[start+at+2].
// Every stride of p is `weight` triangles. Returns runs [from,to,from,to...] of p, one
// list for each neighbourhood.
export function neighbourhoods(start,p,n,at,stride,weight=1){
 const x=start.map(i=>p[i+at]),z=start.map(i=>p[i+at+2])
 start=[...start,n]
 const parts=[]
 // Along the longer side, keeping the order of drawing.
 const cut=list=>{
  let l=Infinity,r=-l,t=l,b=r,sum=0,u=0,v=0
  for(const i of list){
   const X=x[i],Z=z[i];sum+=start[i+1]-start[i];u+=X;v+=Z
   if(X<l)l=X;if(X>r)r=X;if(Z<t)t=Z;if(Z>b)b=Z
  }
  if(sum/stride*weight<=LIMIT||Math.max(r-l,b-t)<20){parts.push(list.flatMap(i=>[start[i],start[i+1]]));return}
  const place=r-l>b-t?x:z,mid=(place===x?u:v)/list.length
  cut(list.filter(i=>place[i]<mid));cut(list.filter(i=>place[i]>=mid))
 }
 if(x.length)cut([...x.keys()])
 return parts
}
// Replaces the parts of a kit of still objects with neighbourhoods. The growing buffers
// of the kit never reach the graphics card.
export function settle(kit){
 for(const [key,obj] of Object.entries(kit.parts)){
  const g=obj.geometry,from=obj.instanceMatrix.array,tint=obj.instanceColor.array
  g.boundingBox||g.computeBoundingBox()
  const {min,max}=g.boundingBox,[a,b,c]=['x','y','z'].map(k=>Math.max(max[k],-min[k])**2)
  obj.removeFromParent();obj.dispose();delete kit.parts[key]
  // Instances added in a row mostly stand together, so whole stretches are sorted.
  const size=obj.count*16,start=[]
  for(let i=0,last=-Infinity,x=0,z=0;i<size;i+=16){
   const u=from[i+12]-x,v=from[i+14]-z
   if(i-last<512&&u*u+v*v<900)continue
   start.push(last=i);x=from[i+12];z=from[i+14]
  }
  for(const runs of neighbourhoods(start,from,size,12,16,(g.index||g.attributes.position).count/3)){
   let n=0
   for(let i=0;i<runs.length;i+=2)n+=(runs[i+1]-runs[i])/16
   const m=new Float32Array(n*16),colour=new Float32Array(n*3)
   n=0
   for(let i=0;i<runs.length;i+=2){
    m.set(from.subarray(runs[i],runs[i+1]),n*16);colour.set(tint.subarray(runs[i]/16*3,runs[i+1]/16*3),n*3)
    n+=(runs[i+1]-runs[i])/16
   }
   const part=new T.InstancedMesh(g,obj.material,0)
   part.count=n;part.instanceMatrix=new T.InstancedBufferAttribute(m,16);part.instanceColor=new T.InstancedBufferAttribute(colour,3)
   part.boundingSphere=around(m,a,b,c)
   part.castShadow=obj.castShadow;part.receiveShadow=obj.receiveShadow
   kit.root.add(part)
  }
 }
}
// The sphere around instances, given the squares of the half sides of their shape.
function around(m,a,b,c){
 let x=m[12],y=m[13],z=m[14],X=x,Y=y,Z=z
 for(let i=16;i<m.length;i+=16){
  const u=m[i+12],v=m[i+13],w=m[i+14]
  if(u<x)x=u;else if(u>X)X=u
  if(v<y)y=v;else if(v>Y)Y=v
  if(w<z)z=w;else if(w>Z)Z=w
 }
 x=(x+X)*.5;y=(y+Y)*.5;z=(z+Z)*.5
 let far=0
 for(let i=0;i<m.length;i+=16){
  const u=m[i+12]-x,v=m[i+13]-y,w=m[i+14]-z
  const reach=a*(m[i]*m[i]+m[i+1]*m[i+1]+m[i+2]*m[i+2])+b*(m[i+4]*m[i+4]+m[i+5]*m[i+5]+m[i+6]*m[i+6])+c*(m[i+8]*m[i+8]+m[i+9]*m[i+9]+m[i+10]*m[i+10])
  const d=Math.sqrt(u*u+v*v+w*w)+Math.sqrt(reach);if(d>far)far=d
 }
 return new T.Sphere(new T.Vector3(x,y,z),far)
}
