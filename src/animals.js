import {PI,TAU,sin,cos,mod,cream,gold,black,leather,sides,hash} from './kit'
import {person,handOf} from './people'
import {wheel} from './vehicles'
// Gait: stride in metres, share of the stride a foot is planted, lag of the fore
// foot behind the hind one on its side (horse, bull and dog walk, camel nearly paces),
// body height, bob, and the bit on the head.
export const walk={
 horse:{stride:1.7,plant:.62,lag:.25,h:1.29,bob:.028,bit:[.905,.51]},
 camel:{stride:1.9,plant:.62,lag:.07,h:1.49,bob:.035,bit:[1.133,.925]},
 bull:{stride:1.52,plant:.64,lag:.25,h:1.17,bob:.02,bit:[.83,.1]},
 dog:{stride:.72,plant:.6,lag:.25,h:.385,bob:.008,bit:[0,0]}
}
export function gait(id,type,t,distance=null){
 const w=walk[type],turn=distance==null?0:distance/w.stride+id*.43
 const h=w.h+w.bob*(distance==null?.4*sin(t*2):sin(turn*TAU*2))
 const nod=(distance==null?0:sin(turn*TAU*2)*.034)+.032*cos(t*2.4+id)
 const [x,y]=w.bit
 return {turn,h,nod,bit:[.59+x*cos(nod)-y*sin(nod),h+.037+x*sin(nod)+y*cos(nod)]}
}
// Distance at which a pacing animal has all four feet on the ground.
export const halt=(id,type)=>(.25+(walk[type].plant+walk[type].lag)/2-id*.43)*walk[type].stride
// Foot offset and lift. Planted, it goes back as fast as the body goes forward.
// In the air it leaves and lands at ground speed.
function pace({stride,plant,lag},turn,front,side){
 const u=mod(turn+(side>0?.5:0)-(front>0?lag:0),1)
 if(u<plant)return [stride*(plant/2-u),0]
 const v=(u-plant)/(1-plant),e=v*v*(3-2*v)
 return [stride*(plant*(e-.5)-(1-plant)*v*(1-v)*(1-2*v)),sin(PI*v)**1.5]
}
// Middle joint of a two-part leg. A leg at full reach is drawn straight.
function joint([x,y],[X,Y],a,b,way){
 const dx=X-x,dy=Y-y,d=Math.hypot(dx,dy),u=d<a+b?(d*d+a*a-b*b)/(2*d):d*a/(a+b)
 const e=d<a+b?way*Math.sqrt(Math.max(0,a*a-u*u)):0
 return [x+(dx*u-dy*e)/d,y+(dy*u+dx*e)/d]
}
// Height at the withers in half-metres, coat, light parts, ears, tail, girth.
const dogs=[
 {size:1,coat:0xb06f3c,pale:0xe7c79a,ears:'up',tail:'curl',wide:1.06},
 {size:.76,coat:0x2f2a2c,pale:0xb98755,ears:'fold',tail:'up',wide:1.12},
 {size:1.17,coat:0x8b8074,pale:0xcabfae,ears:'half',tail:'low',wide:.9,long:true},
 {size:.9,coat:0xe9dcc3,pale:0xe9dcc3,patch:0x7c4a2d,ears:'fold',tail:'low',wide:1}
]
// Where a leash meets the collar.
const collarOf=id=>{const s=dogs[id%4].size;return [.24*s,.455*s]}
function dog(k,id,t,distance,collar){
 const {size,coat,pale,patch=coat,ears,tail,wide,long}=dogs[id%4]
 k.push(0,0,0,0,size)
 if(distance!=null)distance/=size
 const {turn,h,nod}=gait(id,'dog',t,distance)
 k.shade(0,0,.86,.3,.018/size)
 k.egg(.1,h-.012,0,.37,.265,.205*wide,coat)
 k.egg(-.035,h+.01,0,.62,.222,.2*wide,coat)
 k.egg(-.195,h+.006,0,.24,.225,.194*wide,patch)
 k.egg(.209,h-.048,0,.15,.165,.155*wide,pale)
 for(let front of sides)for(let side of sides){
  const [step,lift]=distance==null?[0,0]:pace(walk.dog,turn,front,side)
  const z=side*(front>0?.063:.068)*wide,x=front>0?.135:-.205
  const foot=[(front>0?.15:-.235)+step,.034+.075*lift]
  if(front>0){
   const wrist=joint([x,h-.03],foot,.19,.14,1)
   k.rod([x,h,z],[...wrist,z],.098,coat,'t');k.rod([...wrist,z],[...foot,z],.06,pale,'t')
  }else{
   const hock=joint([x,h],foot,.25,.145,-1),stifle=[(x+hock[0])/2+.062,(h+hock[1])/2-.012]
   k.rod([x,h+.01,z*.8],[...stifle,z],.14,patch,'t');k.rod([...stifle,z],[...hock,z],.098,coat,'t')
   k.rod([...hock,z],[...foot,z],.056,pale,'t')
  }
  k.part('t',foot[0]+.022,foot[1]-.014,z,.092,.04,.062,pale,-.6*lift)
 }
 k.push(.17,h+.035,0,0,1,nod*1.6)
 k.rod([-.02,-.03,0],[.115,.075,0],.18*wide,coat,'t')
 if(collar)k.rod([.055,.026,0],[.083,.048,0],.168*wide,0xb12e27)
 k.egg(.145,.108,0,.19,.158,.158,patch)
 k.rod([.17,.09,0],[.302,.066,0],long?.106:.12,pale,'t')
 k.box(.302,.082,0,.032,.034,.042,black)
 for(let s of sides){
  k.box(.215,.128,s*.052,.018,.021,.02,black)
  if(ears==='fold')k.part('t',.118,.1,s*.086,.09,.115,.026,patch===pale?coat:patch,.1,0,PI-.2*s)
  else k.part('p',.108,.195,s*.05,.075,ears==='up'?.1:.07,.036,patch,.12,0,.2*s)
  if(ears==='half')k.part('p',.135,.21,s*.058,.06,.065,.034,pale,-2.2)
 }
 k.pop()
 const wag=.05*sin(9*t+id),y=h+.05
 const [a,b]=tail==='curl'?[[-.36,y+.115],[-.255,y+.1]]:tail==='up'?[[-.38,y+.06],[-.43,y+.17]]:[[-.36,y-.09],[-.41,y-.21]]
 k.rod([-.285,y-.01,0],[...a,wag*.5],.062,patch,'t');k.rod([...a,wag*.5],[...b,wag],.05,tail==='curl'?pale:patch,'t')
 k.pop()
}
// Breed, coats and yoke of the town bull are условно.
const bulls=[[0x7a4630,0x4a2d24],[0xb98d5e,0x6a4a34],[0x3c3230,0x26211f],[0xcdbb9c,0x7a6650]]
function bull(k,id,t,distance,detail,harness){
 const {turn,h,nod}=gait(id,'bull',t,distance),[coat,dark]=bulls[mod(id,4)],horn=0xe0d2b0
 k.shade(0,0,2.35,.9,.032)
 k.egg(-.05,h,0,2.02,.9,.84,coat);k.egg(.5,h+.1,0,.94,.92,.78,coat)
 k.egg(-.72,h+.1,0,.66,.72,.72,coat)
 for(let front of sides)for(let side of sides){
  const [step,lift]=distance==null?[0,0]:pace(walk.bull,turn,front,side)
  const x=front*.6-(front<0?.06:0),z=side*.215,foot=[x+step-(front<0?.04:0),.097+lift*.12]
  const knee=joint([x,h],foot,h*(front>0?.5:.55),h*(front>0?.425:.415),front)
  if(front>0)k.rod([x,h,z],[...knee,z],.3,coat,'t')
  else{
   const stifle=[(x+knee[0])/2+.14,(h+knee[1])/2]
   k.rod([x,h,side*.17],[...stifle,z],.42,coat,'t');k.rod([...stifle,z],[...knee,z],.27,coat,'t')
  }
  k.rod([...knee,z],[...foot,z],.135,dark,'t');k.egg(...knee,z,.165,.17,.15,coat)
  k.part('t',foot[0]+.025,foot[1]-.024,z,.225,.146,.19,0x2c2422,-.6*lift)
 }
 k.push(.59,h+.037,0,0,1,nod)
 k.rod([.02,.1,0],[.5,.24,0],.6,coat,'t');k.rod([.12,-.2,0],[.48,-.02,0],.26,coat,'t')
 k.egg(.56,.27,0,.42,.42,.36,coat);k.rod([.55,.26,0],[.84,-.03,0],.36,coat,'t')
 k.egg(.86,-.04,0,.23,.21,.27,dark);k.part('l',.5,.47,0,.22,.12,.2,dark)
 for(let s of sides){
  k.rod([.52,.42,s*.1],[.54,.5,s*.31],.085,horn,'t');k.rod([.54,.5,s*.31],[.62,.68,s*.35],.062,horn,'p')
  k.part('p',.46,.33,s*.27,.11,.24,.07,coat,0,0,s*1.75);k.egg(.67,.33,s*.155,.05,.055,.04,black)
  if(detail)k.rod([.5,.42,s*.17],[.83,.1,s*.145],.03,leather)
 }
 k.pop()
 if(harness){
  // Wooden yoke over the neck.
  k.rod([.76,h+.56,-.36],[.76,h+.56,.36],.11,0x8a552c)
  for(let s of sides)k.rod([.76,h+.56,s*.34],[.82,h-.24,s*.34],.055,0x8a552c,'b')
 }
 const swing=.1*sin(t*2.1+id)
 k.rod([-.94,h+.32,0],[-1.09,h-.35,swing*.5],.09,coat,'t');k.egg(-1.1,h-.5,swing,.13,.36,.13,dark)
}
// harness: false for saddle or pack, true for an animal in shafts, 'collar' for a dog.
export function animal(k,id,type,t,distance=null,detail=true,harness=false){
 if(type==='dog')return dog(k,id,t,distance,harness)
 if(type==='bull')return bull(k,id,t,distance,detail,harness)
 const camel=type==='camel',{turn,h,nod}=gait(id,type,t,distance)
 const coat=camel?id%2?0xc38a51:0xdbac71:[0x884327,0xab6942,0x6a3828,0xcba078,0x604137][id%5]
 const dark=camel?0x865538:0x3a2521
 k.shade(0,0,camel?2.65:2.33,.79,.032)
 k.egg(0,h,0,camel?2.27:2.01,camel?.86:.811,.737,coat)
 k.egg(-.664,h+.042,0,.823,.765,.769,coat)
 for(let front of sides)for(let side of sides){
  const [step,lift]=distance==null?[0,0]:pace(walk[type],turn,front,side)
  const x=front*.641,z=side*.206,foot=[x+step-(front<0?.06:0),.097+lift*.17]
  const knee=joint([x,h],foot,h*(front>0?.5:.56),h*(front>0?.425:.415),front)
  if(front>0)k.rod([x,h,side*.212],[...knee,z],.28,coat,'t')
  else{
   const stifle=[(x+knee[0])/2+.15,(h+knee[1])/2]
   k.rod([x,h,side*.15],[...stifle,z],.4,coat,'t');k.rod([...stifle,z],[...knee,z],.27,coat,'t')
  }
  k.rod([...knee,z],[...foot,z],.115,front>0?coat:dark,'t');k.egg(...knee,z,.165,.19,.15,coat)
  k.part('t',foot[0]+.029,foot[1]-.022,z,camel?.235:.201,.146,camel?.185:.155,dark,-.7*lift)
 }
 k.push(.59,h+.037,0,0,1,nod)
 if(camel){
  k.rod(harness?[-.1,-.02,0]:[.095,.13,0],[.58,-.157,0],.456,coat,'t');k.egg(.58,-.086,0,.376,.41,.38,coat)
  k.rod([.58,-.15,0],[.876,1.036,0],.347,coat,'t')
  k.egg(.947,1.038,0,.46,.36,.33,coat);k.egg(1.191,.96,0,.362,.185,.255,0xa96b41)
  k.egg(.938,1.196,0,.283,.122,.252,dark)
 }else{
  k.rod([0,0,0],[.442,.793,0],.541,coat,'t')
  k.rod([-.078,.234,0],[.317,.873,0],.194,dark)
  k.egg(.55,.801,0,.56,.45,.36,coat)
  k.rod([.64,.786,0],[.941,.503,0],.34,coat,'t')
  k.egg(.958,.493,0,.243,.211,.243,dark)
 }
 for(let s of sides){
  k.part('p',camel?.809:.44,camel?1.212:1.062,s*.106,.139,camel?.168:.29,.12,coat,.27,0,.28*s)
  k.egg(camel?1.023:.668,camel?1.085:.865,s*.156,.055,.059,.044,black)
  if(detail)k.rod([camel?.86:.45,camel?1.16:.949,s*.17],[camel?1.133:.875,camel?.925:.571,s*.14],.032,leather)
 }
 k.pop()
 if(camel){
  for(let x of [-.472,.387])harness?k.egg(x,h+.4,0,.64,.78,.54,coat,.1):k.egg(x,h+.404,0,.73,.752,.656,coat)
  if(harness){
   // Breast band, and a strap between the humps that carries the shafts.
   for(let s of sides){
    k.rod([.36,h+.1,s*.42],[.98,h-.03,s*.31],.085,leather,'b');k.rod([.98,h-.03,s*.31],[1.13,h-.09,0],.085,leather,'b')
    k.rod([-.04,h+.44,0],[-.04,h+.27,s*.33],.09,leather,'b');k.rod([-.04,h+.27,s*.33],[-.04,h-.14,s*.41],.09,leather,'b')
   }
  }else{
  k.part('r',-.016,h+.373,0,.583,.287,.946,0x952b24)
  for(let s of sides){
   k.part('r',0,h+.164,s*.417,.895,.632,.328,0xa33628)
   for(let a of [-.354,0,.354])k.box(a,h+.171,s*.429,.056,.643,.338,gold)
   k.box(0,h+.181,s*.592,.875,.062,.025,0x23505b)
   k.rod([-.35,h+.545,s*.33],[.356,h+.545,s*.33],.28,cream)
  }
  }
 }else if(harness){
  // Collar with wooden hames, a small back pad and its girth.
  k.part('ring',.71,h+.2,0,.68,.9,1.5,leather,0,PI/2,-.42)
  for(let s of sides)k.rod([.79,h-.12,s*.325],[.5,h+.68,s*.06],.055,0x8a552c,'b')
  k.box(.08,h+.42,0,.24,.07,.34,leather)
  const belt=a=>[.08,h+.418*cos(a),.385*sin(a)]
  for(let i=0;i<8;i++)k.rod(belt(i*PI/4),belt((i+1)*PI/4),.05,black,'b')
 }else{
  k.part('r',-.064,h+.264,0,.9,.253,.826,0x21505a);k.box(-.064,h+.205,0,.923,.059,.825,gold)
  k.egg(-.054,h+.395,0,.681,.279,.733,leather)
  for(let s of sides)k.rod([.204,h+.53,s*.23],[1.44,h+.604,s*.13],.034,leather)
 }
 k.rod([-.829,h+.238,0],[-1.16,h-.04,0],.205,dark)
 k.rod([-1.16,h-.04,0],[-1.285,h-.858,.23*sin(t*3)],.173,dark,'t')
}
// A dog on a leash ahead of its owner and to the right, clear of the legs.
// distance is in the owner's own scale.
export function walkDog(k,id,t,distance){
 const x=.62,z=.56,[neck,high]=collarOf(id),hand=handOf(id,distance,1)
 k.push(x,0,z);animal(k,id,'dog',t,distance,true,'collar');k.pop()
 const end=[x+neck,high,z],slack=[(hand[0]+end[0])/2,(hand[1]+end[1])/2-.07,.5]
 k.rod(hand,slack,.016,0x7a2f28,'b');k.rod(slack,end,.016,0x7a2f28,'b')
}
// Hands of a seated person(), in that person's own frame.
export const grip=(id,t)=>{const f=sin(t*1.6+id*5.6);return [.43+.06*f,.85+.052*f]}
// An animal at x between two shafts. A horse has a bow that joins their tips over
// the neck, and tugs that tie them to the collar. Camels and bulls go without the
// bow (условно). root and hand are points on the carriage.
// tip: shaft end from x, height, half width. tug: where the harness takes it.
// back: strap over the back. rein: points the reins pass, from x and h.
const shafts={
 horse:{tip:[.74,1.17,.525],tug:[.75,-.02,.31],back:[.08,.4,.17],rein:[[.1,.48,.15],[.7,.42,.31]],bit:.13},
 camel:{tip:[.62,1.22,.56],tug:[.42,.09,.42],back:[-.04,-.14,.41],rein:[[-.05,.36,.46],[.55,.34,.4]],bit:.14},
 bull:{tip:[.78,1.08,.56],tug:[.8,-.1,.34],back:null,rein:[[-.3,.5,.3],[.66,.62,.3]],bit:.15}
}
export function hitch(k,x,id,t,path,root,hand,wood=0x7b4a2a,type='horse'){
 const {tip,tug,back,rein,bit:wide}=shafts[type]
 k.push(x,0,0);animal(k,id,type,t,path,true,true);k.pop()
 const {h,bit}=gait(id,type,t,path),X=x+tip[0],Y=tip[1],w=tip[2]
 if(type==='horse'){
  const bow=a=>[X-.09*sin(a),Y+1.27*sin(a)**.8,.52*cos(a)]
  for(let i=0;i<10;i++)k.rod(bow(i*PI/10),bow((i+1)*PI/10),.07,wood,'b')
 }
 for(let s of sides){
  k.rod([root[0],root[1],s*root[2]],[X+.12,Y+.02,s*w],.085,wood,'t')
  k.rod([X,Y,s*(w+.005)],[x+tug[0],h+tug[1],s*tug[2]],.06,black,'b')
  if(back)k.rod([x+back[0],h+back[1],s*back[2]],[x+back[0],1.1,s*(w-.005)],.035,black,'b')
  const [pad,neck]=rein.map(p=>[x+p[0],h+p[1],s*p[2]])
  k.rod([hand[0],hand[1],s*.134],pad,.026,leather,'b');k.rod(pad,neck,.026,leather,'b')
  k.rod(neck,[x+bit[0],bit[1],s*wide],.026,leather,'b')
 }
}
const loads={
 sacks(k){for(let i=0;i<4;i++)k.egg(-1.07+(i%2)*.632,1.105,Math.floor(i/2)*.43-.215,.872,.568,.569,i%2?0xd4a551:0xe6bf78)},
 carriage(k){
  k.part('r',-.548,1.394,0,1.65,1.215,1.2,0x363637)
  k.part('r',-.546,2,0,1.71,.122,1.28,leather)
  for(let s of sides){k.box(-.54,1.544,.607*s,1.339,.663,.033,gold);k.box(-.54,1.544,.631*s,1.23,.579,.035,0x43505c)}
 },
 // An open droshky: a low padded seat, a rail behind it, guards over the wheels.
 // Two in three carry a passenger. The shape is условно: no drawing of a local one found.
 droshky(k,id,y,t){
  k.box(-.87,1.09,0,.62,.36,1.02,0x3a2f2a);k.box(-.87,1.29,0,.64,.07,1.04,0x6a3f36)
  k.box(-1.2,1.43,0,.07,.36,1.04,0x6a3f36,.14)
  for(let s of sides){k.box(-1.02,1.03,.7*s,1.02,.035,.2,0x3a2f2a);k.rod([-.92,1.38,.5*s],[-1.2,1.52,.5*s],.04,leather,'b')}
  if(hash(id*2.3+5)<2/3){k.push(-.84,.905,0,0,.96);person(k,id*7+1,y,t,null,'sit');k.pop()}
 },
 // The water carrier's cask lies along the cart, with a bung and a tap.
 barrel(k){
  k.part('c',-.5,1.33,0,.98,1.5,.98,0x9a6a3c,PI/2)
  for(let x of [-1.17,-.72,-.28,.17])k.part('c',x,1.33,0,1.005,.06,1.005,0x4a4644,PI/2)
  k.box(-.5,1.84,0,.26,.08,.26,wood);k.rod([-1.24,.98,0],[-1.42,.95,0],.06,0x4a4644)
  for(let x of [-1.05,.05])k.box(x,.87,0,.12,.14,.98,wood)
 },
 bales(k){
  for(let [x,y,z] of [[-1.02,1.09,0],[-.1,1.09,0],[-.56,1.58,0]]){
   k.part('r',x,y,z,.86,.5,1,x<-.9?0xb9a27a:0xa98f68)
   for(let a of [-.22,.22])k.box(x+a,y,z,.035,.515,1.015,0x5b4630)
  }
 },
 // Astrakhan watermelons.
 melons(k){
  for(let i=0;i<20;i++){
   const top=i>14,x=top?-1.05+(i-15)*.26:-1.25+(i%5)*.37,z=top?.13*(i%2?1:-1):(Math.floor(i/5)-1)*.35
   k.part('l',x,top?1.27:.99,z,.35,.34,.34,[0x3f6b35,0x55803f,0x2f5630][i%3],i,i*2)
  }
 }
}
const wood=0x9b582d
// options are described at the top of people.js. The driver sits on the front box.
export function cart(k,id,y,t,path,cargo=true,harness=true,{animal:type='horse',driver=null,load=cargo?'sacks':'carriage'}={}){
 k.shade(-.24,0,3.8,1.52)
 k.box(-.25,.737,0,2.52,.164,1.153,wood)
 for(let s of sides){
  k.box(-.22,.907,s*.565,2.458,.246,.086,wood)
  if(!harness)k.box(1.84,.92,s*.55,2.583,.081,.072,wood)
  for(let a of [-1.02,.64])wheel(k,a,.474,s*.687,.475,path/.475,true)
 }
 loads[load](k,id,y,t)
 k.box(.673,1.051,0,.4,.455,.956,leather)
 k.box(1.12,.865,0,.34,.05,.9,wood)
 if(!harness)return
 k.push(.703,.885,0,0,.97);person(k,id*3,y,t,null,'sit',true,null,driver);k.pop()
 const [x,h]=grip(id*3,t)
 // A cart that has not moved is parked: its animal stands.
 hitch(k,type==='camel'?2.68:2.57,id,t,path||null,[.66,.72,.5],[.703+.97*x,.885+.97*h],undefined,type)
}
export function bird(k,t,white=true){
 for(let s of sides){
  const c=white?0xfff1d3:0x272731,h=.38*sin(4*t),y=h+.214*sin(4*t-.96)
  k.rod([0,0,0],[.041,h,.511*s],.148,c,'t')
  k.rod([.04,h,.511*s],[-.094,y,.956*s],.084,c,'p')
 }
 k.egg(0,0,0,.44,.121,.149,white?0xebe6d3:0x352e30)
}
