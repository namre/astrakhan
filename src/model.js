import {cinemaModel} from './oktyabr'
import {cinemaBlock} from './cinemaSite'
import {historicFigure} from './portraits'
import {depot} from './depot'
import {avenue} from './raf'
import {riverbank,skiff} from './river'
import {landings} from './piers'
import {addPlatforms,surfaceAt} from './platforms'
import {roadside} from './mobility'
import {canalWorks} from './dig'
import {works42,planned42} from './city1942'
import {outerRoad} from './outskirts'
import {works58,postwar,square} from './city1958'
import {frontViews,details,lineSide} from './stops'
import {core,belt,defensesAt,stores,nikAngle,watersAt,lineDistance,waterAt} from './fortifications'
import {Kit} from './figures'
import {neighbourhoods,settle} from './tiles'
import {winters,ICE} from './winter'
import {buildTown} from './whitetown'
import {buildOldTown} from './oldTown'
import {quay} from './architecture'
import {parade,wholeGarden} from './parade'
import {squareAt} from './oblupinskaya'
import {nikolskaya} from './nikolskaya'
import {kosa} from './kosa'
import {cossackFair,kalmykBazaar,nogaiCamp} from './bazaar'
import {realSchool} from './streetViews'
import {station} from './rail'
import {network,layTrack,exclusion,near,standingCar} from './railway'
import {occupied} from './satellite'
import {yearOf} from './register'
import {sites} from './temples'
import {groundsAt,hillAt} from './grounds'
import {monumentsAt,inTheWay} from './monuments20'
import {children,treesAt} from './childhood'
import {meeting} from './turn'
import {parkOpen,lawn,alleys,forecourt,parkTrees,gardenBeds} from './leisure'
import {bridgesAt,floorAt,passages} from './bridges'
import {bridgeSites} from './bridgeForms'
import {formOf} from './dated'
import {buildingSite} from './buildingSite'
import {ruin,ruinParts} from './ruins'
import {yards,channelPath,buildingsAt,roadsAt,canalAt,surfaceColours,CATHEDRAL} from './layers'
import {streets} from './streets'
import {soft,softly} from './haze'
import {sharpness} from './sharpness'
import {pickCity,inside as within} from './pickLot'
import * as T from "three"
import earcut from 'earcut'
const PI=Math.PI, sin=Math.sin,cos=Math.cos,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),choose=a=>a[Math.floor(rand()*a.length)]
let seed=47
const wall=0xffeed3, trim=0xfff8e6, sand=0xd7ae84, shade=0x9d7862, blue=0x224658,green=0x1d8779,roof=0x246e65,gold=0xffbd3f, dark=0x302a31
const colors=new Map()
let lastHex,lastColor
// Neighbouring faces mostly share a colour.
function col(v){
 if(v===lastHex)return lastColor
 let c=colors.get(v)
 if(!c)colors.set(v,c=new T.Color(v).toArray())
 lastHex=v;return lastColor=c
}
const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true})
mat.shadowSide=T.DoubleSide
// Cut away obstructing foreground facades only for the exterior tracking shot.
const cutaway={value:new T.Vector4(0,0,0,0)}
const facade=mat.clone()
facade.onBeforeCompile=s=>{
 s.uniforms.tramSide=cutaway
 s.vertexShader='varying vec2 worldXZ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworldXZ=position.xz;')
 s.fragmentShader='varying vec2 worldXZ; uniform vec4 tramSide;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
  vec2 rel=worldXZ-tramSide.xy;
  if(dot(rel,tramSide.zw)>1.9 && length(rel)<length(cameraPosition.xz-tramSide.xy)+11.)discard;`)
 s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 if(vUv.y>0.){
  float kind=floor(vUv.x/128.);
  vec2 f=fract(vUv);
  vec2 cell=floor(vUv);
  float unit=fract(sin(dot(mod(cell,100.),vec2(23.12,78.95)))*4834.15);
  float u=abs(f.x-.5);
  bool block=kind>2.5;
  float width=block?.267:kind==1.?.166:.199;
  float a=max(.003,min(.06,fwidth(f.x)*.5));
  float b=max(.003,min(.06,fwidth(f.y)*.5));
  float detailFactor=1.-smoothstep(65.,240.,distance(worldXZ,cameraPosition.xz));
  float pane=max(u-width,abs(f.y-.52)-.258);
  float glass=1.-smoothstep(-a,a,pane);
  float bars=max(1.-smoothstep(.007,.012+a,u),1.-smoothstep(.008,.015+b,abs(f.y-.623)));
  vec3 trim=vec3(.88,.77,.56);
  vec3 wall=diffuseColor.rgb;
  if(kind==1.)wall*=1.-detailFactor*.28*(1.-smoothstep(0.,.135,fract(f.y*19.)));
  if(kind==2.){
   vec2 courses=vec2(f.x*13.+.5*mod(floor(35.*f.y),2.),35.*f.y);
   wall+=detailFactor*.046*(1.-smoothstep(.03,.13,min(fract(courses.x),fract(courses.y))));
  }
  if(block)wall*=1.-detailFactor*.28*max(step(.985,f.x),step(.979,f.y));
  wall*=.72+.28*smoothstep(.01,.17,f.y);
  vec3 reflection=mix(vec3(.026,.050,.069),vec3(.145,.246,.29),unit*.47+f.y*.51);
  float edge=(1.-smoothstep(.023,.037+a,pane))*(1.-glass);
  float sill=(1.-smoothstep(.013,.023+b,abs(f.y-.21)))*step(u,width+.064);
  float band=block?0.:1.-smoothstep(.008,.033+b,abs(f.y-.91));
  wall=mix(wall,trim,max(.76*edge,max(sill,.49*band)));
  wall=mix(wall,mix(reflection,trim,.65*bars*detailFactor),glass);
  if(block&&mod(cell.x,4.)==2.&&cell.y>0.&&u<.394&&f.y<.34)
    wall=mix(vec3(.091,.10,.118),mix(wall,vec3(.52,.38,.24),.32),step(.038,f.y)*step(f.y,.312));
  diffuseColor.rgb=wall;
 }`)
}
facade.defines={USE_UV:1}
// Growing typed buffers: n is the number of used position (and colour) values.
export class Batch{
 constructor(size=1152){this.n=0;this.starts=[];this.p=new Float32Array(size);this.c=new Float32Array(size);this.u=null}
 grow(){
  for(const key of ['p','c','u'])if(this[key]){
   const old=this[key];this[key]=new Float32Array(old.length*2);this[key].set(old)
  }
 }
 // v is a colour from col()
 face(ax,ay,az,bx,by,bz,cx,cy,cz,v){
  const n=this.n
  if(n+9>this.p.length)this.grow()
  const p=this.p,c=this.c,r=v[0],g=v[1],b=v[2]
  p[n]=ax;p[n+1]=ay;p[n+2]=az;p[n+3]=bx;p[n+4]=by;p[n+5]=bz;p[n+6]=cx;p[n+7]=cy;p[n+8]=cz
  c[n]=c[n+3]=c[n+6]=r;c[n+1]=c[n+4]=c[n+7]=g;c[n+2]=c[n+5]=c[n+8]=b
  this.n=n+9
 }
 tri(a,b,c,k){this.face(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2],col(k))}
 // Texture coordinates of the last triangle. Faces without them stay at zero.
 uv(a,b,c,d,e,f){
  const u=this.u??=new Float32Array(this.p.length/3*2),i=this.n/3*2-6
  u[i]=a;u[i+1]=b;u[i+2]=c;u[i+3]=d;u[i+4]=e;u[i+5]=f
 }
 quad(a,b,c,d,k){this.tri(a,b,c,k);this.tri(a,c,d,k)}
 // The sphere three.js would compute on the first frame, without its per-vertex calls.
 bounds(p,g){
  let x=p[0],y=p[1],z=p[2],X=x,Y=y,Z=z
  for(let i=3;i<p.length;i+=3){
   const u=p[i],v=p[i+1],w=p[i+2]
   if(u<x)x=u;else if(u>X)X=u
   if(v<y)y=v;else if(v>Y)Y=v
   if(w<z)z=w;else if(w>Z)Z=w
  }
  g.boundingBox=new T.Box3(new T.Vector3(x,y,z),new T.Vector3(X,Y,Z))
  x=(x+X)*.5;y=(y+Y)*.5;z=(z+Z)*.5
  let far=0
  for(let i=0;i<p.length;i+=3){const u=x-p[i],v=y-p[i+1],w=z-p[i+2],d=u*u+v*v+w*w;if(d>far)far=d}
  return new T.Sphere(new T.Vector3(x,y,z),Math.sqrt(far))
 }
 // Runs of faces [from,to,from,to...] as a mesh, 24 bytes a vertex instead of 36. The
 // halves of a flat quad share its corners, faces without area are left out. The shader
 // shades by derivatives, only the shadow bias needs the normals: a byte each is enough.
 // Colours are linear, so a byte would spoil the dark ones, and four shorts keep the
 // stride a multiple of 4. Places reach 9 km with layers 1 mm apart and stay floats.
 // 'ends' are places in p, they become numbers of faces drawn before them.
 build(runs,m,ends=[]){
  const {p,c,u}=this,{P,C,N,U,I}=room(runs)
  let v=0,n=0,e=0
  for(let r=0;r<runs.length;r+=2){
   let open=false,px=0,py=0,pz=0
   for(let i=runs[r];i<runs[r+1];i+=9){
    while(i>=ends[e])ends[e++]=n/3
    const bx=p[i+3],by=p[i+4],bz=p[i+5]
    const x=p[i+6]-bx,y=p[i+7]-by,z=p[i+8]-bz,X=p[i]-bx,Y=p[i+1]-by,Z=p[i+2]-bz
    let nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X
    const area=Math.sqrt(nx*nx+ny*ny+nz*nz)
    if(!area){open=false;continue}
    nx/=area;ny/=area;nz/=area
    const j=i/3*2
    // The second half starts at the first corner of the first one and goes on from its last.
    const half=open&&p[i]===p[i-9]&&p[i+1]===p[i-8]&&p[i+2]===p[i-7]&&bx===p[i-3]&&by===p[i-2]&&bz===p[i-1]
     &&Math.abs(nx-px)+Math.abs(ny-py)+Math.abs(nz-pz)<.01&&c[i]===c[i-9]&&c[i+1]===c[i-8]&&c[i+2]===c[i-7]
     &&(!u||u[j]===u[j-6]&&u[j+1]===u[j-5]&&u[j+2]===u[j-2]&&u[j+3]===u[j-1])
    if(half){I[n++]=v-3;I[n++]=v-1}
    const R=c[i]*65535+.5,G=c[i+1]*65535+.5,B=c[i+2]*65535+.5,a=Math.round(nx*127),b=Math.round(ny*127),d=Math.round(nz*127)
    for(let k=half?2:0;k<3;k++){
     const from=i+k*3,q=v*3,w=v*4
     P[q]=p[from];P[q+1]=p[from+1];P[q+2]=p[from+2]
     C[w]=R;C[w+1]=G;C[w+2]=B;C[w+3]=65535
     N[w]=a;N[w+1]=b;N[w+2]=d
     if(u){U[v*2]=u[j+k*2];U[v*2+1]=u[j+k*2+1]}
     I[n++]=v++
    }
    open=!half;px=nx;py=ny;pz=nz
   }
  }
  while(e<ends.length)ends[e++]=n/3
  if(!n)return null
  const g=new T.BufferGeometry(),spot=P.slice(0,v*3)
  g.setAttribute('position',new T.BufferAttribute(spot,3))
  g.setAttribute('color',new T.BufferAttribute(C.slice(0,v*4),4,true))
  g.setAttribute('normal',new T.BufferAttribute(N.slice(0,v*4),4,true))
  if(u)g.setAttribute('uv',new T.BufferAttribute(U.slice(0,v*2),2))
  g.setIndex(new T.BufferAttribute(I.slice(0,n),1))
  g.boundingSphere=this.bounds(spot,g)
  const mesh=new T.Mesh(g,m);mesh.receiveShadow=mesh.castShadow=true;return mesh
 }
 mesh(m=mat,ends){return this.build([0,this.n],m,ends)}
 // Another building or tree begins. It stays whole in meshes(), as planes of one building
 // may coincide, and the order of drawing then has to be the same from every side.
 next(){if(this.starts.at(-1)!==this.n)this.starts.push(this.n)}
 // The same in neighbourhoods. Everything has to be behind some next().
 meshes(m=mat){return neighbourhoods(this.starts,this.p,this.n,0,9).map(runs=>this.build(runs,m)).filter(Boolean)}
}
// Working buffers for Batch.build, as large as its largest mesh so far.
let desk={size:0}
const short=new Uint16Array(65535)
function room(runs){
 let size=0
 for(let i=0;i<runs.length;i+=2)size+=(runs[i+1]-runs[i])/3
 if(size>desk.size)desk={size,P:new Float32Array(size*3),C:new Uint16Array(size*4),N:new Int8Array(size*4),U:new Uint16Array(size*2),I:new Uint32Array(size)}
 return size<short.length?{...desk,I:short}:desk
}
let M=new Batch()
const scrap=new Batch(3000)
function box(x,z,y,w,d,h,k,a=0){
 const u=w/2*cos(a),v=w/2*sin(a),s=-d/2*sin(a),t=d/2*cos(a)
 const b=[[x-u-s,y,z-v-t],[x+u-s,y,z+v-t],[x+u+s,y,z+v+t],[x-u+s,y,z-v+t]],top=b.map(([x,y,z])=>[x,y+h,z])
 for(let i=0;i<4;i++){let j=(i+1)%4;M.quad(b[j],b[i],top[i],top[j],k)}
 M.quad(...top,k)
}
function lathe(x,z,y,points,k,n=12,rot=0,ratio=1){
 const C=[],S=[]
 for(let i=0;i<n;i++){C.push(cos(rot+i*2*PI/n));S.push(sin(rot+i*2*PI/n))}
 for(let q=1;q<points.length;q++){
  const [l,R]=points[q-1],[h,r,color]=points[q],v=col(color||k),b=y+l,t=y+h
  for(let i=0;i<n;i++){
   const j=(i+1)%n
   const X=x+r*C[j],Z=z+r*S[j]*ratio,u=x+R*C[i],w=z+R*S[i]*ratio
   M.face(x+r*C[i],t,z+r*S[i]*ratio,X,t,Z,x+R*C[j],b,z+R*S[j]*ratio,v)
   M.face(x+r*C[i],t,z+r*S[i]*ratio,x+R*C[j],b,z+R*S[j]*ratio,u,b,w,v)
  }
 }
}
const cyl=(x,z,y,r,h,k,n=12)=>lathe(x,z,y,[[0,r],[h,r],[h,0]],k,n)
function line(x,z,X,Z,y,w,h,k){box((x+X)/2,(z+Z)/2,y,Math.hypot(X-x,Z-z),w,h,k,Math.atan2(Z-z,X-x))}
function cross(x,z,y,s){
 cyl(x,z,y,.29*s,4*s,gold,8)
 box(x,z,y+2.35*s,.37*s,2.7*s,.37*s,gold);box(x,z,y+3.42*s,.34*s,1.44*s,.32*s,gold)
 box(x,z,y+1*s,.4*s,1.55*s,.31*s,gold)
}
function dome(x,z,y,r,metal=green){
 lathe(x,z,y,[[0,r*.62],[.11*r,r*.81],[.36*r,r*.98],[.61*r,r],[.91*r,r*.89],[1.24*r,r*.56],[1.52*r,r*.22],[1.92*r,.24]],metal,24)
 lathe(x,z,y+r*1.86,[[0,.2],[.12*r,.17*r],[.22*r,.15*r],[.3*r,.03*r]],gold)
 cross(x,z,y+r*2.08,r*.22)
}
function arch(x,z,y,w,h,ang,k=dark){
 const r=w/2
 const p=(u,v)=>[x-u*sin(ang),y+v,z+u*cos(ang)]
 M.quad(p(-r,0),p(r,0),p(r,h-r),p(-r,h-r),k)
 for(let i=0;i<9;i++)M.tri(p(0,h-r),p(r*cos(i*PI/9),h-r+r*sin(i*PI/9)),p(r*cos((i+1)*PI/9),h-r+r*sin((i+1)*PI/9)),k)
}
function drum(x,z,y,r,h,n=12){
 cyl(x,z,y,r,h,wall,24);cyl(x,z,y,r*1.09,.45,trim,24);cyl(x,z,y+h-1,r*1.13,1.1,trim,24);cyl(x,z,y+h-1.6,r*1.09,.33,sand,24)
 for(let i=0;i<n;i++){
 let a=i*PI*2/n
 arch(x+cos(a)*(r+.04),z+sin(a)*(r+.04),y+.9,r*.38,h-3,a,blue)
 cyl(x+cos(a+PI/n)*r,z+sin(a+PI/n)*r,y+.5,.24,h-1,trim,6)
 }
}
function church(x,z,base,scale){
 const s=scale
 for(let [y,r,h,k] of [[0,16,2,sand],[2,15,9,wall],[10,15.7,1.6,trim],[11.6,15,17,wall],[28.6,15.9,1,trim],[29.6,15,.8,sand],[30.4,15.9,1.3,trim],[31.7,15.3,1.3,green]])box(x,z,base+y*s,2*r*s,2*r*s,h*s,k)
 for(let j=0;j<4;j++){
  const a=j*PI/2
  function loc(u,v){return [x+s*(cos(a)*v-sin(a)*u),z+s*(sin(a)*v+cos(a)*u)]}
  for(let u of [-14.45,-13.1,-5.7,-4.5,4.5,5.7,13.1,14.45]){
    cyl(...loc(u,15.1),base+s*2,s*.6,26*s,trim,8)
    for(let y of [2,8,12,25,27])box(...loc(u,15.25),base+y*s,1.6*s,1.6*s,.9*s,sand)
  }
  for(let u of [-9.3,0,9.3]){
    for(let [bot,h,w] of [[2.3,6,3.8],[13,9,3.7],[23.8,3.4,3.4]]){
     arch(...loc(u,15.05),base+s*(bot-.4),s*(w+1.6),s*(h+1.45),a,sand)
     arch(...loc(u,15.12),base+s*(bot-.12),s*(w+.87),s*(h+.8),a,trim)
     arch(...loc(u,15.17),base+s*bot,s*w,s*h,a,blue)
     box(...loc(u,15.24),base+bot*s,.19*s,.21*s,h*s,trim,a)
     box(...loc(u,15.27),base+(bot+.6*h)*s,.2*s,w*s,.24*s,trim,a)
     box(...loc(u,15.38),base+s*(bot-.4),s*1.1,s*(w+1.7),.58*s,trim,a)
    }
    arch(...loc(u,15),base+28*s,s*8.6,s*6.8,a,trim);arch(...loc(u,15.1),base+29.7*s,s*6.8,s*4.4,a,green)
  }
 }
 const R=s===1?3:5
 for(let u of (s===1?[-12,-6,0,6,12]:[-10,0,10])){
  const X=x+14.7*s,Z=z+u*s
  cyl(X,Z,base,R*s,s*24,wall,16)
  for(let j of [9,20,23])cyl(X,Z,base+j*s,(R+.26)*s,.85*s,trim,16)
  for(let k=-1;k<=1;k++)for(let y of [2,12]){
   const a=k*.85
   arch(X+(R+.04)*s*cos(a),Z+(R+.04)*s*sin(a),base+y*s,1.81*s,6*s,a,sand)
   arch(X+(R+.09)*s*cos(a),Z+(R+.09)*s*sin(a),base+(y+.27)*s,1.33*s,5.37*s,a,blue)
  }
  lathe(X,Z,base+24*s,[[0,(R+.38)*s],[3*s,.82*R*s],[5*s,.1]],roof,16)
 }
 for(let u of [-9,9])for(let v of [-9,9]){
  drum(x+u*s,z+v*s,base+33*s,3.75*s,10*s,8);dome(x+u*s,z+v*s,base+43*s,4.65*s)
 }
 const top=s===1?53:47
 drum(x,z,base+33*s,5.7*s,(top-33)*s)
 dome(x,z,base+top*s,(s===1?7.4:6.6)*s)
}
function clock(x,z,y,a,r){
 function disc(rad,k,t){
  const pt=(u,v)=>[x+t*cos(a)-u*sin(a),y+v,z+t*sin(a)+u*cos(a)]
  for(let i=0;i<32;i++)M.tri(pt(0,0),pt(rad*cos(i*PI/16),rad*sin(i*PI/16)),pt(rad*cos((i+1)*PI/16),rad*sin((i+1)*PI/16)),k)
 }
 disc(r*1.15,gold,.04);disc(r,dark,.08)
 for(let i=0;i<12;i++){
 let u=sin(i*PI/6)*r*.82;box(x-u*sin(a)+.11*cos(a),z+u*cos(a)+.11*sin(a),y+r*.82*cos(i*PI/6),.14,.11,.21,trim,a)
 }
 box(x+.16*cos(a),z+.16*sin(a),y,.09,.13,r*.78,trim,a)
 box(x+.16*cos(a)-.3*r*sin(a),z+.16*sin(a)+.3*r*cos(a),y,.1,r*.67,.13,trim,a)
}
// The masonry above the opening is a barrel vault with an actual soffit.
// Local u runs across the opening, v along the passage.
function vault(x,z,a,base,w,rise,top,depth){
 const pt=(u,v,h)=>[x+v*cos(a)-u*sin(a),base+h,z+v*sin(a)+u*cos(a)]
 const r=w/2,d=depth/2
 const arc=(i,v,e=0)=>pt((r+e)*cos(i*PI/18),v,rise+(r+e)*sin(i*PI/18))
 for(let i=0;i<18;i++){
  M.quad(arc(i,-d),arc(i,d),arc(i+1,d),arc(i+1,-d),0xdaaf87)
  for(const s of [-1,1]){
   const v=d*s
   M.quad(arc(i,v),arc(i+1,v),pt(r*cos((i+1)*PI/18),v,top),pt(r*cos(i*PI/18),v,top),wall)
   for(const [e,E,p,k] of [[0,.22,.025,trim],[.22,.47,.045,sand],[.47,.65,.065,trim]])
    M.quad(arc(i,v+s*p,e),arc(i+1,v+s*p,e),arc(i+1,v+s*p,E),arc(i,v+s*p,E),k)
  }
 }
}
function bell(x,z,year){
 if(year>=1765&&year<1813)return
 const start=M.n,ornate=year>=1910,chapel=year<1710,bronze=0x9b6946
 const width=chapel?8:ornate?22:21,height=chapel?14:ornate?17:15
 const bays=ornate?[[-13,2.1,3.8],[0,4,5.25],[13,2.1,3.8]]:[[0,3.75,4.7]]
 for(const [u,r,rise] of bays){
  const center=u===0,d=center?width:13,h=center?height:11
  vault(x,z+u,0,0,r*2,rise,h,d)
  for(const sign of [-1,1]){
   const span=(center?(chapel?11.5:width/2):4.5)-r
   box(x,z+u+sign*(r+span/2),0,d,span,h,wall)
   for(const side of [-1,1]){
    let X=x+side*d/2,Z=z+u+sign*(r+.32)
    box(X,Z,0,.29,.62,rise,trim)
    for(const y of [.34,rise-.26])box(X,Z,y,.69,.97,.32,sand)
    if(!center)continue
    for(const e of (chapel?[6.6]:[r+1.23,d/2-2,d/2-.65])){
     const Z=z+sign*e
     cyl(X,Z,.51,.51,h-2.6,trim,10)
     for(const y of [.4,2.3,rise,h-4,h-3])box(X,Z,y,.98,1.31,.45,sand)
    }
    const mid=z+sign*(chapel?8.6:7.11)
    for(const y of [1,h-8]){
     arch(X+side*.04,mid,y,2.55,4.1,0,sand)
     arch(X+side*.08,mid,y+.13,2.07,3.68,0,trim)
     arch(X+side*.12,mid,y+.25,1.61,3.23,0,blue)
     box(X+side*.15,mid,y+.25,.13,.11,3.18,trim)
     box(X+side*.15,mid,y+2.55,.14,1.62,.12,trim)
    }
    arch(X+side*.05,z,h-6.47,3.6,4.08,0,sand)
    arch(X+side*.11,z,h-6.25,2.95,3.54,0,year>=1930&&year<1991?wall:0x674338)
   }
  }
  if(!center){
   box(x,z+u,h-.63,d+.85,9,.63,trim)
   lathe(x,z+u,h,[[0,9.7],[3,.22]],roof,4,PI/4,.7)
  }
 }
 if(chapel){
  box(x,z,14,9,24,1,roof)
  if(year>=1636)dome(x,z,15,2.7)
  else lathe(x,z,15,[[0,8],[9,.19]],roof,4,PI/4,2)
  return
 }
 const tiers=ornate?[[0,22,17],[17,17.4,14],[31,14,13],[44,11,11]]:[[0,21,15],[15,15,13],[28,11,11]]
 for(const [bot,w,h] of tiers){
  const r=w/2,opening=w*.46,b=(w-opening)/2
  for(const [offset,extra,H,k] of [[h-2.45,.7,.42,sand],[h-2.03,1.4,.74,trim],[h-1.29,2.1,.78,trim],[h-.51,2.55,.51,roof]])
   box(x,z,bot+offset,w+extra,w+extra,H,k)
  if(bot){
   for(const i of [-1,1])for(const j of [-1,1])box(x+i*(r-b/2),z+j*(r-b/2),bot,b,b,h-2.4,wall)
   if(year<1930||year>=1991){
    const R=opening*.24,y=bot+h*.31
    box(x,z,y+R*1.89,w*.8,.54,.5,0x523c30)
    lathe(x,z,y,[[0,R],[.15*R,R],[.26*R,.84*R],[1.41*R,.58*R],[1.62*R,.36*R],[1.8*R,.1]],bronze,20)
    cyl(x,z,y-.55,.09,1,bronze)
    cyl(x,z,y-.55,.26,.27,bronze)
   }
  }
  for(let q=0;q<4;q++){
   const a=q*PI/2
   const pt=(u,v)=>[x+v*cos(a)-u*sin(a),z+v*sin(a)+u*cos(a)]
   if(bot){
    vault(...pt(0,r-b/2),a,bot,opening,h-2.9-opening/2,h-2.43,b)
    for(const y of [.05,1.24])box(...pt(0,r+.39),bot+y,1.01,opening+1,.16,sand,a)
    for(let i=-6;i<=6;i++)cyl(...pt(i*opening/13,r+.54),bot+.16,.084,1.11,trim,6)
   }
   for(const u of [-.9,-.65,.65,.9]){
    if(bot||q%2){
     cyl(...pt(u*r,r+.12),bot+.5,r*.069,h-2.8,trim,8)
     for(const j of [.1,1,h-4.1,h-3.23])box(...pt(u*r,r+.19),bot+j,r*.19,r*.19,.68,sand,a)
    }
    if(Math.abs(u)===.9)lathe(...pt(u*r,r),bot+h,[[0,.81],[1.1,.72],[2.65,.08]],trim,6)
   }
   for(let j=-7;j<=7;j++)box(...pt(r*j/7.6,r+.37),bot+h-2.82,.81,w/35,.44,trim,a)
  }
 }
 if(year<1765){
  box(x,z,39,9.21,9.21,5.21,wall)
  for(let j=0;j<4;j++)clock(x+4.622*cos(j*PI/2),z+4.622*sin(j*PI/2),41.63,j*PI/2,1.94)
  lathe(x,z,44.21,[[0,7],[1,7],[9,1.295]],green,8);dome(x,z,53.21,3.29)
 }else if(!ornate){
  lathe(x,z,39,[[0,6.1],[1,6.1],[4,2.4],[5,1.9]],roof,12)
  cyl(x,z,44,1.55,3.8,wall);dome(x,z,47.8,1.76)
 }else{
  box(x,z,55,9.4,9.4,6,wall)
  if(year>=1912)for(let j=0;j<4;j++)clock(x+4.71*cos(j*PI/2),z+4.71*sin(j*PI/2),58,j*PI/2,2.1)
  lathe(x,z,61,[[0,7],[1,6.2],[3,4.7],[5,4],[6,3],[7,2.6],[7.3,3,gold],[8,2.4],[11,.75],[12,.5,gold]],green,8,PI/8)
  if(year<1930||year>=1990)cross(x,z,73,1.75)
 }
 // Keep the foot fixed. The displacement of the earlier belfry is illustrative.
 const lean=ornate?.52/Math.sqrt(2)/80:year>=1890?.97/53:0
 for(let i=start;lean&&i<M.n;i+=3){
  M.p[i]+=M.p[i+1]*lean
  if(ornate)M.p[i+2]+=M.p[i+1]*lean
 }
}
export function landmark(which,year){
 const prev=M;M=new Batch()
 if(which==='church')church(0,0,0,1)
 else bell(0,0,year)
 const obj=M.mesh()
 M=prev
 return obj
}
// Lost churches, courts and enclosures of the White Town, see whitetown.js.
export function town(year,lots){
 const prev=M;M=new Batch()
 const g={box,line,lathe,arch,vault,cross,tri:(...a)=>M.tri(...a),quad:(...a)=>M.quad(...a),next:()=>M.next()}
 buildTown(g,year,lots)
 buildOldTown(g,year)
 const parts=M.meshes()
 M=prev
 return parts
}
function outworks(d){
 // A low earthwork. Broken traces on the 1744 sheet are left unconnected.
 for(const path of d.outer)for(let i=1;i<path.length;i++){
  M.next()
  const [x,z]=path[i-1],[X,Z]=path[i],a=Math.atan2(Z-z,X-x),u=-sin(a),v=cos(a)
  const levels=[[-9,-.15],[-2,2.7],[2,2.7],[9,-.15]]
  for(let q=1;q<levels.length;q++){
   const p=(x,z,[r,h])=>[x+u*r,h,z+v*r]
   M.quad(p(x,z,levels[q-1]),p(x,z,levels[q]),p(X,Z,levels[q]),p(X,Z,levels[q-1]),[0,0x927145,0xb7a063,0x987749][q])
  }
 }
 if(d.yardHere)for(const [x,z,w,h] of stores){
  M.next()
  const a=-.05
  box(x,z,0,w,h,4.2,0xa87246,a)
  const at=(s,t)=>[x+cos(a)*s-sin(a)*t,t?4.12:6.25,z+sin(a)*s+cos(a)*t]
  for(const i of [-1,1]){
   const u=(w+1)*.5,v=(h+1)*.5
   M.quad(at(-u,0),at(u,0),at(u,v*i),at(-u,v*i),i===1?0x76513a:0x674537)
   M.tri(at(w*i*.5,-v),at(w*i*.5,0),at(w*i*.5,v),0xa87246)
  }
  for(let t=-w*.41;t<w*.46;t+=13)box(x+t,z-.05*t,0,3.8,h+.1,3.2,0x513a2c,a)
 }
 const seen=new Set()
 for(const {a:start,b:end,type,start:b,end:l} of d.enclosure){
  M.next()
  const [x,z]=start,[X,Z,G]=end
  const a=Math.atan2(Z-z,X-x),u=cos(a),v=sin(a)
  if(type==='pale'){
   line(x+u*b,z+v*b,x+l*u,z+l*v,0,.4,2.33,0x926142)
   for(let i=b;i<l;i+=1.48)box(x+u*i,z+v*i,.03,.35,.47,2.66+.23*sin(i*3),0x6d4935,a)
   for(const h of [.72,1.97])line(x+u*b,z+v*b,x+l*u,z+l*v,h,.61,.16,0x69402b)
   continue
  }
  if(type==='ruin'){
   for(let i=b;i<l;i+=5){
    const t=Math.min(l,i+5),height=1.6+1.1*(1+sin(i*.18+x))+.53*cos(i*2)
    line(x+u*i,z+v*i,x+u*t,z+v*t,0,3.41,height,0xcfa77a)
    box(x+u*i,z+v*i,.02,3.61,4.21,.64,0xa9785b,a)
   }
   for(const pt of [start,end])if(pt[2]!==2&&!core.includes(pt)&&belt.includes(pt)&&!seen.has(pt)){
    seen.add(pt)
    if(pt[2]===1){
     for(const s of [-1,1])box(pt[0]+u*s*5,pt[1]+v*s*5,0,3.53,10,7.4,0xcda478,a)
     vault(pt[0],pt[1],a+PI/2,0,6.6,3.4,7.4,10)
    }else box(pt[0],pt[1],0,9,10,6,0xcba078,a)
   }
   continue
  }
  const granary=type==='yard',height=granary?4.8:6.7
  for(const [h,w,r,k] of [[0,3.7,height,0xf2d5a5],[0,4,.9,shade],[height-.15,4.1,.63,trim]])
   line(x+u*b,z+v*b,x+l*u,z+l*v,h,w,r,k)
  for(let i=b+1.6;i<l;i+=3.75){
   box(x+u*i,z+v*i,height+.45,2.31,3.45,1.44,wall,a)
   if(i%9<3.75)box(x+u*i,z+v*i,height*.56,.46,3.83,1.44,blue,a)
  }
  if(core.includes(end)||G===2||granary&&!G)continue
  if(G===1){
   for(let side of [-1,1])box(X+side*5*u,Z+side*5*v,0,3.51,12,7,wall,a)
   vault(X,Z,a+PI/2,0,6.5,3.31,7,12)
   box(X,Z,6.95,13.4,12,8.05,wall,a)
   for(let h of [6.9,13.2,14.7])box(X,Z,h,14.16,12.69,.55,trim,a)
   for(let i of [-4,0,4])box(X+i*u,Z+i*v,9.3,.96,12.3,2.65,blue,a)
   lathe(X,Z,15,[[0,10.7],[1,10.2],[11,.38]],0x684431,4,a+PI/4)
   cyl(X,Z,26,.17,2.4,gold,6)
  }else{
   lathe(X,Z,0,[[0,6.9],[1,6.8],[10,6],[11,7],[12,7],[12,0]],wall,8)
   lathe(X,Z,12,[[0,7.3],[1,7.3],[9,.23]],0x74503a,8)
   for(let i=0;i<8;i++){const f=(i+.5)*PI/4;box(X+5.88*cos(f),Z+5.88*sin(f),6.2,.39,.69,2.17,blue,f)}
  }
 }
}
// The northern gate has a through-passage. The 1737 drawing described by
// Vorobyev has two extra walks which had been bricked up by the 19th century.
function nikolsky(x,z,y){
 const a=nikAngle,pt=(s,t)=>[x+cos(a)*s-sin(a)*t,z+sin(a)*s+cos(a)*t]
 const put=(s,t,b,w,d,h,k)=>box(...pt(s,t),b,w,d,h,k,a)
 const small=y<1738,W=small?12:21,D=small?10:12,open=y>=1738&&y<1800
 const bays=open?[[-7.1,1.56,2.5],[0,3.15,3.68],[7.1,1.56,2.5]]:[[0,small?2.54:3.15,3.68]]
 let l=-W/2
 for(const [s,r,h] of bays){
  put((s-r+l)/2,0,0,s-r-l,D,8.4,wall)
  vault(...pt(s,0),a+PI/2,0,r*2,h,8.4,D)
  l=s+r
  for(const t of [-1,1])for(const q of [-1,1])put(s+q*(r+.34),t*(D/2+.11),0,.62,.47,h,trim)
 }
 put((l+W/2)/2,0,0,W/2-l,D,8.4,wall)
 for(const [b,r,h,k] of [[7.52,.47,.23,sand],[7.83,.87,.41,trim],[8.24,1.12,.32,roof]])put(0,0,b,W+r,D+r,h,k)
 if(!small){
  for(const t of open?[-1,1]:[-1])for(let i=-5;i<=5;i++)put(i*1.94,t*5.46,8.52,.36,.35,2.96,trim)
  for(const t of [-1,1])put(0,t*5.46,8.53,W,.32,.94,wall)
  for(const t of open?[-1,1]:[-1])put(0,t*5.14,11.44,W,2.21,.26,roof)
 }
 put(0,0,8.5,small?8:11,8.63,7.44,wall)
 for(const side of [-1,1]){
  const dir=a+side*PI/2
  for(let j of [-3,0,3]){
   arch(...pt(j,side*4.33),11.66,1.74,3.22,dir,sand)
   arch(...pt(j,side*4.37),11.82,1.19,2.77,dir,blue)
   put(j,side*4.4,11.74,.073,.12,2.52,trim)
  }
 }
 put(0,0,15.57,small?9:12,9.5,.57,trim)
 lathe(x,z,16.14,[[0,small?6.92:8.03],[2.67,1.5]],roof,4,a+PI/4,.9)
 cyl(x,z,18,1.84,2.98,trim,16);dome(x,z,20.86,2.21)
 if(y>=1900){
  put(-7.42,0,8.52,4.26,7.91,5.55,wall);put(-7.42,0,14.05,4.77,8.33,.47,roof)
  for(const t of [-1,1]){
   const [u,v]=pt(-7.53,t*2.83)
   cyl(u,v,14.5,.66,1.66,trim);dome(u,v,16.1,.82)
   for(let i=0;i<3;i++)arch(...pt(-9.58,t*(i+.54)),13.13,1.19,1.83,a+PI,sand)
  }
  if(y<1958){
   put(-7.56,7.41,.03,4.2,3.1,8.49,wall)
   for(let i=0;i<43;i++)put(-7.56,9.12+i*.333,0,2.87,.34,8.52-.194*i,i%2?trim:wall)
  }
 }
}
// The flagstaff pavilion and later fire lookout occupied the same location
// as the Red Gate until restoration in 1958–1966.
function pavilion(x,z,type){
 const fire=type==='watch'
 lathe(x,z,0,[[0,9.2],[1,9.1],[1.22,8.3],[9.1,8.29],[9.26,8.73],[9.66,8.66],[9.66,0]],wall,24)
 if(type==='base')return
 cyl(x,z,9.64,7.01,4.35,sand,24)
 for(let i=0;i<12;i++){
  const a=2*PI*i/12
  const p=r=>[x+r*cos(a),z+r*sin(a)]
  arch(...p(6.99),10,1.58,2.85,a,blue)
  box(...p(8.27),5.6,.24,.31,1.29,dark,a)
 }
 cyl(x,z,13.83,7.36,.63,trim,24)
 if(!fire){
  lathe(x,z,14.4,[[0,7.4],[2.87,.63]],0x714332,24);cyl(x,z,17.2,.15,9,shade,8);return
 }
 lathe(x,z,14.45,[[0,7.16],[2.52,3.44],[2.64,3.44],[11,2.19]],0x99583e,12)
 cyl(x,z,25.39,3.41,.41,shade,16)
 for(let i=0;i<12;i++){
  const a=2*PI*i/12
  box(x+3.26*cos(a),z+3.26*sin(a),25.73,.11,.11,1.21,dark,a)
  box(x+2.01*cos(a),z+2.01*sin(a),25.78,.2,.13,2.42,shade,a)
 }
 lathe(x,z,26.98,[[0,3.38],[.13,3.38]],dark,16)
 lathe(x,z,28.09,[[0,2.92],[2.91,.16]],0x5c4234,12)
 cyl(x,z,30.94,.09,3.6,dark,8)
}
// Fixed tower centres, dimensions to the merlons, four or five crenels per side.
function blindTower(x,z,id,year){
 const old=id===5&&year<1843,crimea=id===0,grain=id===6,weak=old&&year>=1791
 const w=crimea?12.8:grain?9.3:old?14:8.4,d=crimea?13.2:grain?9.4:w
 const H=crimea?17:grain?12.7:old?15.6:15,n=crimea||old?5:4,h=H-1.72,start=M.n
 box(x,z,0,w,d,h,wall)
 for(const [b,r,t,k] of [[.06,.5,.98,sand],[h*.37,.34,.19,trim],[h-1.32,.64,.29,sand],[h-.45,.47,.45,trim]])box(x,z,b,w+r,d+r,t,k)
 if(!old&&!grain&&!crimea)for(const b of [4,8,11])box(x,z,b,w+.37,d+.37,.19,sand)
 for(let j=0;j<4;j++){
  const a=j*PI/2,r=(j%2?d:w)*.5,l=j%2?w:d
  const p=(u,v)=>[x+cos(a)*v-sin(a)*u,z+sin(a)*v+cos(a)*u]
  if(grain&&year>=1893&&year<1958&&j%2)for(let s of [-1,1])box(...p(s*2.88,r+.47),0,1.04,1.18,3.54,wall,a)
  if(!weak)for(let i=0;i<n;i++){
   const u=(l-1.26)*(i/(n-1)-.5)
   box(...p(u,r-.56),h,1.26,1.39,1.72,trim,a)
   if(i>0&&i<n-1)box(...p(u,r+.07),h+.35,.09,.21,.7,blue,a)
   if(crimea&&(year<1750||year>=1958))box(...p(u,r+.076),h-.96,.15,1.67,.43,0x38727f,a)
  }
  const holes=crimea?[[2.15,0],[6.3,-2.61],[6.3,2.61],[10.23,-3.39],[10.23,3.39]]:
    grain?[[3.64,0],[7.25,-2.41],...(j===1?[[7.25,2.41]]:[])]:[[2.56,0],[7.53,-2.32],[7.53,2.32]]
  for(const [y,u] of holes){
   arch(...p(u,r+.07),y,1.14,1.71,a,shade)
   arch(...p(u,r+.108),y+.24,.49,1.05,a,dark)
  }
 }
 // The tents of the Crimean and the Zhitnaya towers were rebuilt first: in scaffolding
 // on https://pastvu.com/p/362700 (1957), finished on 836658 and 836655 (1958-1960).
 if((year<1760||year>=1974)&&(grain||old||crimea)||year>=1958&&(grain||crimea)){
  const r=w*.79
  lathe(x,z,H,[[0,r],[.3,r],[w*.73,r*.23]],year<1760?0x76513a:roof,4,PI/4)
  lathe(x,z,H+w*.73,[[0,r*.225],[1.24,r*.23],[1.26,r*.32],[3.91,.094]],year<1760?0x684431:green,4,PI/4)
 }
 if(crimea)for(let i=start;i<M.n;i+=3)M.p[i]-=.411*(M.p[i+2]-z)
}
function easternShops(year){
 // The stalls touching the curtain are independent of the later trading rows.
 if(year<1790||year>1838)return
 const a=Math.atan2(331,-40)
 for(let i=-16;i<=15;i++){
  if(i>=-2&&i<=1||year>=1813&&i>=-3&&i<=2||year>=1835&&i< -8)continue
  M.next()
  const t=(i+.5)*9.44,x=200+t*cos(a),z=36+t*sin(a)
  const p=(s,d)=>[x+s*cos(a)+d*sin(a),z+s*sin(a)-d*cos(a)]
  box(...p(0,6.53),0,9.43,8.48,6.47,i%3===0?0xc99265:0xceae7d,a)
  box(...p(0,6.54),6.47,9.44,9.16,.64,0x805645,a)
  box(...p(0,6.54),7.1,9.44,6.92,.68,0x885735,a)
  for(const s of [-2.7,0,2.7]){
   arch(...p(s,10.8),.07,2.25,3.01,a-PI/2,0x553826)
   box(...p(s,10.81),4.13,1.56,.09,1.63,trim,a)
   box(...p(s,10.89),4.21,1.3,.09,1.45,blue,a)
  }
 }
}
// Museum dimensions refer to the tip of the merlons, not the top of the tent.
// Fifteen embrasures and four faces with five merlons each. Distribution by
// register, and the skew of the footprint, are schematic.
function artillery(x,z,year,teeth){
 const start=M.n
 box(x,z,0,12.7,12.3,14,wall)
 for(const [y,extra,H,k] of [[0,.66,1.52,sand],[1.5,.51,.28,trim],[5.3,.24,.14,sand],[9.1,.3,.28,sand],[9.4,.49,.21,trim],[12.9,.45,.4,sand],[13.31,.69,.32,trim],[13.64,.35,.36,wall]])box(x,z,y,12.7+extra,12.3+extra,H,k)
 for(let q=0;q<4;q++){
  const a=q*PI/2,r=q%2?6.15:6.35,w=q%2?12.7:12.3
  const p=(u,v)=>[x+cos(a)*v-sin(a)*u,z+sin(a)*v+cos(a)*u]
  if(year>=1893&&year<1958)for(const s of [-1,1]){
   const u=s*(w/2-1.63)
   for(let j=0;j<3;j++)box(...p(u,r+.57-.15*j),j*1.41,1.19-.26*j,1.67,1.45,wall,a)
  }
  for(let i=0;i<teeth;i++){
   if(year>=1737&&year<1791&&q===3&&i===1)continue
   const u=(i-2)*(w-1.6)/4
   box(...p(u,r-.71),14,1.43,1.62,1.88,trim,a)
   box(...p(u,r-.71),15.88,1.58,1.74,.12,sand,a)
   if((year<1791||year>=1958)&&i>0&&i<4)box(...p(u,r+.017),14.45,.12,.19,.81,dark,a)
   if(year<1737||year>=1958)box(...p(u,r+.018),13.1,.71,1.59,.23,0x38717f,a)
  }
  for(const [y,u] of [[2.24,0],[6.19,.24],[10.49,-2.81],[10.49,2.81]]){
   if(q===1&&y===2.24)continue
   arch(...p(u,r+.014),y,1.23,1.87,a,sand)
   arch(...p(u,r+.04),y+.061,.92,1.63,a,0xae9177)
   arch(...p(u,r+.069),y+.19,.41,1.16,a,dark)
   box(...p(u,r+.09),y-.07,.4,1.57,.156,trim,a)
  }
 }
 if(year>=1893&&year<1958)lathe(x,z,14,[[0,7.77],[1.24,.1]],0x625754,4,PI/4)
 if(year<1737||year>=1974){
  const k=year<1737?0x795338:0x426762
  lathe(x,z,16,[[0,10.48],[.35,10.39],[8.49,3.32],[8.68,3.55],[8.9,3.53],[9.84,2.66]],k,4,PI/4)
  for(const i of [-1,1])for(const j of [-1,1])box(x+i*1.72,z+j*1.72,25.72,.35,.35,1.67,shade)
  lathe(x,z,27.28,[[0,4.12],[.36,3.91],[3.73,.09]],k,4,PI/4)
  cyl(x,z,30.99,.084,2.17,gold,6)
 }
 for(let i=start;i<M.n;i+=3)M.p[i]-=.117*(M.p[i+2]-z)
}
// The town water tower inside the east wall, north of the gate. Photographed in 1926-1929,
// 1949 and 1958: https://pastvu.com/p/1252629, 467215, 161798. The place comes from the
// bearings of two of them, to 10-15 m, the sizes to about 20 %. Neither the year it was
// built nor the year it went is known, so it is drawn for the years of the pictures.
export const waterTower={x:193,z:-12,from:1926,to:1962}
function reservoir(year){
 const {x,z,from,to}=waterTower
 if(year<from||year>to)return
 M.next()
 const a=.12,shaft=year<1940?0x9a5f4a:0xd9d2c3,tank=year<1958?0x7f6a52:0xd6d0c4
 box(x,z,0,10,10,19.6,shaft,a);box(x,z,19.6,13,13,1.5,0xb7ae9e,a)
 box(x,z,21.1,11.6,11.6,11,tank,a);box(x,z,32.1,12.6,12.6,.5,0x55504b,a)
 for(let j=0;j<4;j++){
  const b=a+j*PI/2,p=(u,v)=>[x+u*cos(b)-v*sin(b),z+u*sin(b)+v*cos(b)]
  for(const y of [5,10,15])for(const s of [-.7,.7])box(...p(s,5.03),y,.5,.12,1.7,dark,b)
 }
}
export function kremlin(year){
 const prev=M
 M=new Batch(720000)
 const d=defensesAt(year),wooden=d.wood
 outworks(d)
 easternShops(year);reservoir(year)
 if(year>=1710&&year<1777){
  // Trading courts and outskirts, separately from the military enclosure.
  for(let [x,z] of [[653,-35]]){
   M.next()
   for(let side of [-1,1]){
    for(let [u,v,w,d] of [[x,z+side*23,62,11],[x+side*26,z,10,37]]){
     box(u,v,0,w,d,7,wall);box(u,v,7,w+1,d+1,1.27,0x864e32)
    }
    for(let k=-4;k<=4;k++)arch(x+k*6.66,z+side*28.62,.1,4.87,5.66,PI/2,0x70412a)
   }
  }
 }
 for(const {a:[x,z],b:[X,Z]} of d.curtain){
  M.next()
  const to=Math.hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x),h=wooden?6:9.2
  const span=(y,w,h,k)=>line(x,z,X,Z,y,w,h,k)
  span(0,4,h,wooden?0x845236:wall)
  span(h-1,4.4,1,wooden?0x583b30:trim)
  for(let i=1;i<to-.5;i+=wooden?1.5:3.3){
   let u=x+i*cos(a),v=z+i*sin(a)
   if(wooden){box(u,v,0,1.1,4.3,h+.35,0x96653d,a);continue}
   box(u,v,h,2.05,3.96,1.21,trim,a)
   for(const dir of [-1,1]){
    const p=(s,w,y)=>[u+dir*s*cos(a)-w*sin(a),h+y,v+dir*s*sin(a)+w*cos(a)]
    for(const w of [-1.98,1.98])M.tri(p(0,w,1.21),p(1.025,w,1.21),p(1.025,w,1.93),trim)
    M.quad(p(0,-1.98,1.21),p(0,1.98,1.21),p(1.025,1.98,1.93),p(1.025,-1.98,1.93),trim)
    M.quad(p(1.025,-1.98,1.21),p(1.025,1.98,1.21),p(1.025,1.98,1.93),p(1.025,-1.98,1.93),trim)
   }
   if(i%2<1){
    box(u,v,5,.46,4.09,1.48,shade,a)
    box(u,v,h+.22,.19,4.031,.54,dark,a)
   }else if(i%13<6.6)box(u,v,1.4,.85,4.12,1.01,shade,a)
   if(i%7<3.3)arch(u-2.05*sin(a),v+2.05*cos(a),.2,4.8,6.2,a+PI/2,0xd4b89c)
  }
 }
 for(const {i:id,p:[x,z],type} of d.towers){
  if(id===4)continue
  M.next()
  if(!wooden){
   if(id===3){artillery(x,z,year,d.artTeeth);continue}
   if(id===2){nikolsky(x,z,year);continue}
   if(id!==1){blindTower(x,z,id,year);continue}
   if(type!=='red'){pavilion(x,z,type);continue}
  }
  const n=wooden?4:12,r=wooden?6:10,h=wooden?9:14.5
  const angle=PI/n
  lathe(x,z,0,[[0,r*1.1],[2,r],[h-2,r],[h-1,r*1.12],[h,r*1.12],[h,0]],wooden?0xa4764c:wall,n,angle)
  for(let y of [h-2,h-.3])lathe(x,z,y,[[0,r*1.15],[.5,r*1.15]],wooden?0x654b36:trim,n,angle)
  for(let i=0;i<n;i++)for(let j of (n===4?[-2.8,0,2.8]:[0]))for(let q of [.39,.73]){
   let a=i*2*PI/n,t=r*cos(angle)+.07
   box(x+cos(a)*t-sin(a)*j,z+sin(a)*t+cos(a)*j,h*q,.2,.77,1.9,blue,a)
  }
  if(!wooden)for(let i=0;i<12;i++){
   const f=i*PI/6
   box(x+9.84*cos(f),z+9.84*sin(f),h-1.5,1.68,2.1,1.43,trim,f)
  }
  {
   lathe(x,z,h,[[0,r*1.28],[.6,r*1.29],[r*.7,r*.58],[r*1.95,.28]],wooden?0x693c28:roof,n,angle)
   cyl(x,z,h+r*1.94,.18,2.8,gold,6)
  }
 }
 M.next()
 if(!wooden)bell(200,36,year)
 else{
  box(200,36,6.14,9,16,5.48,0xb88454)
  lathe(200,36,11.62,[[0,7.511],[7,.18]],0x68442d,4,PI/4,1.55)
 }
 M.next()
 if(year>=1710)church(...CATHEDRAL,0,1)
 else{box(156,65,0,20,17,14,wooden?0xb48551:wall);box(156,65,14,22,18,1,roof);cyl(155,65,15,3.5,5,wall);dome(155,65,20,3.4)}
 M.next()
 if(year>=1636){
  church(84,-21,0,.62);box(55,-22,0,43,17,10,wall);box(55,-22,10,45,19,1,green)
  for(let i=0;i<9;i++)arch(37+4.2*i,-13.4,2,2,5.7,PI/2,blue)
  if(year>=1677){cyl(42,-2,0,4,7,wall);dome(42,-2,7,3.6)}
 }
 M.next()
 if(year>=1710){
  const [x,z]=CATHEDRAL
  cyl(120,69,0,7.5,10.38,wall,24);cyl(120,69,10.38,7.86,.8,trim,24)
  box(x-24,z,0,19,6,11.18,wall)
  for(let i=0;i<24;i++){
   const a=PI*i/12
   if(cos(a)<.89)cyl(120+7.3*cos(a),69+7.3*sin(a),11.17,.23,1.12,trim,8)
  }
  for(const d of [-1,1])for(let i=0;i<44;i++){
   const h=11.18*(44-i)/44,X=x-19,Z=z+d*(3+i*.42)
   box(X,Z,0,5,.43,h,i%2?sand:0xd9bc98)
   box(X-2.36,Z,h,.31,.43,.98,trim)
  }
 }
 const parts=M.meshes()
 M=prev
 return parts
}
function flat(batch,ar,y,k){
 const points=ar.flat(),holes=[];let len=0;for(let i=0;i<ar.length-1;i++){len+=ar[i].length/2;holes.push(len)}
 const ix=earcut(points,holes),v=j=>[points[j*2],y,points[j*2+1]]
 for(let i=0;i<ix.length;i+=3)batch.tri(v(ix[i]),v(ix[i+1]),v(ix[i+2]),k)
}
const fac=[0xefd2a6,0xc38261,0xf2dfa8,0xe3aa7a,0xf2e5cb,0xeaac86,0xe9c291,0xf6e3bc,0xc6cead,0xe4c3a9],tops=[0x97513e,0x804940,0xa26046,0x657876,0x617575,0x873f32,0xc07d58,0x80544a,0x49736c]
function house(b,{a:outline},h,r,k,top,holes,type){
 // A round felt tent: no windows, a cone with an open crown.
 if(type===4){
  const n=outline.length/2,p=(i,y,s=1)=>{const j=i%n;return [x+(outline[2*j]-x)*s,y,z+(outline[2*j+1]-z)*s]}
  const x=(outline[0]+outline[n])/2,z=(outline[1]+outline[n+1])/2
  for(let i=0;i<n;i++){b.quad(p(i,0),p(i+1,0),p(i+1,h),p(i,h),k);b.quad(p(i,h,1.05),p(i+1,h,1.05),p(i+1,h+r*.8,.2),p(i,h+r*.8,.2),k)}
  for(let i=1;i<n-1;i++)b.tri(p(0,h+r*.8,.2),p(i,h+r*.8,.2),p(i+1,h+r*.8,.2),0x30271f)
  return
 }
 for(const points of [outline,...holes]){
 const n=points.length
 for(let i=0;i<n;i+=2){
  const x=points[i],z=points[i+1],X=points[(i+2)%n],Z=points[(i+3)%n],u=Math.max(1,Math.round(Math.hypot(x-X,z-Z)/3.6)),v=Math.max(1,Math.round(h/3.6))
  const a=[x,0,z],c=[X,0,Z],d=[X,h,Z],e=[x,h,z]
  const q=type*128
  b.tri(a,c,d,k);b.uv(q,0,q+u,0,q+u,v);b.tri(a,d,e,k);b.uv(q,0,q+u,v,q,v)
 }
 }
 if(holes.length){
  flat(b,[outline,...holes],h,top)
  return
 }
 const points=outline,n=points.length
 const ix=earcut(points),at=j=>[points[j*2],h,points[j*2+1]]
 if(n===8&&h<15){
  const a=at(0),d=at(1),e=at(2),f=at(3)
  const batch=b;const roofline=(a,b,c,d)=>{
   const pt=t=>[(a[0]+b[0])*(1-t)*.5+(c[0]+d[0])*t*.5,h+r,(a[2]+b[2])*(1-t)*.5+(c[2]+d[2])*t*.5],u=pt(.17),v=pt(.83)
   for(let ar of [[a,b,u],[c,d,v],[b,c,v],[b,v,u],[d,a,u],[d,u,v]])batch.tri(...ar,top)
  }
  if(Math.hypot(a[0]-d[0],a[2]-d[2])<Math.hypot(a[0]-f[0],a[2]-f[2]))roofline(a,d,e,f);else roofline(d,e,f,a)
 }else for(let i=0;i<ix.length;i+=3)b.tri(at(ix[i]),at(ix[i+1]),at(ix[i+2]),top)
}
function strip(b,x,z,X,Z,w,h,k){
 const t=w/2/(Math.hypot(X-x,Z-z)||1),s=(Z-z)*t,v=(x-X)*t
 b.quad([x-s,h,z-v],[x+s,h,z+v],[X+s,h,Z+v],[X-s,h,Z-v],k)
}
// Draw every position in every year, so no other scenery moves with the shoreline.
export function scatter(wet,plant,drop){
 for(let i=0;i<670;i++){
  const x=-2250+rand()*3000,z=-2930-.76*x+rand()*955,size=7+rand()*10
  if(wet(x,z))drop(x,z,size);else plant(x,z,size)
 }
}
export function buildScene(canvas,D){
 let rend=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 rend.shadowMap.enabled=true;rend.shadowMap.type=T.PCFShadowMap;rend.shadowMap.autoUpdate=false
 let scene=new T.Scene(),camera=new T.PerspectiveCamera(49,1,.65,14000)
 let haze=0xf6cfaa
 scene.background=new T.Color(haze);scene.fog=new T.FogExp2(haze,.00048)
 const sun=new T.DirectionalLight(0xffdeaa,3.55)
 sun.position.set(-165,380,650);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536)
 Object.assign(sun.shadow.camera,{left:-410,right:410,top:410,bottom:-410,near:10,far:1510})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.56;sun.shadow.bias=-.00022
 const skyLight=new T.HemisphereLight(0xdeebff,0xd4bbaf,1.16)
 scene.add(sun,sun.target,skyLight)
 const sky=new T.Mesh(new T.SphereGeometry(9800,28,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{night:{value:0},soft},vertexShader:'varying vec3 ray;void main(){ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
 varying vec3 ray;uniform float night,soft;
 float hash(vec2 p){return fract(sin(dot(mod(p,300.),vec2(23.12,78.95)))*4834.15);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 v=normalize(ray);float y=max(.001,v.y);vec2 p=v.xz/(y+.092)*vec2(1.2,1.9);
 vec3 toSun=normalize(vec3(-.84,.231,-.43));float s=distance(v,toSun);
 vec3 color=mix(vec3(1.,.802,.645),vec3(.27,.57,.76),pow(smoothstep(-.025,.34,y),.6));
 float n=.5*noise(p)+.25*noise(p*2.35)+.14*noise(p*5.)+.08*noise(p*9.);
 color=mix(color,vec3(1.,.814,.71),.81*smoothstep(.445,.72,n)*smoothstep(.0,.08,y));
 color=mix(color,vec3(1.,.72,.42),.59*exp(-s*4.))+vec3(1,.72,.44)*(.61*exp(-s*9.)+.52*exp(-s*38.));
 color+=vec3(.7,.57,.45)*(1.-smoothstep(.028,.031,s));
 color=mix(color,vec3(.059,.102,.193)+vec3(.4,.25,.23)*pow(1.-y,8.)+.7*step(.998,hash(floor(v.xy*980.))),night);
 gl_FragColor=vec4(color,1.);${softly}}
 `}))
 scene.add(sky)
 // The bank card shows a broken, uneven paving. No identification of
 // stone is made for 1896. The earlier square has only mottling and wear.
 function surfacing(paved){
  const m=mat.clone()
  m.customProgramCacheKey=()=>paved?'kosa-stone':'kosa-square'
  m.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec2 roadway;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nroadway=position.xz;')
   shader.fragmentShader=`varying vec2 roadway;
   float chip(vec2 p){
    vec3 n=fract(p.xyx*vec3(.1031,.1030,.0973));
    n+=dot(n,n.yzx+33.33);
    return fract((n.x+n.y)*n.z);
   }
   float weather(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(chip(i),chip(i+vec2(1.,0.)),f.x),mix(chip(i+vec2(0.,1.)),chip(i+1.),f.x),f.y);
   }
   `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 p=mat2(.807,-.59,.59,.807)*(roadway+vec2(3.,324.));
    float fade=1.-smoothstep(52.,165.,distance(roadway,cameraPosition.xz));
    float patina=weather(p*.36)*.38+weather(p*1.45)*.34+weather(p*4.67)*.28;
    float grit=weather(p*17.);
    float edge=abs(p.y-.01*min(79.,p.x));
    float wear=1.-smoothstep(0.,.28,abs(abs(edge-2.05)-.69+patina*.27));
    diffuseColor.rgb*=1.+fade*(.77*(patina-.49)+.23*(grit-.5)-.13*wear);
    ${paved?`
    vec2 cell=p*vec2(4.58,3.98);
    float aa=clamp(length(fwidth(cell)),.03,1.);
    cell.x+=.26*patina+.086*grit;
    float row=floor(cell.x);
    cell.y+=chip(vec2(row,35.))*1.74+.071*grit;
    vec2 offset=fract(cell)-.5;
    float joint=smoothstep(.33-aa*.18,.501+aa*.35,2.*length(offset*offset));
    float grain=chip(floor(cell));
    float shine=smoothstep(.16,.43,offset.x+.28*offset.y);
    diffuseColor.rgb*=1.+fade*(1.-aa*.85)*(.66*(grain-.54)-.54*joint+.29*shine);
    `:""}
   `)
  }
  return m
 }
 const pavement=surfacing(true),squareFace=surfacing(false)
 const waterMat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{night:{value:0},soft},vertexShader:'varying vec3 P;void main(){P=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
 varying vec3 P;uniform float night,soft;
 void main(){vec3 V=P-cameraPosition;float d=length(V);vec3 v=normalize(V);vec2 p=P.xz;
 float waves=sin(p.x*.27+p.y*.745+sin(p.y*.35))+sin(p.y*.45+cos(p.x*.337))+sin(p.x*.53+p.y*.273);
 float g=pow(max(0.,dot(normalize(v.xz),normalize(vec2(-.84,-.42)))),18.);
 vec3 w=mix(vec3(.157,.405,.47),vec3(.7,.803,.78),pow(1.+v.y,3.))+waves*.021;
 w=mix(w,vec3(1.,.699,.395),g*.72)+vec3(1.,.89,.58)*g*smoothstep(1.1,2.9,waves);
 gl_FragColor=vec4(mix(mix(w,vec3(.10,.19,.28)+.011*waves,night),mix(vec3(.98,.81,.67),vec3(.23,.25,.36),night),1.-exp(-.00000023*d*d*pow(max(0.,1.+v.y),3.))),1.);${softly}}
 `})
 const life=streets(rend,D,sky,waterMat)
 const oldTown=new Map()
 let decks=null,wetAt=null,floor=0,stood=null
 let mapMode=false,moon=false,city=new T.Group(),era=0,grid=[],extras=[],fortress
 scene.add(city)
 let variant=''
 function setYear(year,route=null){
  if(year===era&&variant===(route?.id||''))return
  variant=route?.id||''
  era=year;seed=248134;frost()
  city.traverse(m=>m.isInstancedMesh?m.dispose():m.geometry?.dispose());city.clear();grid=[];extras=[]
  const add=parts=>{for(const item of parts)city.add(item)}
  const put=(batch,m,cast=false)=>{const item=batch.mesh(m);if(item){item.castShadow=cast;city.add(item)}return item}
  const ground=new Batch(),gr=new Batch(),sea=new Batch(),st=new Batch(),stones=new Batch()
  for(let x=-9200;x<9200;x+=400)for(let z=-9200;z<9200;z+=400){
   ground.quad([x,-.14,z],[x,-.14,z+400],[x+400,-.14,z+400],[x+400,-.14,z],year<1710?0xadab71:0xc8b086)
  }
  put(ground)
  for(const {rings,over} of watersAt(year,D))flat(sea,rings,over?.1:.02,0xffffff)
  if(['cut','blocked','works'].includes(canalAt(year))){
   const channel=channelPath
   for(let j=2;j<channel.length;j+=2){
    if(year===1744&&j>=8)break
    const [x,z,X,Z]=channel.slice(j-2,j+2)
    strip(gr,x,z,X,Z,34,-.082,0xa8815b)
    strip(sea,x,z,X,Z,year===1744?7:16,.11,0xffffff)
   }
  }
  put(sea,waterMat)
  const radius=({1558:360,1636:820,1670:1040,1710:1350,1793:1840,1858:2220,1912:3020,1925:3580,1975:5270})[year]||(year<1636?620:year<1670?950:year<1858?2070:year<1912?2700:year<2000?6050:9700)
  function land(x,z){return Math.hypot(x-125,z-50)<radius&&!(year<1817&&z<(-.67*x-116))&&!(year<1710&&z>342)}
  const roads=roadsAt(year,D)
  const lines=network(year,route),track=exclusion(lines)
  const buildings=cinemaBlock(buildingsAt(year,D,roads),year)
  // Houses beyond the plans and photographs and the added monuments are new to the street
  // scenes up to 2010, so are the houses of 1942: no tree or passer-by stands inside them.
  const housed=year<2011&&occupied(buildings.filter(b=>(planned42(year)||b.outer)&&b.kind==='context'||b.kind==='place'||b.kind==='dated'||b.kind==='gone'||b.kind==='lost'||b.key>=0&&yearOf(b.key,D).by==='monument'))
  const carved=inTheWay(year)
  const onTrack=(x,z,r)=>track(x,z,r)||!!housed&&!!housed(x,z,r)||carved(x,z,r)
  const wet=waterAt(year,D)
  decks=bridgesAt(year,roads);wetAt=wet;stood=null
  // Nobody walks inside the mound: the streets of the passers-by lie on level ground.
  life.set(year,land,radius,roads.filter(([,,a])=>!hillAt(year,(a[0]+a.at(-2))/2,(a[1]+a.at(-1))/2)),lines,onTrack,decks)
  if(year<1817){
   if(year>=1589)flat(gr,[belt.flatMap(([x,z])=>[x,z])],-.071,0xc3a377)
   for(let [x,z] of [[300,520],[645,448],[778,483],[433,360],[567,598],[200,626]]){
    for(let i=0;i<25;i++){
     let X=x+rand()*200-100,Z=z+rand()*97-48
     strip(gr,X,Z,X+19+rand()*42,Z-7,3+rand()*15,-.09,choose([0xa19a62,0x939951,0xabb066]))
    }
   }
  }
  if(year>=1975)for(const points of D.g)flat(gr,[points],-.07,choose([0x92a568,0x739547,0xabc16c,0xa7ab62]))
  flat(gr,[core.slice(0,-1).flat()],-.04,year<1858?0xcbab79:0xa1ad64)
  if(parkOpen(year))flat(gr,[lawn],-.066,0x8f9d5c)
  if(wholeGarden(year))flat(gr,[wholeGarden(year)],-.066,0x859555)
  const place=squareAt(year)
  if(place){flat(gr,[place.ground],-.068,surfaceColours.unclassified);for(const a of place.beds)flat(gr,[a],-.05,0x8f9d5c)}
  for(const b of buildings)if(b.kind==='site')flat(gr,[b.a],-.05,0xa88a64)
  if(postwar(year))flat(gr,[square],-.083,0x9d978d)
  if(year>=1900&&year<1958)flat(gr,[[-274,224,149,212,139,275,-257,291]],-.083,0x7d924e)
  put(gr)
  const period=new Kit(city,true)
  for(const [w,bridge,a,surface,name,index] of roads){
   if(year<1975&&!outerRoad(index)&&Math.hypot(a[0],a[1])>radius*1.05)continue
   const wid=w*(year<1817?.62:1),y=passages.has(index)&&bridge&&year>=1975?.135:w<3?-.012:w>=8?-.024:-.03
   const tone=surfaceColours[surface]
   function piece(x,z,X,Z){
    if(w>5)strip(st,x,z,X,Z,wid+(year>=1975?4:2.25),y-.008,year>=1975?0xd3c4b1:0xd2b389)
    if(name==='Никольская'&&surface==='stone')strip(stones,x,z,X,Z,wid,-.008,tone)
    else strip(st,x,z,X,Z,wid,y,tone)
    if(w>=10&&year>=1975&&a!==D.r[1727][2])strip(st,x,z,X,Z,.22,y+.032,0xf7ecc9)
   }
   for(let i=2;i<a.length;i+=2){
    const x=a[i-2],z=a[i-1],X=a[i],Z=a[i+1]
    if(!bridge&&!decks.at((x+X)/2,(z+Z)/2)){piece(x,z,X,Z);continue}
    // The deck of a bridge has its own surface. Only what it leaves lies on the ground.
    const n=Math.ceil(Math.hypot(X-x,Z-z)/3)||1,at=t=>[x+(X-x)*t/n,z+(Z-z)*t/n]
    const hidden=t=>decks.at(...at(t))!==null&&(bridge||wet(...at(t)))
    let from=null
    for(let t=0;t<=n;t++){
     const last=t===n,gone=last||hidden(t+.5)
     if(!gone&&from===null)from=t
     if(gone&&from!==null){piece(...at(from),...at(t));from=null}
    }
   }
  }
  if(year>=1817&&year<=1925){
   const wood=year===1817||year>=1852&&year<=1864
   for(let line of [[-381,702,-96,620,167,544,492,506,1324,413],[1324,462,495,562,178,591,-93,671,-381,755]])
    quay(period,line,wood,year>=1838&&year<=1864)
  }
  // Rails are part of the city. They remain visible in map mode and when movement is paused.
  for(const line of lines){
   const along=near(line,buildings)
   layTrack(()=>period,line,(p,w,bed,y)=>{
    const tone=surfaceAt(line,p.at)??(bed?0x998570:year<1926?0xa38b70:year<1966?0x998775:0x807b76)
    if(year<1975&&line.row.anchors)strip(st,p.x,p.z,p.X,p.Z,w+4.4,y-.06,0xbfa482)
    strip(st,p.x,p.z,p.X,p.Z,w,y,tone)
    if(bed)for(let f=.3;f<p.len;f+=.721){
     const c=line.along(p.at+f)
     for(let dz of line.row.double?[-1.564,1.564]:[0]){
      period.box(c.x+sin(c.a)*dz,c.y-.059,c.z+cos(c.a)*dz,.21,.036,2.29,0x684d3c,0,c.a)
     }
    }
   },along)
   if(line.row.anchors&&!line.row.staticOnly)addPlatforms(period,line,along)
  }
  if(year===1896||year===1912){
   // Areas visible between the arcades and the street are continuous on
   // both prints. Tie the edges into the side streets instead of a hard T.
   const pad=(l,r,b,t,h)=>{
    const point=(u,v)=>[-3+u*.8074-v*.59,h,-324+u*.59+v*.8074]
    const colour=year===1912?0xa69783:0xb59c7d
    stones.quad(point(l,b),point(l,t),point(r,t),point(r,b),colour)
   }
   pad(164.8,276,-27,34,-.006);pad(139,165,-7.3,9,-.005)
   pad(-8.1,9.3,-62,32,-.004)
   pad(-157,139,-5.27,5.23,-.003)
  }
  if(parkOpen(year))for(const [x,z,X,Z] of [...alleys,...forecourt])strip(st,x,z,X,Z,4.4,-.05,0xd8bd8f)
  put(st);put(stones,year===1896?squareFace:pavement)
  const tiles=new Map(),restored=(x,z)=>year>=1838&&x>249&&x<450&&z>-94&&z<46
  const landmarks=sites(year,D,roads,decks.at)
  for(const lot of buildings){
   const {key,a,h,kind,style}=lot
   if(style==='cinema'){
    landmarks.push({x:728,z:-31.5,lot,make:()=>cinemaModel(year).mesh()})
    continue
   }
   if(formOf(key,year)){
    const [x,z]=D.b[key][2],tile=landmarks.find(t=>t.x===x&&t.z===z)
    if(tile)tile.lot=lot
    continue
   }
   if(key===2685&&year<=1925){
    period.push(696.5,0,82.08,-Math.atan2(2,31),2.22)
    realSchool(period);period.pop()
   }
   if(style==='station'){
    extras.push(lot)
    period.push(2144,0,-1186,-1.332)
    period.push(0,0,4.31);station(period);period.pop()
    // Track and apron in the station frame. Keep the train side east of the concourse.
    period.box(58,-.008,-11.592,231,.158,5.52,0x887459)
    period.box(27,.121,-6.544,150,.311,4.132,0xb9a184)
    period.box(0,-.031,14.19,82,.164,19.025,0xba9e79)
    for(let j=0;j<302;j++)period.box(j*.754-56,.078,-11.592,.217,.104,2.52,0x634b3e)
    for(let a of [-1,1])period.box(58,.164,-11.592+a*.762,231,.131,.113,0x413a32)
    period.pop();continue
   }
   if(kind==='lost'){landmarks.find(t=>t.key===key).lot=lot;continue}
   if(lot.site)extras.push({...lot,h:lot.top})
   if(kind==='church'||style==='mass')continue
   if(kind==='site'){extras.push(lot);buildingSite(period,a);continue}
   let dx=Math.floor(a[0]/500),dz=Math.floor(a[1]/500),k=dx+' '+dz
   if(!tiles.has(k))tiles.set(k,{arr:[],x:dx*500+250,z:dz*500+250})
   const seed=Math.abs(Math.imul(key+5327,2654435761)),v=seed%fac.length,u=(seed>>>4)%tops.length
   let hue=kind==='timber'?[0xb78252,0xb78761,0x97623e,0xce9a64][v%4]:kind==='front'?[0xccac85,0xc09770,0xd4ab81,0xdcb996][v%4]:fac[v]

   if(style==='photo'){hue=frontViews.get(key)[2];details(period,key,a,h,year)}
   if(key===-200001)details(period,key,a,h,year)
   if(style==='bank')hue=0xcc8269
   if(style==='range')hue=0xeadbbb
   const type=style==='timber'||kind==='timber'?1:style==='brick'?2:style==='slab'||h>=15?3:0
   if(style==='adobe')hue=[0xc9ab7c,0xbf9f70,0xd2b88c][v%3]
   if(style==='yurt'){tiles.get(k).arr.push([lot,h,1.7,[0xd4bf98,0xe6d2ab,0xc9b48f][v%3],0x8d7a5c,[],4]);continue}
   if(type===1)hue=[0x93664b,0xad7551,0x92745e,0x79796a,0x94613c,0x8a685b][v%6]
   if(kind==='old'&&type===1)hue=[0xb98a5c,0xa87c55,0xc49a6a,0xa98a68][v%4]
   if(type===2)hue=[0xbf7052,0xd19376,0xd8b38f,0xae6d52][v%4]
   if(type===3)hue=[0xbbaea2,0xcebb9b,0xd1c7b9,0xc0ad9d][v%4]
   if(style==='ruin'){
    for(const [part,state] of ruinParts(lot))tiles.get(k).arr.push([{...lot,a:part},h,1.8,hue,tops[u],[],type,state==='whole'?'':state])
    continue
   }
   tiles.get(k).arr.push([lot,key===3890&&year>=1912?9:h,1.71+(seed%19)*.087,hue,type===3?0x797875:style==='range'?0x8a5239:style==='adobe'?0xa88d61:kind==='old'&&type===1?[0x8f6a49,0x7d5a40,0x9c7b56][u%3]:tops[u],yards(key),type])
  }
  grid=[...tiles.values(),...landmarks,...groundsAt(year),...monumentsAt(year),...bridgeSites(decks,wet,year,roads)]
  fortress=kremlin(year)
  add(fortress)
  for(const build of [parade,nikolskaya,kosa])build(period,year,D)
  // The same volumes every time the year comes back, so keep them.
  if(!oldTown.has(year))oldTown.set(year,town(year,buildings))
  add(oldTown.get(year))
  // Room for the trees of the period, so the buffers rarely have to grow.
  M=new Batch(year<1975?480000:2700000)
  const trees=[[0x294e39,0x4b783d],[0x587539,0x899f42],[0x526132,0x798c39],[0x3c613e,0x5d8052],[0x678442,0x91a446],[0x74863d,0xc0ad40]]
  function tree(x,z,size){
   if(track(x,z,1.65)||restored(x,z)||year<1900&&lineDistance(x,z,core)<32)return
   if(z<-360&&z>-460&&x>-156&&x<-75&&Math.abs((z+324)*.807-(x+3)*.59)<6)return
   let [lo,hi]=choose(trees),h=size||5+rand()*7,w=h*(.24+rand()*.21)
   if((x>202&&x<317&&Math.abs(z-42)<11)||Math.hypot(x-180,z-56)<49||Math.hypot(x-80,z+18)<27)return
   // Draw it all the same, so the other trees keep their size and place.
   const kept=M
   if(housed&&housed(x,z,.3+w*.4)||carved(x,z,w*.7)||decks.near(x,z,1.2+w*.6)){M=scrap;M.n=0;M.starts=[]}
   trunk(x,z,h,w,lo,hi)
   M=kept
  }
  function trunk(x,z,h,w,lo,hi){
   M.next()
   cyl(x,z,0,.24,h*.51,0x564738,5)
   if(z<-2140&&x>880&&x<1540){
    lathe(x,z,0,[[h*.29,.22],[h*.38,w*.415],[h*.55,w*.624,hi],[h*.797,w*.45,hi],[h*.94,w*.265,hi],[h,.052,hi]],lo,7,rand(),.87)
    return
   }
   lathe(x,z,0,[[h*.23,.19],[h*.44,w*.91],[h*.68,w,hi],[h*.92,w*.61,hi],[h*1.04,.01,hi]],lo,6,rand(),.72+rand()*.34)
  }
  // Evening market postcard 25f0ff86a7. Restrict foliage to the visible
  // row at the stalls, away from the parapet and tram wire.
  if(year===1912)for(const z of [-19,-26,-33,-42,-51,-57,-68,-74,-83,-88]){
   tree(215.3-.128*z,z,8.45+2.01*rand())
  }
  lineSide(period,year,tree)
  depot(period,year,tree)
  avenue(period,D,year,tree)
  roadside(period,year,D,tree)
  canalWorks(period,year)
  works42(period,year)
  works58(period,year,D,skiff)
  kalmykBazaar(period,year)
  nogaiCamp(period,year)
  cossackFair(period,year)
  gardenBeds(period,year);children(period,year)
  meeting(period,year,lines.find(l=>l.row.turn),standingCar)
  riverbank(period,year,D)
  landings(period,year)
  historicFigure(period,year)
  settle(period)
  for(let i=0;i<D.t.length;i+=2)if(year>=1975&&Math.hypot(D.t[i],D.t[i+1])<1130)tree(D.t[i],D.t[i+1])
  const seen=M,lost=new Batch()
  scatter(wet,tree,(...a)=>{M=lost;tree(...a);M=seen})
  if(year>=1838&&year<=1864)for(let j=0;j<42;j++)for(let side of [-1,1])tree(-95+6*j,645-1.69*j+side*31,year===1838?2.75:6.4)
  if(year>=1900&&year<1958){
   for(let j=0;j<3;j++)for(let i=0;i<32;i++)tree(-253+i*12.35,237+j*19-i*.43,5+rand()*4.5)
  }
  if(year>=1975){
   for(let [x,z,X,Z] of [[244,-131,210,198],[260,-130,224,202],[-305,227,144,222],[-275,271,178,260],[-242,50,157,-158],[7,-236,-339,-94],[204,-586,-621,-101]]){
    let l=Math.hypot(X-x,Z-z)
    for(let i=0;i<l;i+=6.5)tree(x+(X-x)*i/l+rand()*3,z+(Z-z)*i/l+rand()*3)
   }
  }
  for(const p of treesAt(year))if(!wet(p[0],p[1]))tree(...p)
  if(parkOpen(year))for(const p of parkTrees)if(!wet(p[0],p[1]))tree(...p)
  if(place)for(const p of place.trees)tree(...p)
  add(M.meshes())
  M=new Batch()
  rend.shadowMap.needsUpdate=true
 }
 // Ice and people on it belong to a winter story and stay after its card is closed, until another
 // story or year. The rest of the city keeps its summer.
 let frozen,ice=null
 function frost(id){
  if(!winters[id])id=undefined
  if(id===frozen)return
  frozen=id
  if(ice){ice.traverse(m=>m.isInstancedMesh?m.dispose():m.geometry?.dispose());ice.removeFromParent();ice=null}
  if(id){
   const {at:[x,z],people}=winters[id],sheet=new Batch()
   ice=new T.Group();scene.add(ice)
   for(const {rings} of watersAt(era,D))if(within(rings[0],x,z))flat(sheet,rings,ICE,0xbfdcea)
   const m=sheet.mesh();if(m){m.castShadow=false;ice.add(m)}
   const k=new Kit(ice,true);k.push(x,ICE,z);people(k);k.pop();k.end()
  }
  rend.shadowMap.needsUpdate=true;life.invalidate()
 }
 function putTile(b,ends){let m=b.mesh(facade,ends); if(m)city.add(m);return m}
 let lastX=0,lastZ=0,streetLight=false,cinemaLight=false
 // What the walker stands on, see floorAt(). Any other view, a new year or a move
 // too long for a step means that the walker is put down afresh.
 function ground(x,z,walk){
  if(!walk){stood=null;return 0}
  const hill=hillAt(era,x,z)
  if(hill){stood=[x,z];return floor=hill}
  const jump=!stood||Math.hypot(stood[0]-x,stood[1]-z)>9
  floor=floorAt(floor,decks.at(x,z),{solid:decks.solid(x,z),jump,wet:jump&&wetAt(x,z)})
  stood=[x,z];return floor
 }
 function render(view,now=0,run=true){
  const {x,z,yaw,angle,d,walk,map}=view
  const cut=view.ride?.cut
  if(cut!=null){
   const side=Math.sign(cos(yaw-cut))
   cutaway.value.set(x,z,side*sin(cut),side*cos(cut))
  }else cutaway.value.set(0,0,0,0)
  camera.fov=walk?71:map?40:48
  if(view.rect){
   const r=view.rect
   camera.setViewOffset(r.w,r.h,-r.x,-r.y,innerWidth,innerHeight)
  }else{camera.clearViewOffset();camera.aspect=innerWidth/innerHeight}
  const arm=d*cos(angle),eye=ground(x,z,walk)+1.72
  camera.near=walk?.21:view.ride?Math.max(.28,d*.16):Math.max(.52,d/210)
  camera.position.set(x+sin(yaw)*arm,walk?eye:sin(angle)*d+view.h,z+cos(yaw)*arm)
  camera.lookAt(x-sin(yaw)*(walk?22:0),walk?eye+22*Math.tan(-angle):view.h,z-cos(yaw)*(walk?22:0))
  camera.updateProjectionMatrix()
  sky.position.copy(camera.position)
  scene.fog.density=map?.000048:Math.min(.00091,(angle>.5?.34:.64)/d)
  for(const t of grid){const ds=Math.max(0,Math.hypot(t.x-x,t.z-z)-(t.reach||0));const vis=ds<Math.max(1460,d*1.18+480);
   if(vis&&t.make&&!t.m)city.add(t.m=t.make())
   if(vis&&!t.m){
    // One exclusive triangle end per house. No separate picking geometry.
    const b=new Batch()
    t.ends=new Uint32Array(t.arr.length)
    for(let i=0;i<t.arr.length;i++){const a=t.arr[i];a[7]?ruin(b,a[0].a,a[1],a[3],a[6],a[7],a[0].key):house(b,...a);t.ends[i]=b.n}
    t.m=putTile(b,t.ends)
   }
   if(t.m){t.m.visible=vis&&!(ice&&t.id==='swans58');t.m.castShadow=ds<890}}
  // Raking light from the northwest for the folded glazing and cornices.
  const atCinema=!map&&era>=1909&&d<125&&Math.hypot(x-710,z+32)<85
  if(atCinema!==cinemaLight){cinemaLight=atCinema;mapMode=null}
  const close=atCinema||!map&&(era===1912||era===1896)&&d<130&&Math.abs(z+324-(x+3)*.73)<114&&x>-150&&x<235
  if(close!==streetLight){
   streetLight=close
   const span=close?76:410
   Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span})
   sun.shadow.camera.updateProjectionMatrix()
   sun.shadow.normalBias=close?.059:.56;sun.shadow.bias=close?-.000039:-.00022
   mapMode=null
  }
  if(Math.abs(lastX-x)+Math.abs(lastZ-z)>(close?33:145)||mapMode!==map){
   lastX=x;lastZ=z;sun.position.set(x+(atCinema?-573:close?383:-165),close?625:380,z+(atCinema?-316:close?118:650));sun.target.position.set(x,0,z);rend.shadowMap.needsUpdate=true;mapMode=map
  }
  life.render(scene,camera,view,now,run,moon)
 }
 function light(on){
  moon=on;sky.material.uniforms.night.value=waterMat.uniforms.night.value=+on
  skyLight.intensity=on?.8:1.16;skyLight.color.setHex(on?0x7d9de8:0xdeebff)
  sun.intensity=on?.58:3.55;sun.color.setHex(on?0x9bb7ff:0xffdeaa);scene.fog.color.setHex(on?0x484767:haze)
 }
 // Resizing clears the canvas, so the ratio changes only right before a frame.
 const sharp=sharpness(n=>{if(n!==rend.getPixelRatio())rend.setPixelRatio(n)})
 function resize(){sharp.fit(window.devicePixelRatio,innerWidth,innerHeight,matchMedia('(pointer: coarse)').matches);rend.setSize(innerWidth,innerHeight,false)}
 resize()
 function pos(x,z,y){
  let v=new T.Vector3(x,y,z).project(camera)
  if(v.z>1||v.z<-1)return null
  return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]
 }
 function pickLot(clientX,clientY){
  const sites=extras.filter(b=>b.site),solid=[...fortress.map(m=>({m})),...oldTown.get(era).map(m=>({m,sites}))]
  return pickCity([...grid,...solid],extras,camera,clientX/innerWidth*2-1,1-clientY/innerHeight*2)
 }
 // Phones take the graphics context from a hidden tab. three.js uploads the city again,
 // but the drawn copies, the shadow map and the kept view, are blank until redrawn.
 canvas.addEventListener('webglcontextlost',()=>{if(!document.hidden)sharp.bar()})
 canvas.addEventListener('webglcontextrestored',()=>{life.release();rend.shadowMap.needsUpdate=true;dispatchEvent(new Event('resize'))})
 return {setYear,frost,light,render,resize,pos,pickLot,rend,sharp,release:life.release,restart:life.restart,invalidate:life.invalidate}
}
