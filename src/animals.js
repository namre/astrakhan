import {PI,TAU,sin,cos,cream,gold,black,leather,sides} from './kit'
import {person} from './people'
import {wheel} from './vehicles'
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
export function bird(k,t,white=true){
 for(let s of sides){
  const c=white?0xfff1d3:0x272731,h=.38*sin(4*t),y=h+.214*sin(4*t-.96)
  k.rod([0,0,0],[.041,h,.511*s],.148,c,'t')
  k.rod([.04,h,.511*s],[-.094,y,.956*s],.084,c,'p')
 }
 k.egg(0,0,0,.44,.121,.149,white?0xebe6d3:0x352e30)
}
