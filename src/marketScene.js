// Большие Исады, летнее утро. Штылько (1896), с. 38–39, листы 86–87.
// Силуэты одноэтажных домов на берегу Кутума по виду с Красного моста
// da8f9a4a82. Порядок прилавков и детали упряжи условны.
import {PI,TAU,sin,cos,hash,mod,cart,animal,person} from './figures'
import {sides,ivory,white,umber,coal,wood,glass,crate} from './architecture'

const board=0xb47848, pine=0xd09d67, cord=0x51302a

function shop(b,x,z,n,timber,roof,dormer){
 b.push(x,0,z)
 const w=1.84*n,h=3.46
 b.box(0,h/2,-3.11,w,h,6.2,timber)
 for(let j=0;j<17;j++)b.box(0,.36+j*.176,.005,w,.018,.042,umber)
 b.box(0,.15,0,w,.3,.21,0x97705a)
 b.box(0,h-.14,-3.08,w+.32,.21,6.6,ivory)
 for(let s of sides)b.box((w*.5-.1)*s,h/2,.05,.16,h,.148,white)
 for(let j=0;j<n;j++){
  const x=(j-(n-1)/2)*1.84,door=j===Math.floor(n/2)
  if(door){
   b.box(x,1.34,.06,1.23,2.59,.15,ivory)
   b.box(x,1.31,.144,1.067,2.42,.07,umber)
   for(let s of sides){
    b.box(x+.242*s,1.806,.184,.403,1.133,.044,glass)
    b.box(x+.242*s,.692,.184,.406,.843,.044,board)
   }
   b.box(x,.084,.422,1.59,.168,.847,0x9f764f)
  }else{
   b.box(x,1.74,.054,1.035,1.834,.136,ivory)
   b.box(x,1.74,.137,.847,1.55,.061,glass)
   b.box(x,1.74,.181,.053,1.55,.039,ivory)
   for(let y of [1.45,2.02])b.box(x,y,.181,.843,.049,.041,ivory)
   for(let s of sides)b.box(x+s*.691,1.74,.188,.365,1.558,.066,white,0,.55*s)
   b.box(x,2.704,.105,1.155,.13,.25,white)
  }
 }
 // Four slopes meet along a short ridge.
 for(let j=0;j<18;j++){
  let d=j/18
  b.box(0,h+.048+.101*j,-3.08,w+.56-6.42*d,.123,6.87-6.42*d,roof)
 }
 for(let s of sides){
  b.rod([s*(w/2+.28),h+.061,.366],[s*(w/2-2.93),h+1.854,-3.08],.097,roof)
  b.box(-w*.32+s*.238,4.98,-3.312,.341,1.87,.393,umber)
  b.box(-w*.32+s*.238,5.89,-3.312,.452,.191,.485,coal)
 }
 if(dormer){
  b.box(0,4.01,-1.1,2.92,1.21,1.83,timber)
  b.box(0,4.07,-.136,1.68,.911,.14,ivory)
  for(let s of sides){
   b.box(s*.377,4.07,-.047,.694,.738,.052,glass)
   b.box(s*.754,4.936,-1.087,1.884,.162,2.388,roof,-s*.413)
  }
  for(let j=0;j<7;j++)b.box(0,4.626+j*.09,-.246,2.79-.389*j,.123,.109,timber)
 }
 b.pop()
}

// Low open tables leave a clear sight line from the bridge to the melon stalls.
function counter(b,x,z,goods){
 b.push(x,0,z)
 const cloth=[0x24635b,0xb14832,0x3a696f,0xbf7939][goods]
 for(let s of sides)for(let a of sides)b.box(1.244*s,.392,.337*a,.093,.782,.094,wood)
 b.box(0,.725,0,2.91,.136,.99,board)
 b.box(0,.298,.347,2.59,.099,.072,wood)
 b.box(0,.796,0,2.91,.035,1.04,ivory)
 b.box(-.3,.592,.52,1.013,.489,.031,cloth)
 for(let y of [.405,.449])b.box(-.3,y,.539,.996,.017,.013,ivory)
 for(let i=-1;i<=1;i++){
  b.push(i*.937,.813,0)
  b.part('w',0,.091,0,.891,.183,.804,pine)
  b.part('c',0,.163,0,.923,.044,.832,wood)
  if(goods===0){
   for(let j=0;j<4;j++){
    const x=(j%2-.5)*.333,z=(Math.floor(j/2)-.5)*.324
    for(let a=0;a<2+(j+i+3)%3;a++){
     b.egg(x,.197+a*.053,z,.313,.099,.283,0xd59044)
     b.egg(x,.235+a*.053,z,.17,.033,.146,0xefbd74)
    }
   }
  }else if(goods===1){
   for(let j=0;j<8;j++){
    let a=j*2.4,r=Math.sqrt(j)*.122
    b.part('w',cos(a)*r,.237,sin(a)*r,.135,.238,.13,0x60933b,.23*sin(a))
    b.part('l',cos(a)*r,.355,sin(a)*r,.329,.237+.061*hash(j+i*6),.315,[0x42703a,0x799d3a,0x517729][j%3])
   }
  }else if(goods===2){
   for(let s of sides)for(let j=0;j<3;j++)b.part('t',s*.181,.228+.094*j,0,.362,.091,.368,j%2?ivory:white)
  }else{
   for(let j=0;j<14;j++){
    let a=j*2.4,r=Math.sqrt(j)*.102
    b.egg(cos(a)*r,.38-.329*r,sin(a)*r,.193,.153,.181,j%3?0xc33e1c:0xec6e27)
   }
  }
  b.pop()
 }
 b.pop()
}

function melons(b,x,z,n){
 b.push(x,0,z)
 for(let s of sides){
  b.box(0,.107,s*.584,n*.409,.207,.044,board)
  b.box(s*n*.203,.107,0,.048,.206,1.232,pine)
 }
 for(let layer=0;layer<2;layer++)for(let j=0;j<3-layer;j++)for(let i=0;i<n-layer;i++){
  let a=hash(17*j+i+4*layer),r=.369+.043*a
  b.push((i-(n-layer-1)/2)*.405,.207+.277*layer,(j-1+layer*.5)*.385,a*PI)
  b.egg(0,0,0,r,r,r,a>.56?0x647b2d:0x4d6d2c)
  for(let u=0;u<3;u++)b.egg(0,0,0,r*1.03,r*1.02,.093,0x355524,.074,u*PI/3)
  b.pop()
 }
 b.pop()
}

export function marketSet(b,sign){
 shop(b,-6.864,-9.643,5,0x975e42,0x715446,false)
 shop(b,7.582,-9.522,6,0x845039,0x5b6864,true)
 shop(b,-16.632,-10.081,5,0xb28054,0x726556,true)
 shop(b,17.808,-10.343,5,0x866043,0x765348,false)
 shop(b,-3.515,-35.39,6,0x856047,0x505554,true)
 for(let s of sides){
  b.push(s*2.862,0,-22.102,-s*PI/2)
  shop(b,0,0,5,0x976949,0x615246,false)
  b.pop()
 }
 counter(b,-5.42,-3.443,0)
 counter(b,-2.065,-3.839,1)
 counter(b,2.312,-3.772,2)
 counter(b,5.68,-3.487,3)
 melons(b,-4.711,-1.974,6)
 melons(b,4.967,-1.967,7)
 crate(b,6.884,-2.113,0,.888,true)
 crate(b,-6.548,-1.87,0,.949)
 for(let x of [-5.88,-4.934,4.15,5.81])crate(b,x,-7.49,0,1.148,x<0)
 for(let s of sides)for(let j=0;j<4;j++)crate(b,s*(7.972+j*.913),-3.52,0,.943,j%2)
}

function wagon(k,t){
 // Brake over the last 1.8 m. End the gait at the stance phase.
 const u=Math.max(0,1-t/6.4),remaining=3.214*u*u
 const x=-1.398-remaining
 const gait=-(2.7+.175)*2.45/TAU-remaining
 const bob=.013*sin(remaining*9)*u
 k.push(x,0,.407)
 cart(k,1,1896,t,-remaining,true,false)
 k.push(.493,1.057+bob,0,0,.97)
 person(k,7,1896,t,null,'sit')
 // The skirt follows the driver’s bent knees over the edge of the seat.
 k.part('r',.206,.566,0,.574,.206,.469,0xc45c37,.077)
 k.part('r',.458,.363,0,.363,.48,.487,0xc45c37,.09)
 k.part('r',.475,.164,0,.374,.025,.49,0xe6aa4d)
 for(let s of sides)k.rod([.168,.564,s*.228],[.378,.575,s*.24],.022,0xe6aa4d)
 k.pop()
 const sway=.035*sin(gait*2*TAU/2.45+5.4)
 k.push(2.59,0,0)
 animal(k,1,'camel',t,gait)
 k.pop()
 const bend=sin(gait*2*TAU/2.45+5.4)*.034+.032*cos(t*2.4+1)
 const hx=3.18+1.133*cos(bend)-.925*sin(bend)
 const hy=1.527+sway+1.133*sin(bend)+.925*cos(bend)
 const hand=sin(t*1.6+7*5.6)
 for(let s of sides){
  const buckle=[3.108,.92,.55*s]
  k.rod(buckle,[3.297,1.504+sway,.324*s],.073,cord)
  k.rod(buckle,[2.907,1.742+sway,.542*s],.056,cord)
  k.egg(...buckle,.115,.102,.108,0xe2af59)
  // Reins pass around the outside of the pack and attach to the moving bridle.
  const start=[.493+.97*(.43+.06*hand),1.057+bob+.97*(.85+.045*hand),s*.134]
  const mid=[1.936,1.641+.041*hand,s*.653],near=[3.078,1.753+sway,s*.645]
  k.rod(start,mid,.023,cord)
  k.rod(mid,near,.023,cord)
  k.rod(near,[hx,hy,s*.14],.023,cord)
 }
 k.pop()
}

export function marketAction(k,t,actor){
 wagon(k,t)
 for(let [i,x,z] of [[5,-5.39,-4.08],[16,-2.117,-4.472],[9,2.273,-4.402],[12,5.462,-4.112]])
  actor(i,x,0,z,-PI/2+.084*sin(i+t*.7),'trade')
 actor(4,-2.353,0,-2.822,1.296,'trade')
 actor(14,2.114,0,-2.718,1.71,'trade')
 actor(10,3.111,0,-2.719,1.938)
 actor(6,-1.341,0,-2.446,2.029)
 for(let j=0;j<6;j++){
  const dir=j%2?1:-1,walk=t*(.792+.194*hash(j))
  actor(21+j,(mod(j*4.51+walk,26)-13)*dir,0,dir>0?-5.728:-6.706,dir>0?0:PI,j%3===0?'carry':'',walk)
 }
 actor(32,-.27,0,-12.875+Math.min(8.57,.791*t),-PI/2,'carry',t<10.84?.791*t:null)
}
