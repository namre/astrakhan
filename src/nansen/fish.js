// Nansen 6d230–232. The close-ups use a low view across a wet, horizontal
// deck. Each outlined section has a measured screen position and is back-
// projected onto a volume. Length units differ between the two close-ups.
import * as T from 'three'
import { Water } from 'three/addons/objects/Water.js'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { Kit } from '../figures.js'
const {sin,cos,PI}=Math, tau=2*PI
// Fine surface roughness also gives wet boards the pooled highlights visible at the landing.
function surface(opaque=false){
 const mat=new T.MeshStandardMaterial({roughness:.913,vertexColors:opaque,flatShading:true,side:T.DoubleSide})
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 loc;\n'+shader.vertexShader.replace('#include <project_vertex>',`
  #include <project_vertex>
  vec4 q=vec4(transformed,1.);
  #ifdef USE_INSTANCING
   q=instanceMatrix*q;
  #endif
  loc=(modelMatrix*q).xyz;
  `)
  shader.fragmentShader=`varying vec3 loc;
  float rag(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));a+=dot(a,a.yzx+19.19);return fract((a.x+a.y)*a.z);}
  float grain(vec2 p){
   vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
   return mix(mix(rag(i),rag(i+vec2(1.,0.)),f.x),mix(rag(i+vec2(0.,1.)),rag(i+vec2(1.)),f.x),f.y);
  }
  `+shader.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  vec2 uv=vec2(loc.x+loc.y*.05,loc.z+loc.y)*.009;
  float weather=grain(uv*37.)*.25+grain(uv*vec2(8.,95.))*.24+rag(uv*181.)*.21;
  float puddle=step(.73,loc.y)*step(loc.y,.751)*smoothstep(.41,.78,grain(uv*1.6)+.191*grain(uv*11.));
  diffuseColor.rgb*=(.628+weather+.097*grain(uv*3.1))*(1.-.55*puddle);
  `).replace('#include <roughnessmap_fragment>',`
  #include <roughnessmap_fragment>
  roughnessFactor*=1.-puddle*.781;
  `)
 }
 return mat
}
const wood=[0x815b42,0x966b4b,0x795b48,0x987653,0x9b775e,0x7d604e], light=[0xaa8965,0xb99872,0x917156,0xa5825f,0xb79571]
const iron=0x383c3e, line=0x564738, tar=0x3c302b, linen=0xe6d6ad
const mix=(a,b,f)=>a.map((v,i)=>v+(b[i]-v)*f)
export function fishShot(n){
 const [w,h,hor,F,H,roll,area,haze]=({230:[654.48,650,94,695,197,0,524,.0002],231:[655.89,650,101,711,169,0,373,.00015],232:[649.12,650,351,756,2.13,.003,64,.0036]})[n],scene=new T.Scene(),camera=new T.PerspectiveCamera(360/PI*Math.atan(325/F),w/h,n===232?.09:1,8000)
 camera.setViewOffset(650*w/h,650,0,325-hor,650*w/h,650)
 camera.position.y=H;camera.rotation.z=roll
 let seed=n+6286
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),choose=a=>a[Math.floor(rand()*a.length)]
 // Back-project points at specified range, or onto horizontal surfaces at set heights.
 const ray=(x,y,d)=>[(x-325)*d*w/h/F,H-(y-hor)*d/F,-d]
 const ground=(x,y,a=0)=>ray(x,y,F*(H-a)/(y-hor))
 const sun=new T.DirectionalLight(0xffe6be,2.5)
 const aim=new T.Vector3(0,0,-area*.91),dir=new T.Vector3(n===232?-.69:-.44,1.41,n===232?.45:-1.35).normalize()
 sun.position.copy(aim).addScaledVector(dir,area*3)
 sun.target.position.copy(aim);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-area,right:area,bottom:-area,top:area,near:.02,far:area*6})
 sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0002;sun.shadow.normalBias=n===232?.012:.38
 scene.add(sun,sun.target,new T.HemisphereLight(0xdaecff,0xd1ae94,2.15))
 scene.fog=new T.FogExp2(0xf4e7cd,haze)
 const up=new T.Mesh(new T.SphereGeometry(n===232?780:5400,32,14),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 v;
  float noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);vec4 h=fract(sin(dot(i,vec2(23.5,77.3))+vec4(0.,23.5,77.3,100.8))*718.3);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
  void main(){vec3 u=normalize(v);vec2 p=u.xz*1.78/(max(0.,u.y)+.04);float c=noise(p)*.45+noise(p*2.7)*.32+noise(p*7.9)*.16+noise(p*21.)*.07;
  vec3 air=mix(vec3(.91,.814,.641),vec3(.195,.411,.665),smoothstep(.0,.51,abs(u.y)));
  gl_FragColor=vec4(mix(air,vec3(1.,.945,.862),smoothstep(.44,.8,c)*.72),1.);
  #include <colorspace_fragment>
  }`}))
 scene.add(up)
 const k=new Kit(scene,true)
 const box=(...a)=>k.box(...a),egg=(...a)=>k.egg(...a),rod=(...a)=>k.rod(...a)
 const add=(a,x=0,y=0,z=0)=>[a[0]+x,a[1]+y,a[2]+z]
 // Triangulated patches for cloth, planking and fish. Normals follow actual seams.
 const positions=[],colors=[]
 function face(a,b,c,d,colour){
  let col=new T.Color(colour)
  for(const p of d?[a,b,c,a,c,d]:[a,b,c]){positions.push(...p);colors.push(col.r,col.g,col.b)}
 }
 function patch(nx,ny,pos,col){
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)face(pos(i/nx,j/ny),pos((i+1)/nx,j/ny),pos((i+1)/nx,(j+1)/ny),pos(i/nx,(j+1)/ny),typeof col==='function'?col(i,j):col)
 }
 if(n===232){
 const size=256,pixels=new Uint8Array(size*size*4)
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=tau*x/size,v=tau*y/size
  let a=0,b=0
  for(let i=1;i<=16;i++){
   const k=i%2===0?i*3:-i*2,j=(i*67%23-11),r=sin(k*v+j*u+cos(i*u+3*v)*.88)/Math.sqrt(i)
   a+=r*j/19;b+=r*k/26
  }
  pixels.set([127+a*7,127+b*8,250,255],4*(x+y*size))
 }
 const normals=new T.DataTexture(pixels,size,size)
 normals.wrapS=normals.wrapT=T.RepeatWrapping;normals.magFilter=T.LinearFilter;normals.minFilter=T.LinearMipmapLinearFilter;normals.generateMipmaps=true;normals.needsUpdate=true
 const river=new Water(new T.PlaneGeometry(1040,1040),{textureWidth:1024,textureHeight:1024,waterNormals:normals,sunDirection:dir,sunColor:0xffe6bc,waterColor:0x406367,distortionScale:4.25,fog:true})
 // Separate capillary waves from the broad, slowly travelling surface swell.
 river.material.fragmentShader=river.material.fragmentShader.replace(/vec4 getNoise[^]*?(?=void sunLight)/,`
  vec4 getNoise(vec2 p){
   vec2 uv=p/5.6;
   float t=time;
   vec2 u=vec2(sin(t),cos(t));
   vec4 ripples=texture2D(normalSampler,uv*vec2(.034,.059)+u*.013)
                +texture2D(normalSampler,uv.yx*vec2(.095,.059)-u.yx*.035);
   vec2 r=ripples.rg-vec2(1.);
   r+=vec2(.044,.094)*sin(dot(uv,vec2(1.7,5.1))-2.*t+1.6*sin(dot(uv,vec2(1.1,1.3))-t))
     +vec2(-.024,.054)*cos(dot(uv,vec2(-2.2,8.1))-3.*t)
     +vec2(.021,.027)*sin(dot(uv,vec2(6.6,15.1))-5.*t);
   float k=smoothstep(.04,.375,max(length(dFdx(uv)),length(dFdy(uv))));
   r=mix(r,vec2(.36*ripples.x-.35,.36*ripples.y-.35),k);
   return vec4(r*1.05,1.,1.);
  }`).replace('vec3 outgoingLight = albedo;',`
  vec3 outgoingLight = mix(albedo,vec3(.036,.103,.119),.347);
  outgoingLight*=.832-.676*surfaceNormal.z+.238*surfaceNormal.x;
  outgoingLight+=vec3(.852,.77,.67)*smoothstep(.225,.52,-surfaceNormal.z);
  `)
 river.rotation.x=-PI/2;river.material.uniforms.size.value=5.6;scene.add(river)

  // Timber sheds, ventilators in the ridges, piled landings and gangways.
  function shed(x,y,w,d,h,clr){
   const z=-d,base=.81;h+=2.363;y+=1.24
   box(x,y,z,w,h,7.88,clr)
   for(let j=0;j<w/.178;j++){
    const u=x-w/2+.088+.178*j
    box(u,y,z+3.954,.17,h,.102,choose(wood))
   }
   for(let i=0;i<Math.floor(w/2);i++){
    const u=x-w/2+.916+2*i
    box(u,y,z+4.066,.106,h,.129,0x56362a)
    if(i%3===0){
     box(u+.559,y+.39,z+4.094,.769,.654,.122,0xb9986a)
     box(u+.559,y+.391,z+4.149,.692,.562,.086,0x4f4b39)
     for(let j=0;j<4;j++)box(u+.559,y+.137+j*.139,z+4.199,.692,.055,.061,0x855937)
    }
   }
   const peak=y+h/2+1.896
   for(const a of [-1,1]){
    box(x,peak-.963,z+a*2.091,w+.76,.147,4.76,clr,0,0,a*.437)
    for(let i=0;i<w/.421;i++)rod([x-w/2+i*.421,peak+.096,z],[x-w/2+i*.421,peak-1.865,z+a*4.266],.043,0x705038)
    box(x,y-h/2,z+a*4.014,w,.177,.205,tar)
    box(x,y+h/2,z+a*4.222,w+.71,.16,.154,tar)
   }
   if(w>12){
    box(x,peak-.231,z,w*.582,.779,1.31,0x553f2e)
    box(x,peak+.241,z,w*.624,.169,1.653,0x6e5140)
    for(let j=0;j<4;j++)box(x,peak-.38+j*.137,z+.721,w*.575,.053,.141,0x8c644b)
   }
   if(x>23){
    box(x-1.402,y,z+4.155,4.666,h+.37,.381,0xb78d63)
    box(x-1.402,y+.27,z+4.56,4.767,.181,.22,0x715135)
    face([x-3.74,peak-1.731,z+4.422],[x-1.402,peak+.13,z+4.422],[x+.936,peak-1.731,z+4.422],null,0xb28965)
    box(x-1.4,peak-1.039,z+4.53,.39,.472,.06,0x372c25)
    for(let i=0;i<2;i++)box(x+.552+1.118*i,peak-.164,z+.653,.236,1.287,.244,0x886047)
    for(let i=0;i<6;i++)box(x-3.335+i*.683,y+.463,z+4.409,.42,1.436,.112,0xe6d4a3)
   }
   if(x<0)rod([x,base,z+4.205],[x,base+h,z+4.205],.186,0x5c4832)
  }
  box(0,.334,-85,118,.684,16,0x7f6544)
  shed(-32,1.893,23,85,2.966,0xa4764b)
  shed(-16,1.931,9,83,2.831,0xa77b55)
  shed(-3,1.923,14,82,2.917,0x916045)
  shed(12.68,1.901,17.386,81.29,2.94,0x9a6b45)
  shed(26,2.616,10.66,79.726,3.988,0x8a6c58)
  function jetty(a,b,width=1.984,slope=false){
   const len=Math.hypot(a[0]-b[0],a[2]-b[2]),num=Math.ceil(len/.191)
   const pos=(u,h=0,j=0)=>add(mix(a,b,u),j*(a[2]-b[2])/len*width*.5,h,j*(b[0]-a[0])/len*width*.5)
   for(let i=0;i<num;i++)rod(pos(i/num,0,-1),pos(i/num,0,1),len/num-.01,choose(light),'b')
   for(const j of [1,-1]){
    const count=Math.floor(len/1.82)
    for(let i=0;i<=count;i++){
     const top=pos(i/count,slope?.065:.956,j)
     rod(top,[top[0],-.57,top[2]],.145,wood[2])
     if(i<count&&!slope){
      const offset=pos((i+1)/count,-.211,j)
      rod([top[0],.088,top[2]],offset,.115,line)
     }
    }
    for(const level of slope?[-.144]:[-.201,.433,.916])rod(pos(0,level,j),pos(1,level,j),level<0?.254:.102,level<0?tar:wood[4],'b')
   }
  }
  jetty([-32,2.935,-61.1],[-1.85,2.875,-73.72])
  jetty([-11.58,1.077,-50.287],[-.44,2.966,-71.725],2.113,true)
  jetty([-.58,2.915,-70.98],[10.742,2.013,-37.631],3.44)
  jetty([1.37,.82,-36.72],[10.92,.723,-37.78],.724,true)
  jetty([10.922,1.15,-37.74],[26,1.48,-72],1.026,true)
  for(const [x,z] of [[-5.67,-67],[-4.87,-67.5],[1.687,-62.3],[2.322,-62.08],[2.634,-63.143],[9.037,-42.33]]){
   const y=z<-61?2.894:2.156
   for(const side of [-1,1])rod([x+.124*side,y,z],[x+.086*side,y+.733,z],.163,line)
   egg(x,y+1.068,z,.53,.754,.311,choose([0x8c7965,0xb9a68c,0x524338]))
   egg(x,y+1.54,z,.239,.31,.234,0xb87e53)
   egg(x,y+1.664,z,.341,.118,.328,tar)
  }
  for(let i=0;i<591;i++){
   const x=(rand()-.49)*5.243,d=4.742+rand()*1.261+Math.abs(x)*1.284
   egg(x,.011,-d,.011+rand()*.044,.006,.014+rand()*.045,0xdedacc)
  }
  finish()
  return {scene,camera,update(t){river.material.uniforms.time.value=t*tau/6}}
 }
 function finish(){
  k.end()
  const mat=surface()
  for(const o of k.root.children)o.material=mat
  if(!positions.length)return
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
  const geo=new T.Mesh(g,surface(true))
  geo.castShadow=geo.receiveShadow=true;scene.add(geo)
 }
 const close=n===231
 // Reflection of real geometry, broken up by the puddles on the deck.
 const deck=new Reflector(new T.PlaneGeometry(3400,2500),{color:0xb8ab94,textureWidth:1024,textureHeight:1024,multisample:1})
 deck.rotation.x=-PI/2;deck.position.set(0,.225,-860)
 deck.material.transparent=true;deck.material.opacity=.19
 deck.material.fragmentShader=deck.material.fragmentShader.replace('gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );',`
 vec2 p=vUv.xy/vUv.w;
 float h=sin(p.x*45.+sin(p.y*79.)*2.7)*cos(p.y*28.+sin(p.x*46.));
 gl_FragColor = vec4( blendOverlay( base.rgb, color ), .176+h*.117 );`)
 scene.add(deck)
 for(let i=-16;i<17;i++){
  const x=i*68
  const tint=choose(wood)
  for(let m=0;m<14;m++)box(x,-7.362,-170-144*m,67.427,14.61,143.999,tint)
  for(let j=0;j<29;j++)box(x+rand()*65-32,.021,-371-rand()*1324,.239+rand()*.79,.058,rand()*186+19,choose(wood))
  for(let j=0;j<7;j++)for(const side of [1,-1])k.part('c',x+side*25,.029,-141-j*217,2.64,.626,2.64,iron)
 }
 box(0,22,-1934,2331,44,41,tar)
 box(0,44,-1925,2331,5,49,light[1])
 for(let i=0;i<3;i++)rod([-1016,51+i*38,-1298],[968,89+i*36,-1782],8,wood[4])
 for(const x of [-538,-321,285,496])rod([x,0,-1482],[x,203,-1482],14,tar)
 function tub(x,y,width,height,metal=false){
  const [u,,z]=ground(x,y)
  const r=-z*width/F/2,h=-z*height/F
  const point=(v,t)=>[u+sin(t)*r*(.813+.187*v),v*h,z+cos(t)*r*(.813+.187*v)]
  const lines=22
  for(let i=0;i<lines;i++){
   const a=tau*i/lines,b=tau*(i+1)/lines
   face(point(0,a),point(1,a),point(1,b),point(0,b),metal?0x806149:choose(wood))
   rod(point(0,a),point(1,a),r*.012,tar)
   for(let v of [.074,.787,.987]){
    const p0=point(v,a),p1=point(v,b)
    rod(p0,p1,r*(v>.977?.066:.091),metal?0xb7a784:iron,'b')
   }
  }
  k.part('c',u,h*.523,z,r*1.759,h*.045,r*1.759,tar)
  if(metal)for(let i=0;i<16;i++){
   const handle=u0=>[u+cos(PI*u0)*r,h*.8+r*sin(PI*u0),z]
   rod(handle(i/16),handle((i+1)/16),r*.043,0x72654e)
  }
 }
 function leg(x,y,width,cloth,shoes=0x463630){
  const [u,,z]=ground(x,y),w=-z*width/F,r=w*.5,pt=(dx,dy,dz=0)=>[u+dx*w,dy*w,z+dz*w]
  k.push(u,0,z,0,w)
  egg(-.136,.193,.094,1.27,.407,.781,shoes,-.07)
  egg(.064,.323,-.072,.831,.422,.797,shoes)
  box(-.13,.061,.041,1.147,.091,.636,tar)
  k.part('w',.042,.842,-.12,.813,1.142,.747,shoes)
  k.part('c',.042,1.399,-.12,.876,.082,.891,tar)
  for(let i=0;i<8;i++)egg(.026,.391+.094*i,-.107,.75+.034*rand(),.122,.782+.017*rand(),shoes,rand()*.312-.156)
  k.pop()
  const tucked=cloth!==0xded9c1,a=tucked?1.132:.568
  const pt0=(v,t)=>{const u=(tucked?.722+.371*Math.min(v*3,1):1.074)+.047*cos(15*t+sin(v*4))+.034*sin(8*t-v*3.1)
   return pt(.5*sin(t)*u-.137*v,a+v*5,.434*cos(t)*u-.109)}
  patch(24,7,(u,v)=>pt0(v,tau*u),cloth)
  for(let i=0;i<5;i++)egg(u,.052*w*i+w*(a+.109),z-.092*w,w*(tucked?.931:1.04),w*.156,w*.902,cloth,rand()*.184-.092)
  rod(pt(.04,1.814,-.118),pt(-.082,7.56,-.119),r*1.61,cloth)
 }
 if(close){
  leg(44,391,93,0x6b594a);leg(163,337,69,0x524234);leg(289,302,61,0x544735)
  leg(382,329,76,0xded9c1);leg(517,339,79,0xded9c1);leg(616,326,71,0x504033)
  tub(315,303,95,111,true)
  tub(622,637,171,271)
 }else{
  for(const [x,y,a] of [[130,291,49],[429,197,36],[643,185,42]]){
   const p=ground(x,y),r=-p[2]*a/F
   box(p[0],257,p[2],r,514,r,wood[0])
   rod(add(p,r*.24,0,r*.507),add(p,r*.24,511,r*.507),r*.063,tar)
  }
  tub(271,251,45,49,true)
  tub(387,217,84,66)
  tub(405,228,58,33)
  tub(290,181,54,41)
  tub(489,193,101,87)
  leg(34,351,59,0x393733);leg(527,291,47,0x47382d);leg(579,273,48,0x3b342e)
  const waist=ground(559,286)
  k.part('t',waist[0],230,waist[2]+53,109,147,89,0xe2d6c1,.076)
  for(let i=0;i<7;i++)egg(waist[0],166+4.397*i,waist[2]+53,111,12,91,0xe5dcc4,.037*rand())
  rod([waist[0]-46,249,waist[2]+44],[waist[0]-61,147,waist[2]+49],31,linen)
  egg(waist[0]-61,132,waist[2]+49,23,34,19,0xad7553)
  tub(622,347,171,164)
 }

 // Cross-sections in the deck plane taper towards the sturgeon's rostrum.
 // High dorsal tail lobe, five longitudinal rows of scutes and paired barbels.
 function sturgeon(x,y,X,Y,r,belly=false){
  const nose=ground(x,y,r*.2),tail=ground(X,Y,r*.166)
  const dx=tail[0]-nose[0],dz=tail[2]-nose[2],length=Math.hypot(dx,dz)
  const samples=[[0,.097],[.046,.374],[.115,.636],[.207,.826],[.34,1],[.52,.977],[.693,.723],[.81,.392],[.911,.156],[1,.068]]
  function radius(t){
   let i=1
   while(i<samples.length-1&&samples[i][0]<t)i++
   const [u,a]=samples[i-1],[v,b]=samples[i]
   return r*T.MathUtils.lerp(a,b,(t-u)/(v-u))
  }
  function point(t,lift,side=0){
   const b=side+sin(PI*t)*(close?.14:-.027)*r
   return [nose[0]+t*dx-b*dz/length,lift,nose[2]+t*dz+b*dx/length]
  }
  const pos=[],colour=[],indices=[]
  function flesh(t,theta){
   const a=radius(t),v=cos(theta),u=sin(theta)
   return point(t,a*(1.015+.983*v),a*u)
  }
  const steps=96,rings=64
  for(let i=0;i<=steps;i++)for(let j=0;j<=rings;j++){
   const t=i/steps,u=j/rings*2*PI,v=sin(u)
   let pt=flesh(t,u)
   const cavity=belly&&t>.243&&t<.731?Math.sin((t-.243)*PI/.488):0
   if(cavity>0&&cos(u)>0)pt[1]-=Math.max(0,cavity-v*v*1.76)*r*.571
   pos.push(...pt)
   const col=belly?new T.Color(0xd4b890).lerp(new T.Color(0xffedc4),(.5+cos(u)*.5)*.81):
    new T.Color(0x263839).lerp(new T.Color(0xb9b69b),Math.max(0,(.119+v)*.761))
   col.multiplyScalar(.799+rand()*.291)
   colour.push(...col.toArray())
   const h=i*(rings+1)+j
   if(i&&j)indices.push(h-rings-2,h-1,h,h-rings-2,h,h-rings-1)
  }
  const g=new T.BufferGeometry()
  g.setIndex(indices);g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colour,3));g.computeVertexNormals()
  const sh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.312,metalness:.1}))
  sh.castShadow=sh.receiveShadow=true;scene.add(sh)
  const shade=belly?0xa78f6c:0x575c50
  function fin(a,b,c,fold,d=8,col=shade){
   for(let i=0;i<d;i++){
    const u=i/d,v=(i+1)/d
    const base=mix(a,b,u),edge=mix(c,fold,u)
    face(base,mix(a,b,v),mix(c,fold,v),edge,col)
    rod(base,edge,r*.011,col)
   }
  }
  fin(point(.861,r*.26),point(.943,r*.245),point(.957,r*.374,-r*.417),point(1.09,r*.541,-r*.831))
  fin(point(.882,r*.115),point(.937,r*.123),point(.979,r*.062,r*.478),point(1.01,r*.027,r*.626))
  if(!belly)fin(point(.648,r*1.072,-r*.648),point(.781,r*.689,-r*.424),point(.772,r*1.344,-r*1.104),point(.816,r*.817,-r*.649))
  for(let j of [-1,1]){
   fin(point(.219,r*.433,r*.74*j),point(.313,r*.405,r*.689*j),point(.337,r*.154,r*1.33*j),point(.406,r*.062,r*1.523*j),13)
   const p=point(.123,r*.799,r*j*.608)
   if(belly)continue
   egg(...p,r*.161,r*.159,r*.161,iron)
   egg(...add(p,0,r*.021,r*.054),r*.103,r*.107,r*.123,0x211c16)
   egg(...add(p,-r*.029,r*.071,r*.093),r*.021,r*.018,r*.021,linen)
   for(let i=0;i<2;i++)rod(point(.06,r*.184,r*(.142+i*.116)*j),point(.035,r*.054,r*(.247+i*.145)*j),r*.027,0x8c8162)
   for(let u of [.139,.164]){
    let a=flesh(u,.53*j)
    for(let i=1;i<=8;i++){
     const b=flesh(u-.009*sin(i*.434),j*(.53+.24*i))
     rod(a,b,r*.021,belly?0xa98b68:0x43514a)
     a=b
    }
   }
  }
  if(!belly){
   for(const [angle,N] of [[-.85,14],[-.046,32],[1.098,35],[-1.954,33],[2.451,31]])for(let j=0;j<N;j++){
    const a=.168+.703*j/N,b=a+.583/N,offset=angle+.077*sin(PI*a)
    const p=flesh(a,offset),q=flesh(b,offset),size=radius(a)*.075
    const peak=add(mix(q,p,.679),0,size*.819)
    face(p,flesh(a+.281/N,offset+.074),q,peak,0xafac92)
    face(p,peak,q,flesh(a+.281/N,offset-.074),0xd6c6a2)
    egg(...peak,size*.679,size*.402,size*.768,0xb7af8e)
   }
  }else{
   // Opened belly. The dorsal surface is underneath. Two lifted lips surround
   // the visible roe, held away from the ventral midline with a single hand.
   const lip=(u,sg)=>{const a=.228+.584*u,v=Math.pow(Math.max(0,sin(u*PI)),.81)
    return point(a,r*(1.563-.49*u)+v*r*(sg===-1?.886:.009),r*v*sg*(sg===-1?.765:.841))}
   for(const sg of [-1,1]){
    patch(53,12,(u,v)=>{const a=.228+.584*u,b=flesh(a,sg*1.281)
     return add(mix(b,lip(u,sg),v),0,sin(PI*v)*(.044+sin(PI*u)*.077)*r)},0xe6cc9d)
    patch(53,8,(u,v)=>{const a=.228+.584*u
     return mix(lip(u,sg),point(a,r*(1.436-.49*u),sg*r*.311),v)},0xb0835d)
    for(let i=0;i<53;i++)rod(lip(i/53,sg),lip((i+1)/53,sg),r*.023,0xefddb9)
   }
   for(let j=0;j<2520;j++){
    const u=rand(),a=.245+.536*u,span=Math.pow(Math.max(0,sin(u*PI)),.61)
    const b=(rand()-.5)*1.252
    const h=r*(1.519-.538*u)+span*r*(.574-b*b*.731)+rand()*r*.02
    egg(...point(a,h,b*span*r),r*.052,r*.043,r*.054,choose([0x605341,0x39352f,0x65594b,0x897253,0x564835]))
   }
   const mouth=flesh(.132,1.012)
   egg(...mouth,r*.446,r*.668,r*.368,0xad8a5e,.379)
   egg(...add(mouth,.008*r,.026*r,r*.087),r*.362,r*.568,r*.345,0x483129,.379)
  }
 }
 if(!close){
  sturgeon(124,478,157,308,22.72)
  sturgeon(110,506,377,343,15.77)
  sturgeon(304,534,558,377,27.295)
 }else{
  sturgeon(-12,565,419,424,32.848,true)
  const skin=0xbc7952,lit=0xc98a63
  const shoulder=ray(172,-122,374),cuff=ray(220,137,313),wrist=ray(219,201,304)
  rod(shoulder,cuff,45,0x957657,'t')
  for(let i=0;i<7;i++){
   const u=.604+i*.054
   const p=mix(shoulder,cuff,u)
   egg(...p,37+rand()*5,10,35,choose([0x9d805f,0xb19673,0xa38a66]),-.181+rand()*.286)
  }
  rod(cuff,wrist,19,skin,'t')
  egg(...wrist,16,24,17,skin,-.11)
  const palm=ray(225,234,296)
  egg(...palm,14.4,19.3,9.82,skin,.076)
  for(let j=0;j<4;j++){
   const x=207+j*13.8,y=316-6*Math.abs(j-1.6),a=ray(x,248,294+j*.876),b=ray(x+6,279-2*j,289+j*1.77),tip=ray(x+7,y,292+j*1.184)
   rod(a,b,6.773,skin,'t');egg(...a,6.858,7.41,6.834,lit)
   rod(b,tip,5.699,lit,'t');egg(...b,5.715,6.242,5.585,skin);egg(...tip,4.73,5.662,4.93,lit)
   egg(...add(tip,0,.649,1.946),3.457,3.911,1.295,0xd59b77)
   rod(add(a,-.25,4,1.516),add(palm,0,9,7),.584,0xcd8963)
  }
  rod(add(palm,-7,4),ray(192,257,312),6.662,skin)
  rod(ray(192,257,312),ray(186,274,318),5.514,skin)
 }
 finish()
 return {scene,camera}
}
