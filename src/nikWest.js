// The two ends of each elevation come from nikSites, including the two
// short cuts through the curved corner at No. 5. See NIK_WEST.md.
import * as T from 'three'
import {nikSites,axis} from './nikolskayaLots'
import {ivory,white,umber,wood,coal,words} from './architecture'
import {showcase,drain} from './nikolskayaShops'

const {sin,cos,PI}=Math
const dark=0x343e41,iron=0x40494e,stone=0x927969,ochre=0xe3b977
const green=0x474f44,ash=0x656658,lime=0xefdfc8,light=0xffecd3,grain=0xb99478
const signs=[-1,1]
const west=new Set([3891,1848,1858,15284,15285,-600005,-624,-625,-626,
 -700001,-700002,-700003,-700004,-700005,-700006])
export function handlesWest(key,year){return (year===1896||year===1912)&&west.has(key)}
function elevate(k,{a,h},edge,draw,...args){
 const i=2*edge,j=(i+2)%a.length,x=a[i],z=a[i+1],X=a[j],Z=a[j+1]
 k.push((x+X)/2,0,(z+Z)/2,-Math.atan2(z-Z,x-X))
 draw(k,Math.hypot(X-x,Z-z),h,...args)
 k.pop()
}
function ribbon(k,w,y,h,d,c){k.box(0,y,d/2,w,h,d,c)}
function base(k,w,h,color,trim,sole=stone){
 k.box(0,h/2,.017,w,h,.113,color)
 ribbon(k,w,.29,.58,.181,sole)
 ribbon(k,w,h-.395,.215,.229,trim)
 ribbon(k,w+.1,h-.205,.122,.42,trim)
 ribbon(k,w+.25,h-.052,.134,.56,iron)
}
function arc(k,x,y,z,r,ry,thick,c,span=PI/2,n=9){
 const p=t=>[x+sin(t)*r,y+cos(t)*ry,z]
 for(let j=0;j<n;j++)k.rod(p(span*(2*j/n-1)),p(span*(2*(j+1)/n-1)),thick,c,'b')
}
function disk(k,x,y,z,w,h,color){
 k.part('c',x,y,z,w,.071,h,color,0,0,PI/2)
}
// Arched fanlight set on the springing line, with a separate masonry trim.
function pane(k,x,b,t,w,i,trim=light,round=false){
 const h=t-b,y=(b+t)*.5,c=[0x30414d,0x474d4d,0x394751,0x475862][i%4]
 k.box(x,y,.147,w+.316,h+.197,.144,trim)
 k.box(x,y,.226,w+.08,h+.07,.096,umber)
 k.box(x,y,.281,w,h,.043,c)
 k.box(x,y,.31,.053,h,.058,ivory)
 k.box(x,t-(round?.068:.29*h),.319,w,.068,.071,light)
 k.box(x,b-.083,.257,w+.42,.144,.364,trim)
 if(round){
  disk(k,x,t,.189,w+.294,w+.294,trim)
  disk(k,x,t,.261,w,w,c)
  arc(k,x,t,.282,w*.5+.09,w*.5+.09,.121,trim)
  k.box(x,t+w*.5+.104,.33,.2,.274,.197,trim)
 }
}
function rail(k,w,y,depth=1.38,ends=true){
 const n=Math.ceil(w/.86),s=w/n
 k.box(0,y-.114,depth*.5,w+.08,.198,depth+.13,iron)
 k.box(0,y-.034,depth,w+.071,.059,.093,dark)
 k.box(0,y+.87,depth,w+.066,.079,.087,coal)
 k.box(0,y+.092,depth,w,.059,.055,coal)
 for(let j=0;j<=n;j++){
  const x=s*(j-n*.5)
  k.box(x,y+.425,depth,.063,.95,.065,coal)
  if(j===0||j===n)k.egg(x,y+.97,depth,.145,.165,.145,coal)
  if(j===n)break
  k.part('ring',x+s*.5,y+.5,depth,.78*s,.697,.63,coal)
  k.box(x+s*.5,y+.47,depth,.036,.788,.051,coal)
 }
 if(!ends)return
 for(const sign of signs){
  const x=sign*w*.5
  k.box(x,y+.87,depth*.5,.087,.078,depth,coal)
  for(let j=1;j<=4;j++)k.box(x,y+.421,depth*j/5,.042,.86,.042,coal)
  k.rod([x*.78,y-.94,.18],[x*.78,y-.184,depth-.13],.115,iron,'b')
 }
}
function crown(k,w,h){
 const n=Math.floor(w/.83)
 for(let i=0;i<n;i++)k.box((i+.5-n/2)*w/n,h-.43,.26,.18,.228,.23,light)
}
function relief(k,x,y,w,trim,bracket=false){
 k.box(x,y,.218,w+.59,.127,.271,trim)
 for(const s of signs){
  k.box(x+s*(w*.5+.15),y-.13,.229,.168,.261,.211,trim)
  if(bracket)k.box(x+s*w*.268,y+.168,.222,w*.714,.098,.271,trim,-s*.354)
 }
 if(!bracket)arc(k,x,y,.24,w*.61,.315,.113,trim)
 k.box(x,y+.318,.281,.264,.296,.249,ivory,PI/4)
}
// Symmetrical bays, but the balcony pairs alternate by floor. See the two
// close-ups of the curved entrance, the crown and the balcony returns.
function agam(k,w,h,n,corner=false){
 const p=w/n,face=0xe9cfaa
 base(k,w,h,face,light)
 ribbon(k,w,2.035,3.257,.104,grain)
 for(let j=0;j<7;j++)ribbon(k,w,.61+.481*j,.061,.16,ivory)
 for(const y of [3.77,7.69,11.27]){
  ribbon(k,w,y-.123,.085,.244,ivory)
  ribbon(k,w,y,.143,.312,light)
 }
 crown(k,w,h)
 const band=i=>p*(i-(n-1)*.5)
 for(let i=0;i<n;i++){
  const x=band(i)
  if(corner){
   showcase(k,x,1.63,2.93,true,i)
   disk(k,0,3.251,.226,.32,.32,ivory)
  }else{
   pane(k,x,.735,2.903,1.28,i,ivory)
   arc(k,x,2.878,.274,.824,.211,.105,ivory)
   for(let j=0;j<6;j++)k.box(x-p*.48+(j%2)*.213,.856+j*.481,.136,.047,.473,.072,ivory)
  }
  pane(k,x,4.147,6.113,1.357,i,light,true)
  relief(k,x,7.074,1.29,light,i%2===1)
  pane(k,x,8.014,9.915,1.324,i+1,light,true)
  for(const s of signs){
   k.box(x+s*.89,9.078,.207,.142,2.292,.218,light)
   k.box(x+s*.886,10.132,.23,.263,.173,.231,light)
  }
  arc(k,x,10.32,.236,.866,.515,.103,light)
  k.box(x,10.823,.248,.291,.294,.31,ivory,PI/4)
  for(const s of signs)pane(k,x+s*.47,11.47,13.053,.711,i+2,light)
  if(n>1&&i%3===0){
   const q=x-p*.46
   k.box(q,7.651,.157,.451,7.24,.232,light)
   k.box(q,10.987,.216,.668,.229,.351,ivory)
   k.box(q,12.328,.141,.327,2.011,.125,ivory)
   k.box(q,12.583,.236,.205,.226,.14,light,PI/4)
  }
 }
 if(n>1){
  for(const [j,y] of [[.5,7.76],[3.5,3.85],[3.5,11.34],[6.5,7.76],[8.5,3.85],[8.5,11.34],[11,7.76]]){
   if(j>n-1)continue
   k.push(band(j),y,0);rail(k,p*1.72,0);k.pop()
  }
  for(const x of [band(5.5),w/2-.229])drain(k,x,h,.533)
 }
}
function returnWall(k,w,h){
 base(k,w,h,0xe9cfaa,light)
 for(const y of [3.77,7.69,11.27])ribbon(k,w,y,.143,.312,light)
 for(const y of [3.86,11.34])rail(k,w,y,1.228)
 for(const e of signs){
  const x=e*w*.35
  k.box(x,7.6,.126,.423,7.179,.227,white)
  for(const y of [4.066,11.01])k.box(x,y,.228,.611,.211,.339,ivory)
  k.box(x,12.473,.197,.429,1.967,.139,light)
 }
 for(let j=0;j<7;j++)ribbon(k,w,.61+.481*j,.061,.16,light)
}
function roundDoor(k,h){
 // In the local u,v frame the centre of curvature lies inside the retained
 // OSM corner. The drum meets both straight elevations at their end planes.
 k.push(-3,0,-324,axis)
 k.push(-64.09,0,-11.24)
 const step=PI/6,r=5.13,w=2*r*Math.tan(step*.5)
 k.part('c',0,h-.162,0,10.665,.263,10.665,light)
 k.part('c',0,h+.004,0,10.819,.14,10.819,iron)
 for(let i=0;i<3;i++){
  k.push(0,0,0,-(i+.5)*step)
  k.push(0,0,r)
  k.box(0,h*.5,-.51,w+.21,h,1.051,0xe9cfaa)
  agam(k,w,h,1,i===1)
  k.pop();k.pop()
 }
 for(let i=0;i<9;i++){
  const q=PI/18
  k.push(0,0,0,-(i+.5)*q)
  for(const y of [3.86,11.34]){
   k.push(0,y,r-.24)
   rail(k,2*(r+1.246)*Math.tan(q*.5),0,1.486,false)
   k.pop()
  }
  k.pop()
 }
 k.pop();k.pop()
}
function cartouche(k,x,y){
 disk(k,x,y,.149,.71,.71,green)
 disk(k,x,y,.196,.5,.5,ash)
 k.box(x,y,.242,.232,.232,.1,green,PI/4)
 for(let s of signs){
  k.box(x+s*.517,y,.158,.092,.58,.128,green)
  k.box(x+s*.604,y+.156,.158,.125,.245,.14,green,-.52*s)
 }
}
function bankName(k,x,y,w){
 if(!k.root||typeof document==='undefined')return
 const m=words(k.root,'АЗОВСКО-ДОНСКОЙ КОММЕРЧЕСКІЙ БАНКЪ',x,y,.316,w,.899,'#32382e','#eddfc7',0,true)
 m.applyMatrix4(k.stack[k.depth])
 m.geometry.addEventListener('dispose',()=>{m.material.map.dispose();m.material.dispose()})
}
function pediment(k,x,y,w){
 k.push(x,y,.087)
 k.box(0,.622,0,w,1.278,.338,lime)
 k.box(0,1.364,0,w*.71,.823,.338,lime)
 for(let j=0;j<13;j++)k.box(0,1.546+j*.087,.006,w*.761*(1-j/13),.125,.343,lime)
 // The ridge is broken by short horizontal shoulders at both ends.
 for(const s of signs){
  k.box(s*w*.182,1.59,0,.42*w,.925,.331,lime,-s*.236)
  k.rod([0,2.733,.191],[s*w*.393,1.559,.191],.143,green,'b')
  k.box(s*w*.445,1.559,.1,w*.113,.138,.252,green)
  k.box(s*w*.44,.754,.06,.113*w,1.485,.322,lime)
 }
 k.pop()
}
function lintel(k,x,y,w){
 k.box(x,y,.231,w+.41,.29,.221,green)
 k.box(x,y+.194,.226,.286,.147,.222,green)
}
function bank(k,w,h,side){
 base(k,w,h,lime,green,dark)
 ribbon(k,w,1.436,2.864,.197,dark)
 ribbon(k,w,3.737,1.802,.189,green)
 for(let i=0;i<8;i++)ribbon(k,w,2.889+i*.227,.023,.209,ash)
 for(const e of signs)k.box(e*(w/2-.144),2.314,.091,.334,4.633,.282,green)
 for(const y of [2.91,4.637,13.305])ribbon(k,w,y,.143,.305,ash)
 ribbon(k,w,4.746,.11,.342,coal)
 const n=side?9:11,p=w/n,at=i=>(i+.5-n*.5)*p
 for(let i=0;i<n;i++){
  const x=at(i),door=side?i===6:i===5
  k.box(x,3.782,.142,p-.67,.553,.181,dark)
  if(door){
   showcase(k,x,1.871,2.94,true,i,.137)
   k.box(x,3.36,.951,3.243,.152,1.975,green)
   for(let s of signs){
    k.rod([x+1.267*s,2.47,.182],[x+1.267*s,3.289,1.848],.071,dark,'b')
    k.part('ring',x+1.267*s,2.99,.772,.855,.604,.573,coal,0,PI/2)
   }
  }else{
   pane(k,x,.814,2.692,1.163,i,ash)
   k.box(x,2.77,.221,1.752,.224,.233,dark)
  }
  if(!side&&i<5){
   // Two-storey lights of the banking hall, three principal arches under
   // the name and a narrower flanking pair. No opaque false storey.
   const large=i>0&&i<4,r=large?1.17:.759
   pane(k,x,5.032,10.473,r*2,i,green,true)
   k.box(x,7.648,.317,2*r,.112,.058,light)
   k.box(x,9.561,.317,2*r,.073,.064,ivory)
   for(const s of signs){
    k.box(x+s*(r+.196),7.772,.225,.189,5.697,.328,green)
    k.box(x+s*(r+.212),10.403,.272,.378,.181,.284,ash)
    k.rod([x,10.466,.325],[x+s*r*.69,10.47+r*.7,.325],.058,white,'b')
   }
   arc(k,x,10.473,.282,r+.19,r+.19,.161,green)
   if(large)k.box(x,10.67+r,.313,.311,.375,.282,green)
   else cartouche(k,x,12.398)
  }else{
   pane(k,x,5.48,7.955,1.253,i,lime)
   pane(k,x,10.091,12.567,1.286,i+1,lime)
   lintel(k,x,8.118,1.266);lintel(k,x,12.741,1.271)
   if(side?i===0||i===8:i===6||i===10)cartouche(k,x,9.068)
   else disk(k,x,8.618,.151,.216,.216,green)
  }
 }
 if(!side){
  bankName(k,at(2),12.536,p*3.59)
  pediment(k,at(2),h-.136,3.96*p)
  k.push(0,0,.143);cartouche(k,at(2),h+1.06);k.pop()
  k.push(at(8),10.018,0);rail(k,p*1.72,0);k.pop()
  for(let i of [1,5,6,10])drain(k,at(i-.5),h,.439)
 }else{
  const x=at(4),r=2.61
  pediment(k,x,h-.14,p*6.66)
  ribbon(k,w,13.451,.904,.233,green)
  disk(k,x,h-.573,.322,2*r,2*r,green)
  disk(k,x,h-.573,.379,2*r-.782,2*r-.782,0x394751)
  arc(k,x,h-.573,.411,r-.284,r-.284,.173,ash,PI/2,15)
  for(let j=-4;j<=4;j++){
   const height=Math.sqrt((r-.4)**2-(j*.446)**2)
   k.box(x+j*.446,h-.573+height*.5,.442,.068,height,.077,ivory)
  }
  k.box(x,12.125,.375,r*2+.23,2.729,.201,lime)
  k.box(x,13.428,.481,r*2+.312,.282,.312,green)
  for(let i=3;i<=5;i++){
   k.push(at(i),0,.278);pane(k,0,10.091,12.567,1.225,i,lime);k.pop()
  }
  for(const s of signs)disk(k,x+s*5.162,h+.743,.314,.589,.589,green)
  k.push(x,10.018,0);rail(k,p*2.83,0);k.pop()
  for(let i of [1,7])drain(k,at(i-.5),h,.419)
 }
}
// No. 4. The central double slit, alternating bands on the piers and the
// side passage are visible in the two photographs taken on today's Uritskogo.
function fourth(k,w,h,side){
 const n=side?7:13,p=w/n
 base(k,w,h,0xdab072,light,0x93664e)
 for(let i=0;i<8;i++)ribbon(k,w,.868+i*.429,.213,.174,light)
 for(let y of [4.067,4.567,8.162]){
  ribbon(k,w,y,.143,.273,light)
  ribbon(k,w,y-.158,.093,.198,ivory)
 }
 for(let i=0;i<n;i++){
  const x=p*(i+.5-n/2)
  if(side&&(i===3||i===4)){
   const wide=i===3?p*.931:p*.531
   k.box(x,1.621,.149,wide,3.242,.144,0x242326)
   arc(k,x,3.196,.297,wide*.51,.341,.164,white)
   if(i===4){
    showcase(k,x,wide,3.17,true,i,.074)
    k.box(x,3.421,.786,wide+.442,.104,1.362,dark,0,0,.138)
   }
  }else pane(k,x,1.001,3.233,1.442,i,light)
  pane(k,x,4.966,7.463,1.359,i,white)
  for(const y of [3.213,7.437]){
   arc(k,x,y,.229,.845,.32,.184,light,1.49,6)
   k.box(x,y+.251,.238,.248,.291,.211,light)
  }
  k.box(x,8.336,.138,p-.634,.314,.151,ivory)
  k.box(x,8.336,.224,p-.763,.175,.057,ochre)
 }
 for(let j=0;j<=n;j++){
  const x=(j-n/2)*(w-.485)/n,thick=j%3===0||j===n
  k.box(x,6.305,.118,thick?.462:.168,3.468,.18,white)
  if(thick)for(let r=0;r<5;r++)k.box(x,4.93+r*.694,.239,.567,.311,.236,light)
 }
 for(let i=0;i<3;i++){
  const x=(i-1)*(w/2-1.231)
  k.box(x,h+.248,.116,2.657,.788,.334,ochre)
  k.box(x,h+.711,.194,2.771,.156,.449,light)
  if(i===1){
   k.box(x,h+.811,.092,1.74,1.188,.38,ochre)
   for(const s of signs)k.box(x+s*.315,h+.571,.289,.326,.761,.138,umber)
   k.box(x,h+1.443,.161,2.145,.145,.551,light)
  }
 }
 for(const s of signs){
  k.box(s*w*.23,h+.425,0,w*.443,.055,.061,dark)
  const count=Math.ceil(w*.408/.618)
  for(let i=1;i<=count;i++)k.box(s*(w*.069+i*w*.331/count),h+.195,.027,.039,.423,.043,dark)
  drain(k,w*.243*s,h,.43)
 }
}
// A small hip roof only where the photograph looking inland shows the
// sheet-metal slope. The near parapet of the bank is a blank party wall.
const tin=new T.MeshLambertMaterial({color:0x687271,flatShading:true,side:T.DoubleSide})
function hip(k,points,h){
 if(!k.root)return
 const xyz=[],p=([x,z])=>[x,h,z],ends=points.slice(4).map(([x,z])=>[x,h+1.94,z])
 for(let i=0;i<4;i++){
  const a=p(points[i]),b=p(points[(i+1)%4]),c=ends[i>1?1:0]
  xyz.push(...a,...b,...c)
  if(i%2)xyz.push(...b,...c,...ends[i===3?0:1])
  k.rod(a,c,.086,iron,'b')
 }
 k.rod(...ends,.083,iron,'b')
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.computeVertexNormals()
 const mesh=new T.Mesh(g,tin)
 mesh.applyMatrix4(k.stack[k.depth])
 mesh.receiveShadow=mesh.castShadow=true;k.root.add(mesh)
}
function blind(k,w,h){
 k.box(0,h/2,.081,w,h,.195,lime)
 k.box(0,h-.065,.12,w,.164,.292,ash)
 for(let i=0;i<13;i++)k.box(0,h+.053+i*.132,.003,w*(1-i/13),.154,.349,lime)
 for(const s of signs)k.rod([0,h+1.807,.062],[s*w*.5,h+.08,.062],.155,ash,'b')
}
// Both corners at the river and the paired modest ranges in between.
function quay(k,w,h,n,artem=false,levels=2){
 base(k,w,h,artem?0xe8c386:0xe4b490,white)
 const p=w/n,step=h/levels
 for(let q=1;q<levels;q++){
  ribbon(k,w,q*step,.187,.246,light)
  ribbon(k,w,q*step-.204,.069,.174,ivory)
 }
 if(artem)for(let j=1;j<=6;j++)ribbon(k,w,j*.47+.282,.05,.139,grain)
 for(let i=0;i<n;i++){
  const x=p*(i+.5-n/2)
  if(i===Math.floor(n/2))showcase(k,x,1.571,step-.664,true,i)
  else pane(k,x,.839,step-.751,1.276,i,ivory)
  for(let q=1;q<levels;q++){
   const y=q*step
   pane(k,x,y+.347,y+step-.868,1.236,i+q,white)
   if(artem&&i%2===0){
    disk(k,x,y+step-.861,.16,1.546,1.258,ivory)
    arc(k,x,y+step-.919,.194,.817,.725,.123,light)
    k.box(x,y+step-.24,.246,.242,.292,.164,white)
   }else if(artem)k.box(x,y+step-.652,.169,.858,.313,.154,ivory)
  }
 }
 for(const s of signs)drain(k,s*(w/2-.301),h,.354)
}
// Earlier, smaller shopfronts. Do not assign a modern address or a business
// from a later directory to the predecessor plots.
function shops(k,w,h,n,tint,side=false){
 const low=h<5,p=w/n,top=low?h-1.09:2.759
 base(k,w,h,tint,ivory)
 if(low)for(let y=.63;y<h-.55;y+=.32)ribbon(k,w,y,.038,.113,grain)
 else{
  ribbon(k,w,3.456,.2,.274,white)
  ribbon(k,w,3.724,.103,.207,ivory)
 }
 for(let i=0;i<n;i++){
  const x=p*(i+.5-n/2)
  if(side)pane(k,x,.675,top-.126,1.255,i,ivory)
  else{
   showcase(k,x,p*.652,top,i%3===1,i)
   k.box(x,top+.302,.186,p-.31,.37,.229,i%3===0?umber:dark)
   for(const s of signs)k.box(x+p*.462*s,top*.507,.258,.123,top,.172,wood)
   if(i%3!==1&&i%2===0){
    k.box(x,top-.064,.68,p*.739,.071,1.167,0xc3a885,0,0,.252)
    for(const s of signs)k.rod([x+s*p*.324,top-.701,.21],[x+s*p*.324,top-.246,1.179],.047,iron,'b')
   }
  }
  if(!low){
   pane(k,x,4.088,h-.874,1.275,i,light)
   k.box(x,h-.731,.253,1.834,.101,.296,light)
  }
 }
 for(const s of signs){
  const x=s*(w/2-.138)
  k.box(x,(h-.502)/2,.161,.289,h-.477,.229,ivory)
  if(s<0)drain(k,x+.271,h,.446)
 }
}
const ranges=[
 [-600005,2,12,0xb9774c,3,3],
 [-624,2,7,0xddb579],[-625,2,8,0xbf8461],[-626,0,7,0xcca585],
 [-700001,0,5,0xa97450,3,4],[-700002,0,5,0xd39876,1,4],
 [-700003,2,6,0xe6bf8c,1,4],[-700004,2,4,0xb68960,3,4],
 [-700005,0,6,0xc68a58,1,4],[-700006,0,6,0xe9b983,3,4]
]
export function nikWest(k,year,D){
 if(year!==1896&&year!==1912)return
 const sites=new Map(nikSites(year,D).map(b=>[b.key,b]))
 const face=(id,i,draw,...args)=>elevate(k,sites.get(id),i,draw,...args)
 if(year===1896){
  for(const [id,i,n,tint,j,m] of ranges){
   face(id,i,shops,n,tint)
   if(j!=null)face(id,j,shops,m,tint,true)
  }
  return
 }
 face(3891,10,agam,12)
 face(3891,2,agam,8)
 // Unite the round drum with the terminal bays on the two straight wings.
 const world=(u,v)=>[-3+cos(axis)*u+sin(axis)*v,-324-sin(axis)*u+cos(axis)*v]
 const a=sites.get(3891).a,h=sites.get(3891).h
 elevate(k,{a:[...world(-69.22,-11.24),a[4],a[5]],h},0,returnWall)
 elevate(k,{a:[a[22],a[23],...world(-64.09,-6.11)],h},0,returnWall)
 roundDoor(k,sites.get(3891).h)
 face(1848,7,bank,false)
 face(1848,6,bank,true)
 face(1848,0,blind)
 face(15284,1,fourth,false)
 face(15284,2,fourth,true)
 // The front part of the Artemyev range fills only the broad limb of
 // the L. The roof base reuses the river wall and party wall of that limb.
 const b=sites.get(1858),bPt=i=>b.a.slice(i*2,i*2+2)
 const A=bPt(0),C=bPt(1),B=bPt(5),D0=bPt(4)
 const mix=(A,B,t)=>A.map((v,i)=>v+(B[i]-v)*t)
 const J=mix(A,C,.417)
 hip(k,[A,J,D0,B,mix(mix(A,J,.5),mix(B,D0,.5),.179),mix(mix(A,J,.5),mix(B,D0,.5),.867)],b.h)
 face(1858,5,quay,8,true)
 face(1858,0,quay,11,true)
 face(15285,1,(k,w,h)=>{
  k.push(w*.304,0,0)
  const width=w*.392
  k.box(0,h+1.146,-10.54,width,2.293,21.08,0xe4b490)
  k.box(0,h+2.32,-10.54,width,.109,21.08,iron)
  hip(k,[[-width/2,0],[width/2,0],[width/2,-21.08],[-width/2,-21.08],[0,-4.26],[0,-16.82]],h+2.4)
  quay(k,width,h+2.3,5,false,3);k.pop()
  k.push(-w*.196,0,0);quay(k,w*.608,h,9,true,2);k.pop()
 })
 face(15285,0,(k,w,h)=>quay(k,w,h+2.3,7,false,3))
}
