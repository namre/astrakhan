// Measured coordinates in this module refer to the untrimmed 700-high scan.
// The principal point moves with the horizon. One local unit spans one scan
// pixel on the chosen depth plane. Objects on the same ground share a horizon.
import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
export const {PI,sin,cos,sqrt,abs,pow}=Math, tau=2*PI, sides=[-1,1]
const V=(...a)=>new T.Vector3(...a), unit=V(0,1,0),identity=new T.Matrix4()
const shapes={
 box:new T.BoxGeometry(),base:new T.CylinderGeometry(.5,.5,1,18),
 rock:new T.DodecahedronGeometry(.5),sphere:new T.SphereGeometry(.5,16,12),
 low:new T.IcosahedronGeometry(.5),cone:new T.ConeGeometry(.5,1,20),
 ring:new T.TorusGeometry(.45,.05,8,36),arch:new T.TorusGeometry(.46,.04,8,32,PI),
 round:new T.CylinderGeometry(.5,.5,1,32,1,false,0,PI).rotateX(-PI/2).rotateZ(-PI/2)
}
export const soot=0x342e2b,bark=0x705038,wood=0x956b4a,cream=0xefe1c5,coal=0x403833,iron=0x4c5956,brick=0xb7774c,shade=0x463c37
export function tint(c,p){return new T.Color(c).multiplyScalar(p)}
export function surface(map){
 const material=new T.MeshStandardMaterial({roughness:.94,map:map||null,side:map?T.DoubleSide:T.FrontSide})
 // Warm, fine stucco grain. World coordinates keep the texture continuous
 // across instanced stonework and prevent it drifting on the silhouettes.
 material.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 worldPos;\n'+s.vertexShader.replace('#include <project_vertex>',`
  #include <project_vertex>
  vec4 v = vec4(transformed,1.);
  #ifdef USE_INSTANCING
   v = instanceMatrix*v;
  #endif
  worldPos = (modelMatrix*v).xyz;`)
  s.fragmentShader=`varying vec3 worldPos;
  float hash3d(vec3 v){v=fract(v*vec3(.1031,.11369,.13787)); v+=dot(v,v.yzx+19.19);return fract((v.x+v.y)*v.z);}
  float cloud(vec3 p){
    vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    vec3 j=vec3(1.,0.,0.);
    return mix(mix(mix(hash3d(i),hash3d(i+j.xyy),f.x),mix(hash3d(i+j.yxy),hash3d(i+j.xxy),f.x),f.y),
               mix(mix(hash3d(i+j.yyx),hash3d(i+j.xyx),f.x),mix(hash3d(i+j.yxx),hash3d(i+j.xxx),f.x),f.y),f.z);
  }
  `+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    diffuseColor.rgb *= .715 + .16*cloud(worldPos*.22)+.16*cloud(worldPos*1.1)+.14*cloud(worldPos*.045)+.11*hash3d(worldPos);
  `)
 }
 return material
}
export class Kit {
 constructor(n,aspect,h,ground,sun,shadowSpan=1000,shadowZ=1000){
  const scene=this.scene=new T.Scene()
  this.w=aspect*700; this.h=h;this.g=ground;this.seed=n*11
  const camera=this.camera=new T.PerspectiveCamera(Math.atan(.35)*360/PI,aspect,4,12500)
  camera.setViewOffset(this.w,700,0,350-h,this.w,700)
  scene.fog=new T.FogExp2(0xfde5c3,n===226?.00021:.00016)
  const c=document.createElement('canvas');c.width=2;c.height=512
  const ctx=c.getContext('2d'),g=ctx.createLinearGradient(0,512,0,Math.max(0,512-512*h/700))
  g.addColorStop(0,'#89bacc');g.addColorStop(.8,'#e1e4d7');g.addColorStop(1,'#ffefcc')
  ctx.fillStyle=g;ctx.fillRect(0,0,2,512)
  const sky=new T.CanvasTexture(c);sky.flipY=false;sky.colorSpace=T.SRGBColorSpace;scene.background=sky
  scene.add(new T.HemisphereLight(0xfffaf0,0xd9c2a6,1.53))
  const sunKey=new T.DirectionalLight(0xffedd2,2.7);sunKey.castShadow=true
  sunKey.target.position.set(0,-this.g*.36,-shadowZ)
  sunKey.position.copy(sunKey.target.position).addScaledVector(V(...sun).normalize(),shadowSpan*2)
  Object.assign(sunKey.shadow.camera,{left:-shadowSpan*.5,right:shadowSpan*.5,top:shadowSpan*.5,bottom:-shadowSpan*.5,near:1,far:shadowSpan*5})
  sunKey.shadow.mapSize.set(2048,2048)
  sunKey.shadow.bias=-.000047;sunKey.shadow.normalBias=shadowSpan*.00055
  scene.add(sunKey,sunKey.target)
  this.stack=[identity.clone()];this.instances={};this.mat=surface()
 }
 rnd(){return (this.seed=Math.imul(this.seed,1664525)+1013904223>>>0)/4294967296}
 get m(){return this.stack.at(-1)}
 get cx(){return this.w*.5}
 // d in world units, positive away from camera.
 project(x,y,d){return [(x-this.cx)*d*.001,(this.h-y)*d*.001,-d]}
 depth(y){return 1000*this.g/(y-this.h)}
 at(x,y,d=this.depth(y),ry=0,s=1){this.push(...this.project(x,y,d),ry,s*d*.001)}
 push(x,y,z,ry=0,s=1,rz=0,rx=0){
  this.stack.push(this.m.clone().multiply(this.transform(x,y,z,s,s,s,ry,rz,rx)))
 }
 pop(){this.stack.pop()}
 transform(x,y,z,w,h,d,ry,rz,rx){
  return new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),V(w,h,d))
 }
 put(type,m,c){
  const slot=this.instances[type]??=[]
  slot.push([m.premultiply(this.m),c])
 }
 item(type,x,y,z,w,h,d,c,ry=0,rz=0,rx=0){this.put(type,this.transform(x,y,z,w,h,d,ry,rz,rx),c)}
 b(...a){this.item('box',...a)}
 e(...a){this.item('sphere',...a)}
 cyl(...a){this.item('base',...a)}
 ring(...a){this.item('ring',...a)}
 rod(a,b,w,c,ratio=1){
  const delta=V(...b).sub(V(...a)),l=delta.length()
  if(!l)return
  const type=ratio===1?'base':'taper'+ratio
  shapes[type]??=new T.CylinderGeometry(.5*ratio,.5,1,12)
  this.put(type,new T.Matrix4().compose(V(...a).addScaledVector(delta,.5),new T.Quaternion().setFromUnitVectors(unit,delta.normalize()),V(w,l,w)),c)
 }
 poly(c,...a){
  const col=new T.Color(c)
  const points=a.map(v=>V(...v).applyMatrix4(this.m))
  this.faces??={verts:[],colors:[]}
  for(let i=1;i<points.length-1;i++){
   for(const v of [points[0],points[i],points[i+1]]){
    this.faces.verts.push(v.x,v.y,v.z)
    this.faces.colors.push(col.r,col.g,col.b)
   }
  }
 }
 // Individual moving components reuse the same material and projection.
 batch(group){
  const child=Object.create(this)
  child.stack=[identity.clone()]; child.instances={}; child.faces=null;child.scene=group
  return child
 }
 finish(){
  if(this.faces){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(this.faces.verts,3))
   geo.setAttribute('color',new T.Float32BufferAttribute(this.faces.colors,3))
   geo.computeVertexNormals()
   const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}))
   mesh.castShadow=mesh.receiveShadow=true;this.scene.add(mesh)
  }
  if(this.stack.length!==1)throw Error('Mismatched transforms')
  for(const [type,rows] of Object.entries(this.instances)){
   const mesh=new T.InstancedMesh(shapes[type],this.mat,rows.length)
   mesh.receiveShadow=mesh.castShadow=true
   rows.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c))})
   this.scene.add(mesh)
  }
  return {scene:this.scene,camera:this.camera,update:t=>{if(this.waterClock)this.waterClock.value=t;this.animate?.(t)}}
 }
 // Footprint of sand, pavement or timber, seen in perspective.
 pavement(cobble=false,shore=null){
  const c=document.createElement('canvas');c.width=1024;c.height=1024
  const ctx=c.getContext('2d')
  ctx.fillStyle=cobble?'#86765e':'#c3ab84';ctx.fillRect(0,0,1024,1024)
  if(cobble){
   for(let j=0;j<=32;j++)for(let i=-1;i<=21;i++){
    const x=(i+.5*(j%2))*1024/21,y=j*32
    ctx.beginPath();ctx.roundRect(x,y,45+this.rnd()*4,29+this.rnd()*4,6+this.rnd()*6)
    ctx.fillStyle='hsl('+(26+this.rnd()*15)+',24%,'+(53+this.rnd()*17)+'%)';ctx.fill()
    ctx.strokeStyle='#d5c09f';ctx.lineWidth=1;ctx.stroke()
   }
  }
  for(let i=0;i<120000;i++){
   ctx.fillStyle=this.rnd()>.5?'#52340a2e':'#fffad346'
   ctx.fillRect(this.rnd()*1024,this.rnd()*1024,this.rnd()*5+1,1+this.rnd()*3)
  }
  const geo=new T.PlaneGeometry(12000,12000,shore?360:1,shore?360:1)
  if(shore){
   const p=geo.attributes.position
   for(let j=0;j<p.count;j++)p.setZ(j,shore(p.getX(j),5500+p.getY(j)))
   geo.computeVertexNormals()
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping
  map.repeat.set(cobble?30:37,cobble?30:37);map.anisotropy=8
  const mat=surface(map)
  mat.bumpMap=map;mat.bumpScale=cobble?1.4:.24
  const mesh=new T.Mesh(geo,mat)
  mesh.rotation.x=-PI/2;mesh.position.set(0,-this.g,-5500);mesh.receiveShadow=true
  this.scene.add(mesh)
 }
 water(){
  const fragmentShader=`
  uniform sampler2D tDiffuse;
  uniform float seconds;
  varying vec4 vUv;
  varying vec2 ground;
  float hash(vec2 p){return fract(sin(dot(mod(p,1024.),vec2(12.9898,78.233)))*43758.5453);}
  float wave(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
  void main(){
   vec2 P=ground*vec2(.045,.15);
   P+=vec2(.13,.5)*seconds;
   float w=wave(P)*.55+.28*wave(P*2.7-vec2(.3,1.)*seconds)+.17*wave(P*8.);
   vec2 offset=vec2(.016*(wave(P+.7)-.5),.043*(w-.5));
   vec3 col=texture2D(tDiffuse,clamp(vUv.xy/vUv.w+offset,vec2(.015),vec2(.985))).rgb;
   float t=clamp(.06+vUv.w*.00021,.09,.56);
   vec3 river=mix(vec3(.044,.109,.084)*(.31+w*1.35),col,t+w*.19);
   gl_FragColor=vec4(river+smoothstep(.76,.97,w)*vec3(.43,.39,.30),1.);
   #include <colorspace_fragment>
  }`
  const shader={...Reflector.ReflectorShader,fragmentShader,vertexShader:'varying vec2 ground;\n'+Reflector.ReflectorShader.vertexShader.replace('vUv =','ground=position.xy; vUv =')}
  let mesh=new Reflector(new T.PlaneGeometry(12000,12000),{shader,textureWidth:1536,textureHeight:1536,multisample:0})
  this.waterClock=mesh.material.uniforms.seconds={value:0}
  mesh.rotation.x=-PI/2;mesh.position.set(0,-this.g,-5250)
  this.scene.add(mesh)
 }
}
