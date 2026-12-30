// Drawing kit shared by every moving model.
// Axis convention for all moving models: X forward, Y up. Lengths in metres.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
export const {sin,cos,PI}=Math, TAU=2*PI
export const clamp=(a,b=0,c=1)=>Math.max(b,Math.min(c,a))
export function ease(a,b,t){t=clamp((t-a)/(b-a));return t*t*(3-2*t)}
export const mod=(a,b)=>a-b*Math.floor(a/b)
export const hash=i=>mod(sin(i*12.682+2.35)*4758.239,1)
// Comes with three separate corners per triangle. Nothing here is textured, and without
// the texture coordinates most corners are the same.
const round=new RoundedBoxGeometry(1,1,1,1,.115)
round.deleteAttribute('uv')
const shapes={
 b:new T.BoxGeometry(), r:mergeVertices(round),
 orb:new T.SphereGeometry(.5,24,16),o:new T.SphereGeometry(.5,9,7),c:new T.CylinderGeometry(.5,.5,1,12),
 w:new T.CylinderGeometry(.5,.34,1,10),t:new T.CylinderGeometry(.33,.5,1,10),
 p:new T.ConeGeometry(.5,1,10), l:new T.IcosahedronGeometry(.55,0),
 ring:new T.TorusGeometry(.446,.054,5,20),s:new T.CircleGeometry(.5,14).rotateX(-PI/2),
 // The same with fewer sides, see Kit.look.
 o1:new T.SphereGeometry(.5,6,4),c1:new T.CylinderGeometry(.5,.5,1,6),w1:new T.CylinderGeometry(.5,.34,1,6),
 t1:new T.CylinderGeometry(.33,.5,1,6),ring1:new T.TorusGeometry(.446,.054,3,10)
}
// What a primitive becomes when it is small on the screen, and when it is a few
// pixels: a box of the same area, given by its share of the width and the height.
const few={o:'o1',c:'c1',w:'w1',t:'t1',r:'b',ring:'ring1'}
const dot={o:[.81,.81],l:[.81,.81],c:[.9,1],w:[.76,1],t:[.75,1]}
// Sizes in pixels, and the area in pixels below which nothing is drawn.
const SMALL=9,DOT=3.2,LOST=.2
const mat=new T.MeshLambertMaterial({flatShading:true,side:T.DoubleSide})
const shades=new T.MeshBasicMaterial({transparent:true,opacity:.27,depthWrite:false})
const glow=new T.MeshBasicMaterial()
const ink=new T.Color()
// Rotation and size of the primitive being added, by columns.
const local=new Float64Array(9)
// 0xrrggbb to the linear colour of the shader. A few hundred in the whole city.
const inks=new Map()
function linear(color){
 let c=inks.get(color)
 if(!c)inks.set(color,c=ink.set(color).toArray(new Float32Array(3)))
 return c
}
// Columns of the rotation 'YXZ' by the lengths w, h, d.
function turned(w,h,d,rx,ry,rz){
 if(!rx&&!ry&&!rz){
  local[0]=w;local[4]=h;local[8]=d
  local[1]=local[2]=local[3]=local[5]=local[6]=local[7]=0
  return
 }
 const a=cos(rx),b=sin(rx),c=cos(ry),s=sin(ry),e=cos(rz),f=sin(rz)
 local[0]=(c*e+s*f*b)*w;local[1]=a*f*w;local[2]=(c*f*b-s*e)*w
 local[3]=(s*e*b-c*f)*h;local[4]=a*e*h;local[5]=(s*f+c*e*b)*h
 local[6]=a*s*d;local[7]=-b*d;local[8]=a*c*d
}
// Batch all actors by primitive. Updating a joint only rewrites its transform.
// The matrices are written out by hand: thousands of them are made for every frame.
export class Kit {
 constructor(parent,shadows=false){
  this.root=new T.Group();parent.add(this.root);this.parts={};this.shadow=shadows
  this.stack=[new T.Matrix4()];this.depth=0;this.eye=null
 }
 reset(){for(const shape in this.parts)this.parts[shape].count=0;this.depth=0}
 // Draw only what can be seen from the point x, y, z, where one metre at a distance
 // of one metre takes 'pixels'. Without it every primitive is drawn in full.
 look(x,y,z,pixels){this.eye={x,y,z,sharp:pixels*pixels}}
 push(x,y,z,ry=0,s=1,rz=0,rx=0){
  const a=this.stack[this.depth].elements,b=(this.stack[++this.depth]??=new T.Matrix4()).elements
  b[12]=a[0]*x+a[4]*y+a[8]*z+a[12];b[13]=a[1]*x+a[5]*y+a[9]*z+a[13];b[14]=a[2]*x+a[6]*y+a[10]*z+a[14]
  turned(s,s,s,rx,ry,rz)
  for(let i=0;i<3;i++){
   const u=local[i*3],v=local[i*3+1],w=local[i*3+2]
   for(let j=0;j<3;j++)b[i*4+j]=a[j]*u+a[4+j]*v+a[8+j]*w
  }
 }
 pop(){this.depth--}
 room(shape){
  const old=this.parts[shape]
  if(old&&old.count<old.instanceMatrix.count)return old
  const obj=this.parts[shape]=new T.InstancedMesh(shapes[shape]||shapes.b,shape==='s'?shades:(shape==='lit'||shape==='orb')?glow:mat,0)
   // Set here, or three.js first fills every place with an identity matrix.
   obj.instanceMatrix=new T.InstancedBufferAttribute(new Float32Array((old?old.count*2:64)*16),16)
  obj.count=0;obj.frustumCulled=false
  obj.castShadow=this.shadow&&shape!=='s'&&shape!=='lit'
  obj.receiveShadow=obj.castShadow
  obj.instanceMatrix.setUsage(T.DynamicDrawUsage)
  this.root.add(obj)
  if(old){
   obj.instanceMatrix.array.set(old.instanceMatrix.array);obj.setColorAt(0,ink)
   obj.instanceColor.array.set(old.instanceColor.array);obj.count=old.count
   old.removeFromParent();old.dispose()
  }
  return obj
 }
 // Add a primitive with its centre at x, y, z and its axes in 'local'.
 add(shape,x,y,z,color){
  const obj=this.room(shape),a=this.stack[this.depth].elements,b=obj.instanceMatrix.array,n=obj.count*16
  if(!obj.instanceColor)obj.setColorAt(0,ink)
  for(let i=0;i<3;i++){
   const u=local[i*3],v=local[i*3+1],w=local[i*3+2],to=n+i*4
   b[to]=a[0]*u+a[4]*v+a[8]*w;b[to+1]=a[1]*u+a[5]*v+a[9]*w;b[to+2]=a[2]*u+a[6]*v+a[10]*w;b[to+3]=0
  }
  b[n+12]=a[0]*x+a[4]*y+a[8]*z+a[12];b[n+13]=a[1]*x+a[5]*y+a[9]*z+a[13];b[n+14]=a[2]*x+a[6]*y+a[10]*z+a[14];b[n+15]=1
  const c=linear(color),ink3=obj.instanceColor.array,k=obj.count++*3
  ink3[k]=c[0];ink3[k+1]=c[1];ink3[k+2]=c[2]
 }
 // Squared pixels in a metre at a point, for the eye of look().
 scale(x,y,z){
  const a=this.stack[this.depth].elements,e=this.eye
  const X=a[0]*x+a[4]*y+a[8]*z+a[12]-e.x,Y=a[1]*x+a[5]*y+a[9]*z+a[13]-e.y,Z=a[2]*x+a[6]*y+a[10]*z+a[14]-e.z
  return e.sharp*(a[0]*a[0]+a[1]*a[1]+a[2]*a[2])/(X*X+Y*Y+Z*Z)
 }
 part(shape,x,y,z,w,h,d,color,rz=0,ry=0,rx=0){
  if(this.eye){
   const px=this.scale(x,y,z)
   if(Math.max(w*h,h*d,w*d)*px<LOST&&shape!=='lit')return
   // A long rod is as coarse as it is thick.
   const r=Math.max(w,d),size=(shape==='o'||shape==='r'||shape==='l'?Math.max(r,h):r)**2*px
   if(size<DOT*DOT&&dot[shape]){const [u,v]=dot[shape];w*=u;d*=u;h*=v;shape='b'}
   else if(size<SMALL*SMALL)shape=few[shape]||shape
  }
  turned(w,h,d,rx,ry,rz);this.add(shape,x,y,z,color)
 }
 box(x,y,z,w,h,d,color,rz,ry,rx){this.part('b',x,y,z,w,h,d,color,rz,ry,rx)}
 egg(x,y,z,w,h,d,color,rz,ry,rx){this.part('o',x,y,z,w,h,d,color,rz,ry,rx)}
 rod(a,b,w,color,shape='c'){
  let x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2];const h=Math.sqrt(x*x+y*y+z*z)
  if(h<.0001)return
  const X=(a[0]+b[0])/2,Y=(a[1]+b[1])/2,Z=(a[2]+b[2])/2
  let d=w,l=h
  if(this.eye){
   const px=this.scale(X,Y,Z)
   if(w*Math.max(h,w)*px<LOST)return
   if(w*w*px<DOT*DOT&&dot[shape]){d=w*dot[shape][0];l=h*dot[shape][1];shape='b'}
   else if(w*w*px<SMALL*SMALL)shape=few[shape]||shape
  }
  // The shortest turn from the vertical to the direction of the rod.
  x/=h;y/=h;z/=h
  if(1+y<Number.EPSILON){turned(d,l,d,0,0,PI)}
  else{
   const f=1/(1+y)
   local[0]=(y+z*z*f)*d;local[1]=-x*d;local[2]=-x*z*f*d
   local[3]=x*l;local[4]=y*l;local[5]=z*l
   local[6]=-x*z*f*d;local[7]=-z*d;local[8]=(y+x*x*f)*d
  }
  this.add(shape,X,Y,Z,color)
 }
 shade(x,z,w,d,y=.018){this.part('s',x,y,z,w,1,d,0x38221f)}
 end(){
  for(let a of Object.values(this.parts)){
   a.visible=a.count>0
   if(!a.visible)continue
   for(let attr of [a.instanceMatrix,a.instanceColor]){
    attr.clearUpdateRanges();attr.addUpdateRange(0,attr.itemSize*a.count);attr.needsUpdate=true
   }
  }
 }
 dispose(){this.root.removeFromParent();for(let obj of Object.values(this.parts))obj.dispose()}
}
export const cream=0xffebc3,gold=0xf5b24d,black=0x241e25,leather=0x56352a,boots=0x382936
export const sides=[-1,1]
