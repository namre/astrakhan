// The railway crossing, floating wharf and fishing boats in Nansen's 1925 photographs.
// The site plans locate the district. Lens, distances and colours are estimated.
// The camera principal point is offset vertically: keep the pier piles upright.
// Control points in the source frame are in 1/700ths, distances in metres.
import * as T from 'three'
import { Water } from 'three/addons/objects/Water.js'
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
  vec2 uv=vec2(loc.x+loc.y*.05,loc.z+loc.y);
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
const iron=0x383c3e, line=0x564738, tar=0x3c302b, ochre=0xce9b64, hemp=0xb39665, linen=0xe6d6ad
const mix=(a,b,f)=>a.map((v,i)=>v+(b[i]-v)*f)
const view={
 // scan dimensions, horizon, focal length, eye, camera roll, shadow extent, fog density
 233:[3768,3641,211,780,3.55,.006,16,.006],
 234:[3759,3683,367,792,2.1,.068,45,.004],
 235:[3734,3726,399,795,3,.025,67,.0032],
 236:[3750,3726,353,755,2.31,.016,7,.006],
 237:[960,960,158,740,2.17,.003,8,.009],
 238:[960,939,158,785,2.24,.043,9,.007],
 239:[960,967,268,741,2.18,-.034,14,.01]
}

export function boatShot(n){
 const [w,h,hor,F,H,roll,area,haze]=view[n],scene=new T.Scene(),camera=new T.PerspectiveCamera(360/PI*Math.atan(350/F),w/h,.09,1050)
 camera.setViewOffset(700*w/h,700,0,350-hor,700*w/h,700)
 camera.position.y=H;camera.rotation.z=roll
 let seed=n+6286
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),choose=a=>a[Math.floor(rand()*a.length)]
 // Back-project points at specified range, or onto horizontal surfaces at set heights.
 const ray=(x,y,d)=>[(x-350)*d*w/h/F,H-(y-hor)*d/F,-d]
 const ground=(x,y,a=0)=>ray(x,y,F*(H-a)/(y-hor))
 const sun=new T.DirectionalLight(0xffe6be,2.5)
 const aim=new T.Vector3(0,0,-area*.91),dir=new T.Vector3(n===238?.75:-.86,1.56,n===236||n===233?-.87:.48).normalize()
 sun.position.copy(aim).addScaledVector(dir,area*3)
 sun.target.position.copy(aim);sun.castShadow=n!==234
 Object.assign(sun.shadow.camera,{left:-area,right:area,bottom:-area,top:area,near:.02,far:area*6})
 sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0002;sun.shadow.normalBias=.012
 scene.add(sun,sun.target,new T.HemisphereLight(0xdaecff,0xd1ae94,1.89))
 scene.fog=new T.FogExp2(0xf4e7cd,haze)
 const up=new T.Mesh(new T.SphereGeometry(780,32,14),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 v;
  float noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);vec4 h=fract(sin(dot(i,vec2(23.5,77.3))+vec4(0.,23.5,77.3,100.8))*718.3);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
  void main(){vec3 u=normalize(v);vec2 p=u.xz*1.78/(max(0.,u.y)+.04);float c=noise(p)*.45+noise(p*2.7)*.32+noise(p*7.9)*.16+noise(p*21.)*.07;
  vec3 air=mix(vec3(.91,.814,.641),vec3(.195,.411,.665),smoothstep(.0,.51,abs(u.y)));
  gl_FragColor=vec4(mix(air,vec3(1.,.945,.862),smoothstep(.44,.8,c)*.72),1.);
  #include <colorspace_fragment>
  }`}))
 scene.add(up)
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
 const river=new Water(new T.PlaneGeometry(1040,1040),{textureWidth:n===234?576:1024,textureHeight:n===234?576:1024,waterNormals:normals,sunDirection:dir,sunColor:0xffe6bc,waterColor:0x406367,distortionScale:n===234||n===235?6.6:1.99,fog:true})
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
   return vec4(r*${n===234||n===235?'1.16':'.584'},1.,1.);
  }`).replace('vec3 outgoingLight = albedo;',`
  vec3 outgoingLight = mix(albedo,vec3(.036,.103,.119),.347);
  outgoingLight*=.832-.676*surfaceNormal.z+.238*surfaceNormal.x;
  outgoingLight+=vec3(.852,.77,.67)*smoothstep(.225,.52,-surfaceNormal.z);
  `)
 river.rotation.x=-PI/2;river.material.uniforms.size.value=5.6;scene.add(river)

 let k=new Kit(scene,true)
 const box=(...a)=>k.box(...a),egg=(...a)=>k.egg(...a),rod=(...a)=>k.rod(...a)
 const add=(a,x=0,y=0,z=0)=>[a[0]+x,a[1]+y,a[2]+z]
 function cable(a,b,r=.012,col=line,sag=.08,count=8){
  let p=a
  for(let i=1;i<=count;i++){const f=i/count,q=add(mix(a,b,f),0,-4*sag*f*(1-f));rod(p,q,r,col);p=q}
 }
 // Triangulated patches for cloth, planking and fish. Normals follow actual seams.
 let positions=[],colors=[],animate=null
 function face(a,b,c,d,colour){
  let col=new T.Color(colour)
  for(const p of d?[a,b,c,a,c,d]:[a,b,c]){positions.push(...p);colors.push(col.r,col.g,col.b)}
 }
 function patch(nx,ny,pos,col){
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)face(pos(i/nx,j/ny),pos((i+1)/nx,j/ny),pos((i+1)/nx,(j+1)/ny),pos(i/nx,(j+1)/ny),typeof col==='function'?col(i,j):col)
 }
 function bridge(x,z,l,rise,level,count,turn=0){
  k.push(x,0,z,turn)
  const span=l/12,thick=l/239
  for(let s=0;s<count;s++){
   const a=s*l
   for(const side of [-.045*l,.045*l]){
    const crown=t=>[a+t*l,level+rise*(.08+3.68*t*(1-t)),side]
    box(a+l/2,level,side,l,.013*l,thick*1.53,0x504637)
    box(a+l/2,level+.009*l,side,l,.003*l,thick,0x80664f)
    for(let i=0;i<12;i++){
     const p=crown(i/12),q=crown((i+1)/12),foot=[p[0],level,side]
     rod(p,q,thick*1.63,iron,'b');rod(p,foot,thick,iron,'b')
     rod(i<6?p:q,[i<6?q[0]:p[0],level,side],thick*.88,iron,'b')
     rod(p,[p[0],p[1],-side],thick*.82,iron)
     rod(p,[q[0],q[1],-side],thick*.52,iron)
     if(i%3===0)rod(foot,[p[0],level+.046*l,side],thick*.58,line)
     for(let j=0;j<4;j++)rod([p[0]+span*j/4,level,side],[p[0]+span*j/4,level+.017*l,side],thick*.32,iron)
    }
   }
   box(a+l/2,level,0,l,thick,.09*l,iron)
  }
  for(let s=0;s<=count;s++){
   const x=s*l
   box(x,level*.46,0,.052*l,level*.96,.14*l,0x907b62)
   for(let j=0;j<14;j++)box(x,level*(.03+j*.066),0,l*(.069-.0012*j),level*.063,.148*l,choose([0xa98e74,0xa08a6d,0xb19a81]))
   box(x,level*.928,0,.069*l,level*.055,.168*l,0x725e4c)
   box(x,level+.014*l,0,.029*l,.024*l,.042*l,wood[1]);box(x,level+.028*l,0,.037*l,.006*l,.05*l,iron)
  }
  k.pop()
 }
 function bank(d,x1,x2,height=5){
  box((x1+x2)/2,.27,-d,x2-x1,.66,4,0x806853)
  for(let x=x1;x<x2;x+=height*(.18+rand()*.32)){
   const h=height*(.45+rand()*.73),z=-d+rand()
   rod([x,.32,z],[x,h*.76,z],h*.049,line)
   for(let j=0;j<4;j++)k.part('l',x+(rand()-.5)*h*.48,h*(.45+rand()*.3),z-rand()*h*.4,h*.58,h*(.49+rand()*.23),h*.46,choose([0x475e42,0x667645,0x74864a,0x868857]))
  }
 }
 function building(x,z,w,h,d,c,roof=true,y=0){
  box(x,h/2+y,z,w,h,d,c)
  const front=z+d/2,rows=Math.max(1,Math.floor(h/3)),bays=Math.floor(w/2.5)
  for(let i=0;i<rows;i++){
   for(let j=0;j<bays;j++){
    const u=x-w/2+w/bays*(j+.5),v=y+h/rows*(i+.48)
    box(u,v,front,1.1,1.86,.19,0xe3ccaa)
    box(u,v,front+.075,.86,1.59,.08,0x434443)
    box(u,v,front+.133,.06,1.59,.05,linen);box(u,v+.35,front+.133,.86,.06,.05,linen)
   }
   box(x,y+h/rows*(i+1)-.18,z,w+.15,.23,d+.18,linen)
  }
  if(roof){
   const b=[x-w/2,h+y,z+d/2],e=[x+w/2,h+y,z+d/2],a=[x-w/2+1,h+y+d*.24,z],f=[x+w/2-1,h+y+d*.24,z]
   face(b,a,f,e,0x736457);face(b,a,add(b,0,0,-d),null,0x6a5746);face(e,f,add(e,0,0,-d),null,0x735a48)
   box(x+w*.28,y+h+1.5,z,.65,3,.6,wood[2])
  }
 }


 // Barrow has one iron-rimmed wheel, two rear legs, two outboard handles.
 function barrow(x,z,yaw,s=1,y=.74,loaded=false){
  k.push(x,y,z,yaw,s)
  for(const a of [-1,1]){
   rod([a*.18,.18,.09],[a*.31,.81,-1.54],.07,wood[0],'b')
   rod([a*.264,.04,-.83],[a*.248,.54,-.74],.054,iron)
   rod([a*.265,.04,-.83],[a*.224,.352,-.45],.024,iron)
   box(a*.28,.442,-.47,.038,.057,1.05,tar)
   for(let j=0;j<4;j++)box(a*(.233+j*.03),.512+.102*j,-.461,.047,.099,1.03+j*.099,choose(light),-a*.279)
   for(const u of [-.97,.04])rod([a*.25,.444,u],[a*.368,.896,u+Math.sign(u)*.165],.033,iron,'b')
   rod([a*.35,.87,.237],[a*.35,.87,-1.13],.034,line,'b')
   for(let j=0;j<3;j++)k.part('c',a*(.27+j*.04),.5+j*.139,.066+j*.06,.019,.081,.019,iron,Math.PI/2)
  }
  for(const a of [-1,1])for(let j=0;j<4;j++)box(0,.52+.1*j,-.46+a*(.52+.049*j),.49+j*.064,.114,.036,choose(wood),0,0,a*.446)
  box(0,.48,-.46,.51,.07,1.07,iron)
  k.part('ring',0,.19,.09,.414,.414,.48,iron,0,PI/2);k.part('c',0,.19,.09,.084,.45,.084,iron,PI/2)
  for(let j=0;j<6;j++)rod([0,.19,.09],[0,.19+.185*sin(tau*j/6),.09+.185*cos(tau*j/6)],.016,iron)
  if(loaded)for(let j=0;j<9;j++){
   const x=(rand()-.5)*.414
   k.part('o',x,.791,-.457,.113,.121,.966,0xa69b85,0,rand()*.077,.223)
   if(j<3){
    const t=.946+rand()*.149
    rod([x,.816,-.086],[x+.033,t,.046],.051,0x897e68,'t')
    for(let i of [-1,1])rod([x+.033,t-.047,.036],[x+i*.047,t+.103,.058],.039,0x8c7c62,'t')
   }
  }
  k.pop()
 }
 const flesh=0xac7251
 function porter(foot,size=1,angle=0,style=0,bend=0,actions=[],pants=0x4d4641){
  const shirt=[0xddd4bd,0x546064,0x9b805f,0x95745a,0xe4dbba,0x53463c,0x9c9b8a,0x605049][style]
  const [x,b,z]=foot
  const toLocal=p=>{
   let dx=(p[0]-x)/size,dz=(p[2]-z)/size
   return [dx*cos(angle)-dz*sin(angle),(p[1]-b)/size,dz*cos(angle)+dx*sin(angle)]
  }
  k.push(x,b,z,angle,size)
  const waist=.93-.13*bend,lt=cos(bend),st=sin(bend)
  for(const s of [-1,1]){
   const ankle=[.18*s,.12,s*.081],knee=[.156*s,.509,.054+bend*.116+s*.051]
   egg(ankle[0],.07,ankle[2]+.057,.154,.146,.36,tar)
   box(ankle[0],.022,ankle[2]+.05,.133,.036,.272,tar)
   rod(ankle,knee,.176,0x393330,'w')
   rod(add(knee,0,-.05),knee,.216,tar)
   egg(...knee,.201,.18,.204,pants)
   rod(knee,[s*.101,waist+.024,0],.245,pants,'w')
   for(let j=0;j<3;j++)k.part('o',...add(ankle,0,.03+j*.043),.183,.038,.2,0x494138,(rand()-.5)*.38)
  }
  egg(0,waist-.041,0,.426,.318,.355,pants)
  k.push(0,waist,0,0,1,0,bend)
  egg(0,.265,0,.465,.683,.353,shirt)
  k.part('w',0,.301,0,.461,.46,.318,shirt)
  egg(0,.49,0,.57,.228,.315,shirt)
  egg(0,.077,0,.451,.16,.34,shirt)
  if(style!==1)k.part('c',0,.024,0,.432,.06,.36,tar)
  for(let i=0;i<5;i++){
   k.part('o',.051,.34+i*.046,.16,.019,.019,.02,wood[0])
   k.part('o',-.012,.16+i*.028,.146,.34,.079,.053,shirt,-.17+i*.06)
  }
  if(style===1)for(let i=-5;i<=5;i++){
   const a=i/5,zz=.167*Math.sqrt(1-a*a*.81)
   rod([a*.165,0,zz],[a*.212,.529,zz],.018,0xd1bb93)
   rod([a*.165,0,-zz],[a*.212,.529,-zz],.018,0xd1bb93)
  }
  rod([0,.502,0],[0,.657,.029],.156,flesh)
  k.part('w',0,.57,.017,.23,.076,.24,shirt)
  k.push(0,.719,.061,0,1,0,.15-bend*.42)
  egg(0,.013,0,.228,.292,.249,flesh)
  egg(0,.057,-.039,.24,.221,.209,0x4a3628)
  for(const a of [-1,1]){
   egg(.107*a,-.009,0,.046,.078,.045,flesh)
   egg(.048*a,.003,.111,.032,.016,.016,0x352621)
   egg(.048*a,.024,.111,.049,.015,.018,tar,-a*.136)
  }
  egg(0,-.021,.12,.038,.067,.048,flesh)
  egg(0,-.066,.099,.098,.024,.028,tar)
  if(style===1||style===2||style===5)egg(0,-.111,.062,.166,.149,.124,tar)
  if(style!==6&&!(n===238&&style===0&&size===.777)){
   let cap=style===3?0xa38c65:style===0?0xccc1a1:0x393634
   k.part('c',0,.108,0,.26,.073,.27,tar)
   if(style===3){
    egg(0,.116,0,.312,.202,.32,cap)
    egg(0,.065,0,.428,.03,.441,cap)
   }else{
    egg(0,.139,.029,.309,.134,.314,cap,-.096)
    egg(0,.085,.134,.226,.025,.166,cap,0,0,.18)
   }
  }
  k.pop();k.pop()
  for(let i=0;i<2;i++){
   const side=i*2-1,shoulder=[side*.225,waist+lt*.49,st*.49],hand=actions[i]?toLocal(actions[i]):[side*.254,waist+.018,.161]
   const elbow=add(mix(shoulder,hand,.49),side*.089,hand[2]>.37?-.09:-.044,hand[2]>.4?.026:-.17)
   egg(...shoulder,.191,.204,.192,shirt);rod(shoulder,elbow,.173,shirt,'t');egg(...elbow,.163,.167,.164,shirt)
   const rolled=style===2||style===4||style===6
   rod(elbow,hand,rolled?.101:.132,rolled?flesh:shirt,'t')
   rod(mix(elbow,hand,.02),mix(elbow,hand,.16),.154,shirt)
   egg(...hand,.096,.137,.106,flesh)
   egg(...add(hand,-side*.049,0,.023),.036,.084,.045,flesh)
  }
  k.pop()
 }
 function fish(x,z,length,yaw,level=.74,sturgeon=false){
  const reach=length*.5,c=cos(yaw),s=sin(yaw),col=n===238?choose([0xa19b83,0xb5b093,0xd1c9a9,0x8c8f89]):choose([0x6a716c,0x5c635f,0x74776c,0x555d59]),belly=choose([0xd7cfb4,0xe5dcc3,0xcebb95])
  function pt(u,v=0,w=0){
   const f=(u-.5)*2*reach,d=(w+sin(u*PI)*.043)*length
   return [x+c*f-d*s,level+(v+.056)*length,z+s*f+d*c]
  }
  function body(u,v){
   const a=v*tau,r=Math.pow(Math.max(.001,sin(u*PI)),.59)*(.093-.042*u)
   return pt(u*.97,cos(a)*r*.77,sin(a)*r)
  }
  patch(sturgeon?12:7,8,body,(i,j)=>j<2||j>=6?col:j===2||j===5?0xaba995:belly)
  face(pt(.807,.026,-.028),pt(1,.02,-.114),pt(.95),pt(1,.035,.077),col)
  face(pt(.67,.028,.034),pt(.78,.005,.107),pt(.82,.006,.02),null,col)
  if(sturgeon){
   for(let j=0;j<13;j++){
    const u=j/19+.16
    egg(...body(u,0),length*.018,length*.014,length*.017,0x948e7c)
    egg(...body(u,.215),length*.016,length*.012,length*.015,0xaba899)
   }
   for(const side of [-1,1]){
    face(pt(.21,.02),pt(.33,-.03,.11*side),pt(.324,.014),null,col)
    egg(...pt(.162,.032,side*.037),.016,.016,.016,iron)
   }
  }
 }
 function planks(width,start,end,level=.74,center=0,across=false){
  const n=Math.ceil((across?start-end:width)/.22),step=(across?start-end:width)/n
  for(let i=0;i<n;i++){
   const w=across?width:step-.004,d=across?step-.004:start-end
   const x=across?center:center-width/2+(i+.5)*step,z=across?start-(i+.5)*step:(end+start)/2
   box(x,level-.063+rand()*.003,z,w,.12,d,choose(wood))
   for(let t=0;t<4;t++)box(x+(rand()-.5)*w*.9,level+.001,z+(rand()-.5)*d*.91,across?rand()*w*.18:.009,.002,across?.006:d*rand()*.15,choose(wood))
   for(let t=-1;t<=1;t+=2)k.part('c',x+(across?t*(w/2-.14):0),level,z+(across?0:t*(d/2-.14)),.022,.008,.022,iron)
  }
 }
 // Bow and stern posts are anchors. Hull frames converge at them and get
 // progressively broader up each topside. Sail corners fix the original luff.
 function boat(bow,stern,beam,height,opts={}){
  const [x,y,z]=bow,dx=stern[0]-x,dz=stern[2]-z,len=Math.hypot(dx,dz),nx=-dz/len,nz=dx/len
  const p=(u,v=1,side=0)=>{const a=Math.max(0,sin(u*PI)),w=(.026+.474*a**.65)*beam*side*(.42+.58*v)
   return [x+u*dx+nx*w,y+(height*(1-.261*a**.68-.072*u)+.209)*v-.209,z+u*dz+nz*w]}
  const strips=opts.light?light:wood
  for(const side of [-1,1]){
   const cols=Array.from({length:7},()=>choose(strips))
   patch(16,7,(u,v)=>p(u,v,side),(i,j)=>j<2?tar:cols[j])
   for(let i=0;i<16;i++){
    for(let j=2;j<=7;j++)rod(p(i/16,j/7,side),p((i+1)/16,j/7,side),height*(j===7?.049:j===6?.026:.009),j===7?opts.trim||tar:j===6?hemp:0x5c3c2a,'b')
    if(i>0&&n!==239)rod(p(i/16,.24,side*.85),p(i/16,1,side*.94),.077,wood[1],'b')
   }
  }
  patch(14,1,(u,v)=>p(u,.467,v*2-1),()=>choose(strips))
  for(let i=1;i<6;i++)rod(p(i/6,.755,-1),p(i/6,.755,1),height*.14,choose(light),'b')
  for(const u of [0,1])rod(p(u,0),p(u,1.096),.135,tar,'b')
  if(opts.mast){
   const base=p(opts.base||.36,.41),top=add(base,opts.lean||0,opts.mast,0)
   rod(base,top,.123,wood[4],'t');rod(top,add(top,0,.21),.05,iron)
   for(let j=0;j<(n===236||n===239?0:3);j++)cable(p(j<2?.15:.64,1,j%2===0?-1:1),top,.015,line,.08)
   if(!opts.sail&&n!==236&&n!==239){
    let start=p(.026,1.29),end=p(.88,1.72)
    rod(start,end,.078,wood[3])
    for(let j=0;j<24;j++){
     let a=j/24
     rod(mix(start,end,a),mix(start,end,a+.047),.136+rand()*.084,j%5===0?hemp:linen)
    }
    cable(top,start);cable(top,end)
    if(opts.canvas){
     const shade=(u,v)=>{const a=mix(start,end,u);return add(a,-nx*(.21+v*beam*.358),-v*(height*(.622+.14*sin(16*u))+sin(u*PI)*.19)+.05*sin(37*u),-nz*(.21+v*beam*.358))}
     patch(25,6,shade,()=>choose([0xd9c7a6,0xe7d9bb,0xe1ceae]))
    }
   }
  }
  if(opts.rope)cable(p(.02,1.04),opts.rope,.036,hemp,.298,16)
  return p
 }


 // Last bridge spans seen from either end of the landing.
 function piers(){
  if(n===233){
   bridge(-62,-84,86,14.4,10.36,1)
   bridge(24,-84,30,7.2,10.36,3)
   bank(146,-95,120,8)
  }else if(n===236){
   bridge(-82,-61,61,13,9.33,1)
   bridge(-21,-61,21,5.48,9.33,4,.02)
   box(0,4.2,-61,3.8,8.4,6.434,wood[3])
   for(let j=0;j<20;j++)box(0,.202+j*.398,-61,3.98,.379,6.597,choose(light))
   box(0,7.99,-61,4.422,.88,7.239,wood[2])
   box(0,11.284,-61,2.447,3.064,3.114,wood[1])
   box(0,13.067,-61,3.029,.412,3.83,tar)
   box(0,11.447,-59.398,1.646,.963,.124,iron)
   bank(109,-90,105,6.6)
  }
 }
 function mooring(x,z,level=.74){
  k.part('t',x,level+.184,z,.384,.526,.384,tar)
  k.part('c',x,level+.427,z,.316,.089,.382,wood[1])
  for(let i=0;i<6;i++)k.part('ring',x,level+.049+i*.054,z,.418,.418,.433,hemp,0,0,PI/2-.039*i)
  cable([x,level+.33,z],[x+2.35,level+.035,z+1.57],.041,line,.096)
 }
 function ramp(a,b,w){
  const u=[b[0]-a[0],0,b[2]-a[2]],f=w*.5/Math.hypot(u[2],u[0]),r=[-u[2]*f,0,u[0]*f]
  const at=(s,v,h=0)=>add(mix(a,b,s),v*r[0],h,v*r[2])
  const length=Math.hypot(u[0],u[2]),n=Math.round(length/.211)
  for(let i=0;i<n;i++)rod(at((i+.5)/n,-1),at((i+.5)/n,1),length/n,choose(light),'b')
  for(let j of [-1,1]){
   rod(at(0,j,-.127),at(1,j,-.127),.191,tar,'b')
   for(let i=0;i<=6;i++)rod(at(i/6,j),at(i/6,j,.966),.069,wood[1])
   for(let h of [.48,.93])rod(at(0,j,h),at(1,j,h),.064,wood[3])
  }
 }
 if(n===234){
  // Square-cut sail. Peak and throat, the boom, five rows of stitched canvas.
  bank(169,-58,123,4.2)
  for(let i=0;i<5;i++)building(-48+i*28,-193-rand()*3,11,1.64+rand()*1.75,8,choose(light))
  for(let i=0;i<6;i++){
   const x=-47+i*13
   boat([x,0,-134],[x+8,0,-134],2,.93)
   k.part('o',x+3,.917,-134,6,2,2,choose(wood))
  }
  boat([14,0,-45],[11,0,-43.05],1.7,.798)
  for(const s of [-1,1])rod([12+s,.322,-44],[12+s,1.017,-44],.059,line)
  box(12,1.14,-44,3.54,.094,1.17,hemp)
  boat([-10,0,-41],[-11.3,0,-43],.64,.21)
  finish(scene)
  const sailboat=new T.Group()
  scene.add(sailboat);k=new Kit(sailboat,false)
  const bow=ray(291,443,25.62),stern=ray(195,425,37.63)
  bow[1]=stern[1]=0
  const p=boat(bow,stern,3.47,1.72,{mast:6.25,base:.535,sail:true,lean:.34,trim:0x42372e})
  rod(p(0,1.04),add(p(0,1.04),.56,.34,.62),.095,wood[1])
  cable(p(.991,.992),[-8.976,.219,-39.12],.028,tar,.19)
  const cloth=(u,v)=>{
   const dist=36-10*u
   const c=ray(229+65*u+5*u*(1-v),316-u*106+(83+70*u)*v,dist)
   return add(c,.59*sin(PI*u)*sin(PI*v)+.072*sin(tau*u*4)*v,-.27*sin(PI*u)*(1-.68*v),.58*sin(PI*v)*sin(PI*u))
  }
  const sailOffset=positions.length
  patch(42,24,cloth,i=>[0xe9d5a5,0xf1dfb6,0xe6d4ad,0xecdcb6,0xf5e2bc,0xe7d5af,0xe1cda8][Math.floor(i/6)])
  const sailEnd=positions.length
  rod(cloth(0,0),cloth(1,0),.088,line);rod(cloth(0,1),cloth(1,1),.064,wood[1])
  for(let u of [0,1])cable(cloth(u,0),p(1-u,1.08),.026,line)
  for(let j=0;j<4;j++)cable(cloth(.23+j*.17,.32),add(cloth(.23+j*.17,.32),.072,-.28,.069),.027,line)
  porter(p(.69,.681),.702,.692,2)
  for(let i=0;i<52;i++){
   const u=rand(),pt=p(u,.211,rand()>.5?1:-1)
   egg(pt[0],.025,pt[2],.109+rand()*.28,.016,.25,0xe7dccc)
  }
  const geo=finish(sailboat),attr=geo.geometry.getAttribute('position'),base=attr.array.slice()
  k=new Kit(scene,false)
  // Wave-induced pitch, roll, heave and light flapping along the loose foot.
  const pivot=new T.Vector3(-3.87,0,-31.85)
  animate=phase=>{
   sailboat.rotation.set(.013*sin(2*phase),.041*sin(phase),.056*sin(phase)+.013*sin(3*phase))
   sailboat.position.copy(pivot).sub(pivot.clone().applyEuler(sailboat.rotation))
   sailboat.position.y+=.091*sin(2*phase)+.054*sin(3*phase)
   for(let i=sailOffset;i<sailEnd;i+=3){
    const u=(base[i+2]+36)/10,amp=.117*Math.sin(PI*u)
    const ripple=amp*(sin(2*phase-1.42*base[i+1])-sin(-1.42*base[i+1]))
    attr.array[i]=base[i]+ripple
    attr.array[i+2]=base[i+2]+ripple*.58
   }
   attr.needsUpdate=true
   geo.geometry.computeVertexNormals()
  }
 }
 if(n===235){
  bank(348,-208,208,9);bridge(-157,-202,83.5,12.58,8.85,2)
  // Log rafts on the approach to the ice plant. Floats are tied across every fourth row.
  for(let j=0;j<7;j++){
   const a=[j*4.68-13.27,0,-56-j*2.7],b=[a[0]+32.1-j*.88,0,-10.6-j*4.62]
   for(let i=0;i<19;i++){
    let p=add(a,i*.253,.032+rand()*.065,-rand()*.46)
    let q=add(b,i*.253,.032+rand()*.065,-rand()*.65)
    rod(p,q,.249,choose(light))
    if(i===2||i===15)rod(add(p,0,.159),add(q,0,.159),.102,line)
   }
   for(let u=0;u<=1;u+=.18){
    const p=mix(a,b,u)
    rod(add(p,-.072,.166),add(p,4.91,.166),.136,tar)
    if(u<.5)rod(add(p,.168,0),add(p,.168,.63),.096,wood[2])
   }
  }
  k.push(27,0,-143,-.235)
  box(8,.571,0,61,1.43,18,0x80695b)
  for(let j=0;j<66;j++)rod([j-23,-.26,9.14],[j-23,1.69,9.16],.287,wood[0])
  box(8,1.66,9.13,65,.272,1.44,0x947963)
  for(let j=0;j<8;j++){
   const x=-13+j*3
   box(x,6.35,2.489,2.9,10.43,6.04,j<4?0x786454:0xdbc69e)
   for(let i=0;i<3;i++)box(x,i*2.88+3.46,5.53,.81,1.34,.08,0x554843)
  }
  box(-6,11.67,1,25,.59,10,linen)
  for(let j=0;j<4;j++)box(j*4-12,12.186,2,1.64,.46,1.25,wood[1])
  for(let j=0;j<6;j++){
   const x=-19+j*1.381
   rod([x,.69,6.8],[x,11.74,6.8],.12,tar)
   for(let i=0;i<9;i++)rod([x,i*1.346+.327,6.8],[x+1.358,i*1.346+1.47,6.8],.071,wood[2])
  }
  for(let i=0;i<9;i++)box(-15.53,i*1.346+.327,6.8,8.53,.097,.526,wood[3])
  k.part('t',8.02,11.7,1,2.54,23.4,2.54,0xad7352)
  for(let j=0;j<12;j++)k.part('c',8.02,22.93-1.6*j,1,1.731+j*.069,j===0?.47:.128,1.73+j*.069,0x90614b)
  k.part('c',-17,8,1,.54,16,.54,iron)
  building(24,-1,35,5.51,13,0xe6d2b1,true,1)
  k.pop()
  for(let i=0;i<24;i++)rod([-15+i*2.11,0,-117],[-14+i*2.11,.34,-116],.272,wood[0])
 }
 if(n===236){
  piers();planks(9.7,.08,-13,.74,0,true)
  for(let j=0;j<3;j++)boat([-5.1+j*4.55,0,-8],[-1+j*3,0,-19],2.65,1.39)
  barrow(-.419,-3.624,-.84,1.152,.725,true)
  porter(ground(528,746,.74),1.212,2.953,3,.04,[[.977,1.691,-3.547],[.363,1.905,-3.452]],0x393631)
  porter(ground(298,486,.74),1.324,.059,0,.043,[],0x363737)
  porter([-4.93,.781,-11.204],1.472,.297,5)
  barrow(-4.413,-11.178,.706,1.268,.748,true)
  porter(ground(404,474,.74),1.103,.593,4,.744,[[.064,1.72,-6.376],[.41,1.597,-6.384]])
  fish(.029,-6.332,.794,.038,1.576,true)
  porter(ground(744,643,.74),1.034,-1.234,0,.102)
  for(const u of [321,450,499,650]){
   const p=ray(u,460,6+(u%2)*2)
   rod(p,add(p,-.129,8.11),.086,wood[2])
   cable(add(p,0,4.19),add(p,-1.39,.38),.014)
  }
  for(let j=0;j<6;j++)box(-2.87,.815+j*.044,-6.384+j*.21,3.59,.096,.222,choose(wood))
  rod([-1.194,.8,-5.991],[-.736,1.228,-5.991],.056,wood[1])
  rod([-.518,.783,-8.367],[-.309,2.24,-8.54],.053,wood[2]);rod([-1.76,.711,-8.981],[-1.636,2.329,-8.862],.062,tar)
 }
 if(n===237){
  planks(10,.14,-7.2,.74,0,true)
  for(let i=0;i<4;i++)building(-11+i*8.27,-27,7.375,3.1+rand()*1.46,8,choose([0xbfa47b,0xc0ad99,0xbca487]))
  building(1.6,-18,5.51,2.382,3,wood[2],true,.986)
  box(-.8,1,-17.786,32,.68,5.38,wood[2])
  for(let i=0;i<36;i++)rod([i*.6-9,0,-15.025],[i*.6-9,1.23,-15.025],.166,tar)
  ramp([-.08,.678,-7.031],[5.694,1.39,-15.363],2.61)
  ramp([-8.143,.641,-8.07],[.572,1.39,-15.363],2.1)
  barrow(.06,-5.521,-.143,1,.74,true)
  barrow(-2.019,-4.891,-.594,1.13,.74,true)
  barrow(-1.052,-8.32,-1.07,.869,.998,true)
  porter(ground(29,353,.74),.989,.141,2)
  porter(ground(136,354,.74),1.121,.712,5)
  porter(ground(232,347,.74),1.123,.188,4,.065,[null,add(ground(232,347,.74),.058,1.723,.232)])
  porter([-.43,1.07,-10.65],.847,-.443,5)
  porter(ground(500,397,.74),1.034,-1.038,5,.487,[add(ground(500,397,.74),-.34,.68,.076)])
  porter(ground(635,504,.74),.964,-1.226,4,.218)
  porter(ground(741,697,.74),.886,-1.27,1,.135)
  rod(ground(511,478,.826),ray(681,333,2.724),.019,tar)
  const catchFish=[[168,418,1.27,1.073],[342,425,.851,.112],[423,432,1.163,.223],[368,467,1.176,-.431],[205,496,1.063,.538],[320,531,.988,.906],[484,517,1.295,.52],[475,600,1.15,.095],[88,633,.942,.41],[398,406,1.036,.685]]
  for(let [x,y,len,yaw] of catchFish){
   const [u,,z]=ground(x,y,.8)
   fish(u,z,len,yaw,.752+rand()*.013,true)
  }
 }


 if(n===238){
  bank(131,-102,108,8)
  boat([-2.63,0,-6.45],[-5.199,0,-11.22],2.42,1.81,{mast:7})
  boat([-1.98,0,-5.398],[5.16,0,-4.88],2.39,1.03)
  const deckZ=-4.295
  planks(8,.63,deckZ,.74,0,false)
  for(let i=0;i<2;i++)rod([-3,.53+i*.17,deckZ],[4,.53+i*.17,deckZ],.198,wood[3])
  for(let i=0;i<7;i++)box(-3.996+i*.195,1.121,-9.41,.162,.09,2.38,wood[2])
  box(-4,1.573,-10.079,3.319,1.435,2.57,0xd3c19d)
  boat([-2.791,0,-8.65],[-4.946,0,-14.5],3.284,1.628,{trim:tar})
  for(let i=0;i<=7;i++)rod([-5.72+i*.456,2.191,-8.536],[-5.72+i*.456,2.649,-8.536],.031,tar)
  for(const y of [2.609,2.216,1.708])rod([-5.72,y,-8.536],[-2.526,y,-8.536],.044,iron)
  for(let j=0;j<5;j++)rod([-2.381,1.245+j*.16,-9.035],[-2.422,1.245+j*.16,-11.147],.04,tar)
  box(-4,3.889,-9.782,3.46,.096,2.78,0xd7bd97)
  for(const s of [-1,1])rod([-4+s*1.508,2.19,-8.58],[-4+s*1.508,3.88,-8.58],.065,iron)
  porter([-3.59,2.298,-9.106],.734,.118,4)
  porter(ground(37,472,.74),.777,1.456,0,.248)
  const skirt=ground(37,472,.74)
  k.part('t',skirt[0],1.143,skirt[2],.548,.591,.55,wood[3])
  egg(skirt[0]+.14,1.978,skirt[2]+.04,.184,.259,.215,tar)
  k.part('w',skirt[0]+.113,1.855,skirt[2]+.032,.14,.088,.153,tar,0,0,.051)
  mooring(.829,-3.744,.74)
  for(let j=0;j<74;j++){
   const x=-1.945+rand()*2.618,z=-4.19+rand()**1.49*1.211
   fish(x,z,.245+rand()*.209,rand()*tau,.748+rand()*.012)
  }
  fish(-1.21,-2.631,.374,.462,.752)
  fish(-.668,-2.866,.273,-.364,.751)
  const tl=ray(354,287,3.88),tr=ray(592,243,4.139),back=ray(496,287,5.135)
  const a=ground(306,445,.74),b=ground(659,417,.74)
  porter(a,.845,1.341,2,.629,[tl,add(tl,.153,-.026,.06)])
  porter(b,.95,-1.346,4,.316,[add(tr,-.095,-.057,.011),tr],0x846546)
  porter([.951,.57,-5.719],1.013,-.442,2,.313,[add(back,-.102,-.019,.031),add(back,.147,.05,-.067)])
  porter([1.511,.478,-6.417],.816,-.121,0,.259)
  const bottom=ray(447,399,3.93)
  const net=(u,v)=>{
   const a=mix(tl,tr,u),q=add(mix(a,mix(add(bottom,-.276),add(bottom,.194),u),v),-.052*sin(v*PI),-sin(PI*u)*(.207-v*.089)+.044*sin(PI*u*7)*v,sin(v*PI)*.071+sin(u*PI)*.091)
   return q
  }
  for(const s of [-1,1]){
   const edge=u=>net((s+1)/2,u)
   rod(edge(0),edge(1),.044,line);rod(edge(0),back,.034,wood[2])
   for(let j=0;j<16;j++)rod(net(j/16,s<0?0:1),net((j+1)/16,s<0?0:1),.017,tar)
   for(let j=-13;j<40;j++){
    for(let i=0;i<13;i++){
     let u=(j+i*s)/27
     if(u<0||u>1)continue
     rod(net(u,i/13),net(u+s/27,(i+1)/13),.0064,tar)
    }
   }
  }
  for(let i=0;i<11;i++)fish(bottom[0]+rand()*.18-.121,bottom[2]+rand()*.139-.188,.322+rand()*.112,rand()*.665,.883+rand()*.347)
  rod([1.107,.826,-3.654],[2.603,.812,-1.49],.036,wood[3]);rod([1.093,.783,-3.649],[2.569,.762,-1.387],.023,tar)
 }
 if(n===233){
  piers()
  planks(6.6,.02,-28,.76,-4.60,true)
  box(-1.419,.332,-13.968,.241,.611,27.979,tar)
  for(let j=0;j<37;j++){
   const a=ground(89+rand()*104,359+rand()*132,.762)
   fish(a[0],a[2],.273+rand()*.33,rand()*PI,.777)
  }
  for(let i=0;i<10;i++)porter([-7.445+(i%5)*1.043,.76,-21+(i%2)*2.8+1.91*Math.floor(i/5)],.944,.153+rand(),i%7,rand()*.71)
  barrow(-3.58,-9.46,.032,.987,.765,true)
  porter(ground(120,455,.76),.928,-2.821,2,.897)
  porter(ground(54,433,.76),.947,.506,0,.256)
  porter(ground(210,398,.76),.99,1.38,4,1.137,[[-1.385,1.123,-11.76],[-1.251,1.04,-11.16]])
  rod([-.33,.879,-9.548],[-1.465,.707,-11.115],.34,wood[2],'b')
  const a=boat([.543,0,-15.937],[-.156,0,-6.99],1.981,1.297,{mast:9,lean:-.176})
  boat([-.333,0,-7.161],[4.673,0,-3.66],1.774,.937,{rope:[-.82,.766,-6.39]})
  boat([1.477,0,-8.227],[5.491,0,-16.22],2.5,1.461,{mast:9.178,canvas:true,rope:[-.88,.775,-12.196]})
  boat([1.515,0,-13.355],[3.478,0,-23.92],1.98,1.366,{mast:9.132})
  boat([-.041,0,-13.885],[-.947,0,-27.21],2.511,1.466,{mast:10.317})
  boat([-2.728,0,-20.3],[-1.668,0,-34.69],2.436,1.847,{mast:11.77})
  boat([3.845,0,-9.033],[5.437,0,-17.35],2.04,1.47,{mast:8.327})
  for(let i=0;i<73;i++)fish(-.51+rand()*.965,-11.76+rand()*3.45,.37+rand()*.429,rand()*tau,.867+rand()*.231)
  for(let j=0;j<9;j++)rod([-.077,.661+j*.027,-8.149],[-1.686,.734+j*.045,-8.211],.084,wood[0])
  rod([-.311,.867,-7.568],[2.936,.805,-5.362],.061,wood[3]);rod([1.738,.728,-8.319],[4.684,.613,-6.184],.083,wood[4])
  cable([-.158,.91,-7.24],[.577,.803,-6.239],.028,hemp,.453)
  for(let i=0;i<11;i++)fish(-1.442-rand()*.193,-4.926-rand()*.493,.319,rand()*PI,.776)
  porter([.682,.619,-12.16],.963,-1.164,1,.433)
  porter([2.593,.753,-10.835],.946,-1.534,4,.116)
  porter([4.253,.891,-11.626],.974,-1.68,6)
  porter([-.934,1.393,-19],.818,-.136,6)
  for(let j=0;j<7;j++){
   const u=rand()
   cable([-.927,.756,-14.329+u*5.45],a(u,1.087,-1),.018,hemp,.239)
  }
  for(let j=0;j<5;j++){
   const x=-2.76+rand()*6.67,d=12.78+rand()*11.417
   rod([x,.754,-d],[x-.372,8.314,-d],.069,wood[j])
  }
  rod([-.311,.876,-10.812],[1.924,6.035,-12.588],.114,wood[4])
  box(-1.955,1.689,-30.841,4.928,2,6.221,wood[3])
  box(-1.955,2.825,-30.841,5.16,.228,6.483,linen)
 }
 if(n===239){
  bank(85,-60,59,3.4)
  for(let j=0;j<9;j++)building(-24+j*6.722,-48-rand()*3,6.35,2.51+rand()*3.87,6,choose([0xd4b898,0xcfac85,0xb99774]))
  planks(43,-16,-20,1.231)
  for(let j=0;j<41;j++){rod([j-20,-.311,-16],[j-20,1.329,-16],.221,wood[1]);rod([j-20,1.064,-16.181],[j-20+.672,.043,-16.181],.081,wood[2])}
  ramp([-4,.92,-10.22],[4,1.168,-16],1.977)
  for(let j=0;j<6;j++){
   let x=-6.637+j*2.345
   boat([x,0,-8.4],[x-.376,0,-15.361],1.983,1.351,{mast:7.7,lean:-.12,canvas:j%2===0})
   porter([x-.31,.77,-11.45],.81,.46,j,.277)
  }
  boat([1.603,0,-5.752],[-1.98,0,-8.34],1.01,1.111,{mast:6.998,canvas:true})
  boat([1.793,0,-4.65],[-4.291,0,-6.824],1.664,1.077,{mast:6.81,base:.323,canvas:true})
  boat([1.38,0,-4.389],[-4.238,0,-4.574],1.13,1.091,{mast:7.714,base:.087,lean:.111,canvas:true})
  porter([1.121,.844,-4.619],.63,1.295,1,.242)
  const a=boat([.387,0,-4.064],[-3.814,0,-3.256],1.241,1.379,{mast:6.726,base:.084,lean:-.808,light:true})
  for(let j=0;j<58;j++){
   const pt=a(.187+rand()*.4,.974,rand()*.418-.227)
   fish(pt[0],pt[2],.173+rand()*.129,rand()*tau,pt[1]-.016+rand()*.037)
  }
  const edge=(u,v)=>add(mix(a(.276,1.734),a(.656,1.794),u),0,-v*(.688+.221*sin(PI*u))+.044*sin(u*19.583),.192+.354*v+.074*sin(tau*u*4))
  patch(42,8,edge,0xdfd1b3)
  for(let i=0;i<4;i++)cable(a(.18,3.417),a(.058+i*.065,1.05,1),.01,hemp)
  for(let j=0;j<5;j++)rod([ .023,1.783+j*.008,-3.728],[-1.93,1.62+j*.012,-3.029],.025,wood[4])
  cable([.162,1.419,-3.087],[1.47,1.274,-4.338],.021,hemp,.242)
  rod([1.585,2.135,-5.761],[.072,2.925,-5.261],.081,wood[5])
  for(let i=0;i<3;i++){
   const x=-1.451+i*1.514,d=-5.417-i*1.06
   rod([x-1,2.022,d],[x+.968,1.686,d],.068,wood[1])
   cable([x,4.944,d],[x-.954,2.022,d],.014,hemp)
   const sail=(u,v)=>[x+1.71*u-.947+.024*sin(v*PI*3),2.011-u*.268-.608*v-.227*sin(u*PI)*v+.021*sin(u*tau*5),d+.051*sin(u*tau*6)+.142*v]
   patch(44,11,sail,(i,j)=>i%11===0?0xc2ac8a:0xdfd1b3)
  }
  for(const x of [-1.873,-1.254,.008,1.125]){
   const z=-5.815+rand()*.59
   rod([x,.513,z],[x-.197,5.462,z],.081,wood[2])
   cable([x-.147,4.828,z],[x+.441,1.256,z],.011,line)
   cable([x-.146,3.956,z],[x-.414,1.588,z],.008,line)
  }
  cable([.298,1.47,-3.937],[1.317,1.276,-4.399],.016,hemp,.483)
  rod([-.791,1.475,-4.308],[.114,1.664,-3.852],.049,light[4])
 }
 finish(scene)
 function finish(parent){
 k.end()
 if(n!==234){const mat=surface();for(const obj of k.root.children)obj.material=mat}
 if(positions.length){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
  const geo=new T.Mesh(g,n===234?new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}):surface(true))
  geo.castShadow=geo.receiveShadow=true;parent.add(geo);positions=[];colors=[];return geo
 }
 }
 return {scene,camera,update(t){river.material.uniforms.time.value=t*tau/6;animate?.(t*tau/6)}}
}
