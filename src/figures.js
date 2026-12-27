// Axis convention for all moving models: X forward, Y up. Lengths in metres.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export const {sin,cos,PI}=Math, TAU=2*PI
export const clamp=(a,b=0,c=1)=>Math.max(b,Math.min(c,a))
export function ease(a,b,t){t=clamp((t-a)/(b-a));return t*t*(3-2*t)}
export const mod=(a,b)=>a-b*Math.floor(a/b)
export const hash=i=>mod(sin(i*12.682+2.35)*4758.239,1)
const shapes={
 b:new T.BoxGeometry(), r:new RoundedBoxGeometry(1,1,1,1,.115),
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
   obj=this.parts[shape]=new T.InstancedMesh(shapes[shape]||shapes.b,shape==='s'?shades:(shape==='lit'||shape==='orb')?glow:mat,capacity)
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
const cream=0xffebc3,gold=0xf5b24d,black=0x241e25,leather=0x56352a,boots=0x382936
const dyes=[0xa63427,0xd18c2d,0x265b64,0x476992,0xfdedcc,0x64465c,0x4c6446,0xc45c37,0x967446,0x436d75,0x87283f]
const city=[0x206076,0xce5433,0xecc563,0x3e668e,0xe4e4cc,0xb33c52,0x38765f,0x283949]
const faces=[0xe8a475,0xbc7751,0xeabc8c,0xcc8b63,0x9b6244,0xe6a376]
const sides=[-1,1]
export function person(k,id,year,t,steps=null,pose='',detail=true){
 const vintage=year<1930,ancient=year<1800,soviet=year>=1930&&year<1992
 const woman=id%3===1&&pose!=='guard'&&pose!=='climb'&&pose!=='work'
 const skirt=woman&&(vintage||soviet||id%2===1),coat=ancient||vintage&&id%2===0
 const skin=faces[(id*7+1)%faces.length],hair=[0x34231e,0x533023,0xb77337,0x2a2022,0x70462f][id%5]
 const fabric=pose==='guard'?0x9f3531:pose==='film'?0x3b5961:pose==='work'?0xeac895:(vintage?dyes:city)[id%(vintage?dyes:city).length]
 const legs=vintage?0x423633:id%2?0x303647:0x445f77,band=id%2?gold:0x872827
 const phase=steps===null?0:steps*TAU/1.38+id*1.72,climbing=pose==='climb',sit=pose==='sit'
 const f=t*1.6+id*5.6,hip=(sit?.52:.89)+(steps===null?.007*sin(f):-.023*cos(2*phase))
 const move=steps!==null||climbing
 if(!sit&&!climbing)k.shade(0,0,.8,.42)
 for(let s of sides){
  const u=phase+(s>0?0:PI),lift=Math.max(0,sin(u))
  let foot=[sit?.43:climbing?.22:move?-.302*cos(u):s*.041,sit?.1:climbing?.28+.24*sin(u):.092+.125*lift*lift,s*.099]
  let delta=foot[0],drop=hip-foot[1]
  let bend=Math.sqrt(Math.max(.001,.431**2-(drop*drop+delta*delta)/4))
  const knee=[foot[0]*.5+bend,(hip+foot[1])*.5+bend*delta/.82,s*.104]
  k.rod([0,hip,s*.087],knee,.17,legs,'t');k.rod(knee,foot,.14,vintage?boots:legs,'t')
  k.part('r',foot[0]+.052,foot[1]-.035,foot[2],.247,.111,.145,boots,(move?-.2*lift:0))
 }
 const lean=pose==='work'?-.32-.22*cos(4*t):pose==='bow'?-.23+.2*cos(2*t):move?-.055:.014*cos(f)
 k.push(0,hip,0,0,1,lean)
 if(skirt||coat){
  let l=skirt?(vintage?.76:.44):.37
  k.part('t',0,.12-l*.5,0,skirt?.61:.46,l,.52,skirt&&id%2===0?0x693849:fabric)
  if(detail)k.part('c',0,.15-l,0,skirt?.61:.46,.03,.515,band)
 }
 k.part('w',0,.286,0,.31,.52,.45,fabric)
 k.part('t',0,.555,0,.29,.118,.426,fabric)
 k.part('c',0,.096,0,.31,.077,.374,ancient?band:leather)
 k.part('c',.015,.626,0,.139,.118,.148,skin)
 k.push(.02,.74,0,.18*sin(f*.67),1,sin(f)*.038)
 k.egg(0,.01,0,.255,.313,.232,skin)
 k.egg(-.028,.084,0,.267,.217,.254,hair)
 if(detail){
  k.egg(.116,-.001,0,.068,.071,.058,skin)
  for(let s of sides)k.egg(.104,.033,s*.056,.021,.022,.021,black)
  if(!woman&&vintage&&id%4!==1)k.part('w',.077,-.085,0,.135,.178,.208,hair)
 }
 if(woman){
  k.egg(-.117,.02,0,.145,.164,.174,hair)
  if(vintage){k.egg(-.042,.117,0,.294,.2,.29,cream);k.part('t',-.135,-.028,0,.18,.311,.257,cream,-.28)}
 }else if(vintage||id%4===0){
  if(ancient){
   k.egg(0,.172,0,.268,.209,.266,band);k.part('c',0,.124,0,.297,.078,.297,id%3?boots:cream)
  }else{
   k.part('c',0,.175,0,.274,vintage?.15:.086,.253,vintage?boots:fabric)
   k.part('c',vintage?0:.064,.113,0,vintage?.419:.317,.028,vintage?.42:.253,boots)
  }
 }
 k.pop()
 if(detail){k.rod([.13,.53,-.01],[.142,.3,0],.022,vintage?gold:cream);k.part('c',.006,.595,0,.211,.052,.25,id%2?cream:band)}
 for(let s of sides){
  let a=s*cos(phase)*.31,hand=[move?a:.062,-.058+Math.abs(a)*.4,.267*s]
  let elbow=[-.075+hand[0]*.47,.233+Math.abs(a)*.2,s*.268]
  if(climbing){hand=[.35,.67+.25*s*cos(phase),.24*s];elbow=[.17,.57+.14*s*cos(phase),.33*s]}
  if(pose==='wave'&&s>0){hand=[.28,.97,s*(.36+.19*sin(4*t))];elbow=[.16,.64,s*.42]}
  if(pose==='trade'||pose==='film'||pose==='work'||pose==='bow'||pose==='row'||sit||pose==='guard'&&s===1){
   hand=[.43+.06*sin(f),pose==='film'?.56:pose==='work'?.32+.27*cos(t*4):.33+.045*sin(f),s*.137]
   elbow=[.134,.221,s*.304]
  }
  if(pose==='carry'){hand=[.405,.22,s*.196];elbow=[.103,.183,s*.29]}
  k.rod([0,.508,.175*s],elbow,.132,fabric,'t');k.rod(elbow,hand,.106,fabric,'t');k.egg(...hand,.103,.119,.099,skin)
 }
 if(pose==='guard'){k.rod([.43,-.875,.145],[.43,1.48,.145],.037,leather);k.part('p',.43,1.586,.145,.089,.29,.09,0xbec9c2)}
 if(pose==='carry'){k.box(.388,.362,0,.38,.32,.5,0xaa6233);k.box(.388,.366,0,.4,.06,.52,0x6a3921)}
 k.pop()
}
export function animal(k,id,type,t,distance=null,detail=true){
 const camel=type==='camel',dog=type==='dog',horse=!dog&&!camel
 const coat=dog?[0xf3cb84,0x935127,0x6c4230,0xe4c49b][id%4]:camel?id%2?0xc38a51:0xdbac71:[0x884327,0xab6942,0x6a3828,0xcba078,0x604137][id%5]
 const dark=camel?0x865538:0x3a2521,mane=dog?cream:dark
 if(dog)k.push(0,0,0,0,.355)
 const stride=dog?.77:camel?2.45:1.9,phase=distance==null?0:distance*TAU/stride+id*2.7
 const sway=distance==null?.016*sin(t*2):.035*sin(phase*2)
 const h=(camel?1.49:dog?1.19:1.29)+sway
 k.shade(0,0,camel?2.65:2.33,.79,.032)
 k.egg(0,h,0,camel?2.27:2.01,camel?.86:.811,.737,coat)
 k.egg(-.664,h+.042,0,.823,.765,.769,coat)
 for(let front of sides)for(let side of sides){
  let u=phase+(side===1?PI:0)+(front>0?(camel?.35:PI-.25):0)
  let lift=Math.max(0,sin(u)),x=front*.641,step=distance===null?0:-cos(u)*(camel?.392:.315)
  let hoof=[x+step,.097+lift*lift*.19,side*.206]
  let knee=[x+.38*step+front*(.07+.13*lift),h*.489+.085*lift,side*.219]
  k.rod([x,h,.212*side],knee,front>0?.253:.301,coat,'t')
  k.rod(knee,hoof,.111,front>0?coat:dark,'t');k.egg(...knee,.174,.196,.163,coat)
  k.part('t',hoof[0]+.029,hoof[1]-.022,hoof[2],dog?.261:.201,.146,.155,dog?cream:dark)
 }
 k.push(.59,h+.037,0,0,1,sin(phase*2)*.034+.032*cos(t*2.4+id))
 if(camel){
  k.rod([.095,.13,0],[.58,-.157,0],.456,coat,'t');k.egg(.58,-.086,0,.376,.41,.38,coat)
  k.rod([.58,-.15,0],[.876,1.036,0],.347,coat,'t')
  k.egg(.947,1.038,0,.46,.36,.33,coat);k.egg(1.191,.96,0,.362,.185,.255,0xa96b41)
  k.egg(.938,1.196,0,.283,.122,.252,dark)
 }else{
  k.rod([0,0,0],[.442,.793,0],.541,coat,'t')
  k.rod([-.078,.234,0],[.317,.873,0],.194,mane)
  k.egg(.55,.801,0,.56,.45,.36,coat)
  k.rod([.64,.786,0],[.941,dog?.704:.503,0],.34,coat,'t')
  k.egg(.958,dog?.69:.493,0,.243,.211,.243,dark)
  if(dog){k.egg(.415,.164,0,.389,.635,.408,cream);k.egg(.97,.564,0,.15,.23,.112,0xb8433b)}
 }
 for(let s of sides){
  k.part('p',camel?.809:.44,camel?1.212:1.062,s*.106,.139,camel?.168:.29,.12,coat,.27,0,.28*s)
  k.egg(camel?1.023:.668,camel?1.085:.865,s*.156,.055,.059,.044,black)
  if(detail&&!dog)k.rod([camel?.86:.45,camel?1.16:.949,s*.17],[camel?1.133:.875,camel?.925:.571,s*.14],.032,leather)
 }
 k.pop()
 if(camel){
  for(let x of [-.472,.387])k.egg(x,h+.404,0,.73,.752,.656,coat)
  k.part('r',-.016,h+.373,0,.583,.287,.946,0x952b24)
  for(let s of sides){
   k.part('r',0,h+.164,s*.417,.895,.632,.328,0xa33628)
   for(let a of [-.354,0,.354])k.box(a,h+.171,s*.429,.056,.643,.338,gold)
   k.box(0,h+.181,s*.592,.875,.062,.025,0x23505b)
   k.rod([-.35,h+.545,s*.33],[.356,h+.545,s*.33],.28,cream)
  }
 }else if(horse){
  k.part('r',-.064,h+.264,0,.9,.253,.826,0x21505a);k.box(-.064,h+.205,0,.923,.059,.825,gold)
  k.egg(-.054,h+.395,0,.681,.279,.733,leather)
  for(let s of sides)k.rod([.204,h+.53,s*.23],[1.44,h+.604,s*.13],.034,leather)
 }else k.part('c',.863,h+.46,0,.521,.123,.515,0xb12e27,.46)
 const tail=dog?[-1.42,h+.727,.31*sin(11*t)]:[-1.285,h-.858,.23*sin(t*3)]
 k.rod([-.829,h+.238,0],[-1.16,h+(dog?.42:-.04),0],.205,mane)
 k.rod([-1.16,h+(dog?.42:-.04),0],tail,.173,mane,'t')
 if(dog)k.pop()
}
function wheel(k,x,y,z,r,spin,spokes=false){
 const side=z<0?-1:1
 k.push(x,y,z,0,1,-spin)
 if(spokes){
  k.part('ring',0,0,0,r*2,r*2,1,leather)
  for(let i=0;i<6;i++)k.box(0,0,0,r*1.83,.038,.045,0x985732,i*PI/6)
 }else{
  k.part('c',0,0,0,r*2,.213,r*2,0x24252b,0,0,PI/2)
  k.part('c',0,0,.108*side,r*1.29,.032,r*1.29,0xb7b8ad,0,0,PI/2)
  k.box(0,0,.129*side,r*.96,.058,.018,0x545353)
 }
 k.egg(0,0,.137*side,.174,.174,.09,spokes?gold:0x88847b);k.pop()
}
export function cart(k,id,y,t,path,cargo=true,harness=true){
 const wood=0x9b582d
 k.shade(-.24,0,3.8,1.52)
 k.box(-.25,.737,0,2.52,.164,1.153,wood)
 for(let s of sides){
  k.box(-.22,.907,s*.565,2.458,.246,.086,wood)
  k.box(1.84,.92,s*.55,2.583,.081,.072,wood)
  for(let a of [-1.02,.64])wheel(k,a,.474,s*.687,.475,path/.475,true)
 }
 if(cargo){
  for(let i=0;i<4;i++)k.egg(-1.07+(i%2)*.632,1.105,Math.floor(i/2)*.43-.215,.872,.568,.569,i%2?0xd4a551:0xe6bf78)
 }else{
  k.part('r',-.548,1.394,0,1.65,1.215,1.2,0x363637)
  k.part('r',-.546,2,0,1.71,.122,1.28,leather)
  for(let s of sides){k.box(-.54,1.544,.607*s,1.339,.663,.033,gold);k.box(-.54,1.544,.631*s,1.23,.579,.035,0x43505c)}
 }
 k.box(.673,1.051,0,.4,.455,.956,leather)
 if(!harness)return
 k.push(.703,1.025,0,0,.97);person(k,id*3,y,t,null,'sit');k.pop()
 k.push(2.57,0,0);animal(k,id,'horse',t,path);k.pop()
 for(let s of sides)k.rod([1.13,1.847,s*.113],[3.991,1.912,s*.126],.026,leather)
}
const paint=[0xd5cfb4,0xa8412a,0x35596b,0xe7a729,0x527a71,0xeddfc9,0x563946,0x8db7bb,0x3e4351]
const glass=0x2d4550
export function car(k,id,year,dist,bus=false){
 const early=year<1940,modern=year>1999,c=early?0x304438:paint[id%paint.length]
 if(bus){
  k.shade(0,0,7.45,2.71)
  k.part('r',0,1.615,0,7.23,2.494,2.212,modern?0x41929a:0xdfa039)
  k.box(0,1.938,0,7.208,1.118,2.24,glass)
  for(let i=-3;i<=3;i++)k.box(i,1.971,0,.094,1.167,2.27,cream)
  k.part('r',0,2.717,0,7.18,.324,2.28,cream)
  for(let s of sides){
   for(let x of [-2.26,2.3])wheel(k,x,.441,s*1.103,.44,dist/.44)
   k.part('lit',3.615,.864,.74*s,.05,.22,.35,cream)
   k.box(0,1.239,1.105*s,7.1,.103,.071,cream)
  }
  return
 }
 k.shade(0,0,4.811,2.02)
 k.part('r',0,.729,0,4.432,.775,1.811,c)
 k.part('r',-.196,1.271,0,2.54,.794,1.678,c)
 k.part('r',-.209,1.35,0,2.408,.515,1.714,glass)
 k.part('r',-.194,1.627,0,2.389,.137,1.652,c)
 if(early){
  k.box(1.509,1.056,0,1.26,.741,1.242,c);k.box(2.132,.987,0,.088,.824,1.088,0x161b22)
  k.part('c',-2.186,.961,0,.795,.236,.795,black,PI/2)
  k.box(-.223,1.667,0,2.604,.13,1.788,black)
 }
 for(let s of sides){
  k.box(-.271,1.323,.867*s,.095,.621,.038,c)
  k.box(.838,1.259,.986*s,.184,.128,.234,c)
  if(!modern)k.box(-.03,.86,.906*s,4.115,.046,.026,cream)
  for(let a of sides){
   let X=a*1.385
   wheel(k,X,.367,.851*s,.365,dist/.365)
   if(early)k.part('r',X,.8,.813*s,1.24,.132,.467,black)
  }
  k.part('lit',2.219,.862,.608*s,.045,.19,modern?.463:.262,cream)
  k.part('lit',-2.22,.851,.606*s,.046,.161,.368,0xfa5738)
 }
 for(let x of [-2.17,2.17])k.box(x,.512,0,.213,.096,1.797,modern?black:0xd9d3be)
 k.box(2.219,.821,0,.052,.281,.756,glass);k.box(2.251,.613,0,.046,.143,.402,cream)
}
export function tram(k,year,dist){
 const red=year>1950?0xc64e2a:0x922f25,roof=0x3a4941
 k.shade(0,0,8.885,2.77);k.box(0,.616,0,8.194,.384,2.022,black)
 k.part('r',0,1.258,0,8.53,1.032,2.26,red)
 k.box(0,2.37,0,8.453,1.236,2.22,cream)
 k.box(0,2.389,0,8.479,1.061,2.25,glass)
 k.part('r',0,3.044,0,8.827,.257,2.482,roof);k.box(0,3.239,0,5.997,.276,1.298,0x745538)
 k.box(0,3.394,0,6.226,.095,1.501,roof)
 for(let i=-5;i<=5;i++)k.box(i*.824,2.37,0,.086,1.259,2.303,cream)
 for(let s of sides){
  k.box(0,1.68,1.139*s,8.46,.133,.036,gold)
  k.box(0,.968,1.139*s,8.46,.066,.036,gold)
  k.box(4.246*s,2.33,0,.057,1.24,.085,cream)
  k.part('c',4.26*s,1.31,0,.361,.132,.361,gold,PI/2)
  k.part('lit',4.344*s,1.31,0,.08,.23,.234,0xffebb2)
  k.rod([-.934,3.4,.51*s],[-2.81,5.188,.51*s],.056,black)
  for(let a of sides){
   wheel(k,1.971*a,.393,.876*s,.394,dist/.394)
   k.box(3.289*a,1.801,1.143*s,.916,2.24,.05,leather)
   k.box(3.289*a,2.218,1.176*s,.694,1.115,.057,glass)
   k.box(3.289*a,.651,1.166*s,1.098,.114,.327,black)
  }
 }
 k.box(-2.81,5.19,0,.065,.057,1.66,black)
}
export function bird(k,t,white=true){
 for(let s of sides){
  const c=white?0xfff1d3:0x272731,h=.38*sin(4*t),y=h+.214*sin(4*t-.96)
  k.rod([0,0,0],[.041,h,.511*s],.148,c,'t')
  k.rod([.04,h,.511*s],[-.094,y,.956*s],.084,c,'p')
 }
 k.egg(0,0,0,.44,.121,.149,white?0xebe6d3:0x352e30)
}
