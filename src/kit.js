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
 ring:new T.TorusGeometry(.446,.054,5,20),s:new T.CircleGeometry(.5,14).rotateX(-PI/2)
}
const mat=new T.MeshLambertMaterial({flatShading:true,side:T.DoubleSide})
const shades=new T.MeshBasicMaterial({transparent:true,opacity:.27,depthWrite:false})
const glow=new T.MeshBasicMaterial()
const ink=new T.Color(),up=new T.Vector3(0,1,0),vec=new T.Vector3(),pos=new T.Vector3()
const q=new T.Quaternion(),m=new T.Matrix4(),euler=new T.Euler()
// Batch all actors by primitive. Updating a joint only rewrites its transform.
export class Kit {
 constructor(parent,shadows=false){
  this.root=new T.Group();parent.add(this.root);this.parts={};this.shadow=shadows
  this.stack=[new T.Matrix4()];this.depth=0
 }
 reset(){for(let a of Object.values(this.parts))a.count=0;this.depth=0}
 push(x,y,z,ry=0,s=1,rz=0,rx=0){
  let a=this.stack[this.depth],b=this.stack[++this.depth]??=new T.Matrix4()
  b.compose(pos.set(x,y,z),q.setFromEuler(euler.set(rx,ry,rz,'YXZ')),vec.setScalar(s)).premultiply(a)
 }
 pop(){this.depth--}
 add(shape,color){
  let obj=this.parts[shape]
  if(!obj||obj.count===obj.instanceMatrix.count){
   let old=obj,capacity=old?old.count*2:64
   obj=this.parts[shape]=new T.InstancedMesh(shapes[shape]||shapes.b,shape==='s'?shades:(shape==='lit'||shape==='orb')?glow:mat,0)
   // Set here, or three.js first fills every place with an identity matrix.
   obj.instanceMatrix=new T.InstancedBufferAttribute(new Float32Array(capacity*16),16)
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
  }
  obj.setMatrixAt(obj.count,m.premultiply(this.stack[this.depth]))
  obj.setColorAt(obj.count++,ink.set(color))
 }
 part(shape,x,y,z,w,h,d,color,rz=0,ry=0,rx=0){
  m.compose(pos.set(x,y,z),q.setFromEuler(euler.set(rx,ry,rz,'YXZ')),vec.set(w,h,d))
  this.add(shape,color)
 }
 box(...args){this.part('b',...args)}
 egg(...args){this.part('o',...args)}
 rod(a,b,w,color,shape='c'){
  vec.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);let length=vec.length()
  if(length<.0001)return
  pos.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2)
  q.setFromUnitVectors(up,vec.multiplyScalar(1/length))
  m.compose(pos,q,vec.set(w,length,w));this.add(shape,color)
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
