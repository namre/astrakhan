// The two elevations facing the camera are independent of the general block
// generator. The printed side of each fascia is on the outside of its lot.
import * as T from 'three'
import {ivory,white,umber,wood,coal,gold} from './architecture'
import {PI,hash} from './figures'

function fromLot(u,v){
 return [-3+u*Math.cos(.631)-v*Math.sin(.631),-324+u*Math.sin(.631)+v*Math.cos(.631)]
}
const slate=0x46525b,base=0x998475,front=0xb57d58,plaster=0xf1dfbb
const sides=[-1,1]
export function edgeAt(k,a,i){
 const j=2*i,l=(j+2)%a.length
 const x=a[j],z=a[j+1],X=a[l],Z=a[l+1]
 k.push((x+X)/2,0,(z+Z)/2,-Math.atan2(z-Z,x-X))
 return Math.hypot(X-x,Z-z)
}
// Hipped sheet roof. Each eave sits on the same ring used by the street map.
// Attach one mesh per roof and share its untextured material between eras.
const iron=new T.MeshLambertMaterial({color:0x626963,flatShading:true,side:T.DoubleSide})
export function roof(k,a,h,from,to,height=2.41){
 const pts=[]
 const p=i=>[a[2*i],h+.05,a[i*2+1]],high=v=>[v[0],h+height,v[1]]
 const L=high(from),R=high(to)
 const near=v=>Math.hypot(L[0]-v[0],L[2]-v[2])<Math.hypot(R[0]-v[0],R[2]-v[2])?L:R
 for(let i=0;i<a.length/2;i++){
  const u=p(i),v=p((i+1)%(a.length/2)),A=near(u),B=near(v)
  pts.push(...u,...v,...A)
  if(A!==B)pts.push(...A,...v,...B)
  k.rod(u,A,.067,slate,'b')
 }
 k.rod(L,R,.106,slate,'b')
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 g.computeVertexNormals()
 const mesh=new T.Mesh(g,iron)
 mesh.castShadow=mesh.receiveShadow=true
 k.root.add(mesh)
}
export function drain(k,x,h,z=.41){
 k.part('c',x,h*.491,z,.139,h-.58,.139,slate)
 k.part('w',x,h-.305,z,.31,.41,.31,slate)
 k.rod([x,.282,z],[x,.108,z+.286],.158,slate)
 for(let y=.78;y<h-.37;y+=2.13)k.part('c',x,y,z,.182,.07,.182,0x293133)
}
// Shop windows have a dark back wall, merchandise behind the frame and a
// separate light catcher for the reflected sky in the fanlight.
export function showcase(k,x,w,top,door,i,depth=0){
 const h=door?.18:.64,f=top-.54,b=(h+top)/2
 k.push(x,0,depth)
 k.box(0,b,.155,w+.151,top-h+.114,.176,umber)
 k.box(0,b,.265,w,top-h,.087,door?0x19262b:0x283739)
 k.box(0,(top+f)/2,.323,w-.046,.493,.043,[0x617984,0x5b7376,0x405762][i%3])
 if(!door){
  k.box(0,h+.033,.383,w+.23,.131,.438,base)
  for(let r=0;r<2;r++){
   const y=h+.082+r*.638
   k.box(0,y,.342,w,.062,.113,wood)
   for(let j=0;j<4;j++){
    const seed=i*83+j+15*r
    if(hash(seed)<.18)continue
    const a=hash(seed+47)*.302+.14,u=(j-1.5)*w*.215
    const c=[0xc9a370,0x9a543b,0x537b63,0xe3c39c][seed%4]
    k.box(u,y+a/2+.033,.339,w*.166,a,.053,c)
    if(i%2===1)k.box(u,y+a*.55,.375,w*.119,a*.196,.039,0xf3ddad)
   }
  }
 }else{
  k.box(0,.134,.429,w+.215,.223,.741,base)
  for(const s of sides){
   k.box(s*w*.25,.527,.334,w*.48,.627,.073,wood)
   k.box(s*w*.25,.527,.379,w*.351,.43,.037,umber)
   k.box(s*.113,1.255,.422,.047,.32,.073,gold)
  }
 }
 for(const s of sides)k.box(s*(w/2-.022),b,.367,.059,top-h,.087,wood)
 k.box(0,b,.379,.066,top-h,.072,wood)
 k.box(0,f,.39,w,.087,.113,wood)
 k.pop()
}
function upper(k,x,lo,hi,w,style,i){
 const h=hi-lo,y=(hi+lo)/2
 k.box(x,y,.157,w+.287,h+.217,.171,ivory)
 k.box(x,y,.227,w+.088,h+.077,.069,umber)
 k.box(x,y,.274,w,h,.051,[0x30414d,0x445861,0x2d3f41,0x4f6165][i%4])
 k.box(x,y,.308,.065,h,.068,white)
 k.box(x,hi-h*.317,.327,w,.077,.068,ivory)
 k.box(x,lo-.091,.28,w+.42,.141,.434,white)
 if(style==='flat')return
 for(let s of sides)k.box(x+s*(w/2+.081),y,.245,.097,h+.046,.131,white)
 if(style==='round'){
  for(let j=0;j<9;j++){
   const t=(j-4)*.244
   k.box(x+Math.sin(t)*w*.656,hi-.128+Math.cos(t)*.518,.249,.19*w,.119,.265,white,-.5*t)
  }
  k.box(x,hi+.394,.321,.222,.266,.288,ivory)
 }else k.box(x,hi+.127,.192,w+.416,.155,.316,white)
}
export function cornice(k,w,h){
 for(const [d,a,b,c] of [[-.514,.082,.24,ivory],[-.35,.105,.36,white],[-.14,.186,.52,ivory],[0,.105,.72,slate]]){
  k.box(0,h+d,.169,w+.145,a,b,c)
 }
 const count=Math.floor(w/.72)
 for(let i=0;i<count;i++)k.box(w*((i+.5)/count-.5),h-.344,.287,.188,.225,.254,ivory)
}
function attic(k,w,h){
 k.box(0,h+.428,.088,w-.092,.852,.483,front)
 k.box(0,h+.867,.179,w+.112,.163,.561,white)
 for(let s of sides)k.box(s*(w/2-.238),h+.465,.276,.237,.934,.248,ivory)
 k.part('c',0,h+.787,.123,1.732,.371,1.732,ivory,0,0,PI/2)
 k.part('c',0,h+.787,.338,1.39,.116,1.39,front,0,0,PI/2)
 k.box(0,h+.426,.416,1.423,.74,.1,front)
 k.part('c',0,h+.919,.432,.77,.1,.77,umber,0,0,PI/2)
 k.box(0,h+.696,.463,.784,.433,.076,umber)
 k.box(0,h+.8,.529,.047,.738,.064,ivory)
}
export function chimney(k,x,z,y){
 k.box(x,y,z,.627,1.718,.666,0x93553e)
 k.box(x,y+.685,z,.809,.165,.818,0x7d4631)
 k.box(x,y+.911,z,.732,.149,.758,coal)
}
// The short shop on the right, behind the coachmen in the two early views.
function neighbour(k,{a,h}){
 const w=edgeAt(k,a,1)
 k.box(0,h/2,.016,w,h,.117,plaster)
 k.box(0,.242,.067,w,.481,.187,base)
 for(let j=-1;j<2;j++)upper(k,j*w*.25,.956,3.226,1.273,'square',j+1)
 cornice(k,w,h)
 k.box(0,h+.533,-1.152,1.81,1.151,1.253,plaster)
 k.box(0,h+.521,-.491,.884,.611,.089,umber)
 k.box(0,h+.534,-.389,.086,.625,.088,white)
 k.box(0,h+1.156,-1.122,2,.141,1.627,slate)
 chimney(k,w*.39,-5,h+2.345)
 k.pop()
}
// Sharber: 5+5 axes of the two shop elevations, two rows of fasciae,
// alternating rectangular and bowed caps. The older print shows a pale
// belt course between storeys but no continuous board above the eaves.
function tradingHouse(k,{a,h},year,board){
 const cards=year>=1900&&year<1918
 roof(k,a,h,fromLot(199.8,-13.6),fromLot(199.8,-20.3),2.72)
 chimney(k,...fromLot(199.64,-12.62),h+2.419)
 chimney(k,...fromLot(200.31,-19.9),h+2.757)
 for(const edge of [3,4,5]){
  const w=edgeAt(k,a,edge),side=edge===3,corner=edge===4
  const n=corner?1:5,step=w/n
  k.box(0,h/2,.026,w,h,.131,plaster)
  k.box(0,.239,.133,w,.483,.224,base)
  for(const y of [3.43,4.59])k.box(0,y,.197,w+.065,.148,.329,ivory)
  for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*step
   const door=corner||j===1||j===n-1&&edge===5
   const width=Math.min(step*.679,2.067)
   if(!cards&&side){
    for(const s of sides){
     const x1=x+s*step*.421
     k.box(x1,6.105,.171,.29,2.897,.254,ivory)
     k.box(x1,7.53,.284,.459,.262,.376,white)
    }
   }
   if(!cards&&side)upper(k,x,.708,3.187,width*.79,'flat',j)
   else showcase(k,x,width,3.352,door,j)
   upper(k,x,4.913,6.94,Math.min(1.71,step*.529),j%2?'square':'round',j)
   if(step>4.35)for(const s of sides)k.box(x+s*1.686,2.01,.176,.303,3.911,.194,white)
  }
  if(side&&!cards){
   k.box(0,3.988,.211,w,.92,.187,ivory)
   for(let i=0;i<38;i++)k.box(w*((i+.5)/38-.5),3.984,.316,.171,.672,.084,0xc09e78)
   k.box(0,h+.829,-2.046,1.863,1.285,1.119,slate)
   k.box(0,h+.906,-1.444,1.436,.742,.118,umber)
   k.box(0,h+.933,-1.378,.083,.808,.13,ivory)
   k.box(0,h+1.528,-2.066,2.158,.183,1.703,slate)
  }
  if(!corner){
   drain(k,-w/2+.153,h,.508)
   if(cards){
    board(k,side?'ОТДѢЛЕНІЕ':'ТОРГОВЫЙ ДОМЪ',0,h+.753,.186,w-.15,1.276,'#302622')
    for(let i=0;i<5;i++){
     const x=w*(i-2)/5
     k.rod([x,h+.01,-1.437],[x,h+1.236,.106],.094,slate,'b')
    }
    if(year<=1908)board(k,'КИТАЕВЪ и СЫНЪ',0,4.025,.392,w-.18,.942,'#31221d')
    else for(let j=0;j<5;j++)k.box(w*(j-2)/5,4.025,.381,w*.199,.791,.153,j%2?0x57372c:0x432d24)
   }
  }else if(cards)k.box(0,4.027,.362,w,.975,.184,umber)
  cornice(k,w,h)
  k.pop()
 }
}
// Long left-hand block with a one-axis chamfer, alternating paired windows
// and a carriage arch at the far end of the square elevation.
export function archedLight(k,x,lo,hi,w,j){
 const tint=[0x30414d,0x40525d,0x21323a,0x4f6165][j%4]
 upper(k,x,lo,hi,w,'flat',j)
 // The window heads on the left are flattened segmental arches.
 k.part('c',x,hi,.266,w,.112,.419,tint,0,0,PI/2)
 for(let n=0;n<9;n++){
  const t=(n-4)*.243
  k.box(x+Math.sin(t)*w*.646,hi-.128+Math.cos(t)*.447,.333,.174*w,.121,.156,white,-.467*t)
 }
 for(const s of sides)k.box(x+s*(w/2+.033),(lo+hi)*.5,.293,.123,hi-lo+.142,.141,ivory)
 k.box(x,hi+.09,.356,.064,.253,.061,white)
 if(hi-lo>2.42)k.box(x,lo+.816,.348,w,.058,.081,ivory)
}
function merchantBlock(k,{a,h},year,board){
 roof(k,a,h,fromLot(188,17),fromLot(174,35),2.58)
 for(const [u,v] of [[188,17],[180.1,26],[174,35]])chimney(k,...fromLot(u,v),h+2.417)
 for(const i of [0,1,2]){
  const w=edgeAt(k,a,i),corner=i===1,long=i===2
  k.box(0,h/2,.033,w,h,.118,front)
  k.box(0,.285,.097,w,.57,.204,base)
  for(const y of [4.507,8.739]){
   k.box(0,y,.182,w,.219,.463,ivory)
   k.box(0,y-.211,.129,w,.074,.285,white)
  }
  const n=long?10:corner?1:9,pitch=w/n
  for(let j=0;j<n;j++){
   const x=pitch*(j-(n-1)/2)
   if(long&&j===3){
    k.box(x,1.523,.269,2.506,3.06,.186,0x261e1d)
    k.part('c',x,2.794,.214,2.497,.205,2.497,0x261e1d,0,0,PI/2)
    for(let b=0;b<10;b++)k.box(x+Math.sin((b-4.5)*PI/10)*1.287,2.803+Math.cos((b-4.5)*PI/10)*1.288,.336,.452,.172,.177,ivory,-(b-4.5)*PI/10)
    for(const s of sides)k.box(x+s*1.292,1.383,.378,.186,2.767,.294,ivory)
    for(let i=0;i<11;i++)k.box(x+.199*(i-5),1.376,.374,.043,2.712,.035,0x4b3629)
    k.box(x,1.651,.384,.09,3.31,.087,wood)
   }else if(long&&year===1896&&j<5)upper(k,x,.735,3.479,1.392,'flat',j)
   else showcase(k,x,pitch*.614,3.71,corner||j%3===0,j)
   archedLight(k,x,5.085,7.924,1.527,j)
   if(long&&j%3===1){
    for(const s of sides)archedLight(k,x+s*.559,9.264,10.671,.842,j)
   }else archedLight(k,x,9.264,10.671,1.314,j)
  }
  for(const s of sides){
   const x=s*(w/2-.174)
   k.box(x,8.087,.182,.336,6.664,.286,ivory)
   for(let y of [5.06,8.165,9.02,10.97])k.box(x,y,.248,.456,.263,.341,white)
  }
  if(long){
   // The final bay and the chamfer both have a raised parapet.
   const g=w/2-pitch*.5
   k.box(g,h+.489,.018,pitch+.115,.949,.483,front)
   k.box(g,h+.91,.158,pitch+.246,.128,.554,ivory)
   k.box(g,h+.524,.259,pitch-.719,.397,.142,0x624837)
   for(const s of sides)k.box(g+s*(pitch*.5-.104),h+.424,.26,.267,1.147,.324,white)
   for(const x of [g-pitch*.5,g+pitch*.5-.119]){
    k.box(x,8.129,.264,.216,6.479,.174,ivory)
    for(const y of [5.176,8.429,9.128,11.081])k.box(x,y,.328,.429,.186,.234,white)
   }
   drain(k,w/2-.587,h)
   drain(k,-w/2+.306,h)
  }
  if(year>=1900&&year<1918){
   k.box(0,4.132,.341,w-.064,.849,.126,0x3e2d28)
   for(const s of sides)k.box(0,4.132+.369*s,.422,w-.104,.046,.054,ivory)
   for(let j=0;j<n;j++){
    const x=pitch*(j-(n-1)/2)
    if(!corner&&j!==n-1)k.box(x+pitch*.5,4.132,.427,.054,.805,.068,ivory)
    if(long&&j===3)continue
    for(let t=-3;t<=3;t++)k.box(x+pitch*t*.092,3.563+.139*Math.cos(.461*t),.446,.309,.096,.134,ivory,-.345*Math.sin(.461*t))
   }
   if(long)board(k,'С. П. ПЕРВОВЪ и К°',w/2-pitch*1.48,4.132,.465,pitch*2.9,.796,'#332520','#f6dbac')
   if(i===0)board(k,'ВИННО-ГАСТРОНОМИЧЕСКІЙ МАГАЗИНЪ',-w*.12,4.132,.465,w*.66,.796,'#332520','#f6dbac')
  }
  cornice(k,w,h)
  if(corner)attic(k,w,h)
  k.pop()
 }
}
export function shopCorner(k,site,year,board){
 if(site.key===-600008)neighbour(k,site)
 if(site.key===-600001)merchantBlock(k,site,year,board)
 if(site.key===-600009)tradingHouse(k,site,year,board)
}
