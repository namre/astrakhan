// Komsomolskaya embankment of the 1970s and 1980s: the concrete slope to the Volga, a
// working boat with rowing boats where Pobedy boulevard ends, the stand of the water
// rescuers. Forms after the photographs named in README, sizes by eye, about ±20 %.
import {Solid} from './temples'
import {sign} from './landmarks20'
import {beam} from './childhood'
const {PI,sin,cos,hypot,atan2,round}=Math
const glass=0x2d3b45,white=0xf0ece0,iron=0x3c4347,concrete=0xe9dfc8,joint=0xb5ab97,walk=0xcfc7b5,grass=0x8ea35c,plank=0x8a7863,dark=0x34302c,red=0xa8362f,blue=0x4d7f9b

// ---- The slope. The line is the water's edge of the map, [x, z], going north. Past
// the beach at «Рыбак», where the picture of 1977 still has sand.
export const bankLine=[[918,-2450],[945,-2500],[977,-2550],[1009,-2600],[1032,-2650],[1052,-2700],[1067,-2750],[1081,-2800],[1094,-2850],[1108,-2900],[1120,-2950],[1127,-3000],[1133,-3050],[1135,-3100],[1137,-3150]]
const landward=bankLine.map((p,i)=>{const a=bankLine[Math.max(0,i-1)],b=bankLine[Math.min(bankLine.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return [(a[1]-b[1])/l,(b[0]-a[0])/l]})
// [metres from the water's edge, height]: a ledge in the water, the slabs, the walk, turf.
const profile=[[-6,-.3],[-6,.25],[-4.4,.25],[4,1.5],[7,1.5],[13,.02]],skin=[joint,walk,concrete,walk,grass]
const [bx,bz]=bankLine[7]
function slope(){
 const s=new Solid(bx,bz),P=(i,t,d,h)=>{const j=Math.min(i+1,bankLine.length-1),m=k=>bankLine[i][k]+(bankLine[j][k]-bankLine[i][k])*t+(landward[i][k]+(landward[j][k]-landward[i][k])*t)*d;return [m(0)-bx,h,m(1)-bz]}
 for(let i=0;i<bankLine.length-1;i++){
  for(let q=0;q<skin.length;q++){const [d,h]=profile[q],[D,H]=profile[q+1];s.quad(P(i,0,d,h),P(i,1,d,h),P(i,1,D,H),P(i,0,D,H),skin[q])}
  // Joints between the slabs, one line along and eight down.
  s.quad(P(i,0,-.3,.9),P(i,1,-.3,.9),P(i,1,-.1,.93),P(i,0,-.1,.93),joint)
  for(let q=0;q<8;q++){const t=q/8,w=.0025;s.quad(P(i,t,-4.4,.28),P(i,t+w,-4.4,.28),P(i,t+w,4,1.53),P(i,t,4,1.53),joint)}
  // Stairs to the water, on every fourth stretch.
  if(i%4===2)for(let q=0;q<7;q++){const d=4-q*1.2,h=1.5-q*.18,a=.47,b=.53;s.quad(P(i,a,d,h+.06),P(i,b,d,h+.06),P(i,b,d-1.2,h+.06),P(i,a,d-1.2,h+.06),white);s.quad(P(i,a,d-1.2,h+.06),P(i,b,d-1.2,h+.06),P(i,b,d-1.2,h-.14),P(i,a,d-1.2,h-.14),joint)}
 }
 for(const [i,t] of [[0,0],[bankLine.length-2,1]])s.quad(P(i,t,-6,-.3),P(i,t,4,1.5),P(i,t,7,1.5),P(i,t,13,-.3),joint)
 // A motor boat with its foam, as on the slide.
 const u=1012-bx,v=-2745-bz,a=1.28,f=(x,y,z)=>[u+x*cos(a)-z*sin(a),y,v+x*sin(a)+z*cos(a)]
 for(const e of [-1,1]){s.quad(f(-2.2,-.05,0),f(1,-.05,0),f(1,.6,e*.8),f(-2.2,.55,e*.75),white);s.tri(f(1,-.05,0),f(2.8,.8,0),f(1,.6,e*.8),white);s.quad(f(-3,.04,e*.4),f(1.6,.04,e*.7),f(-6,.04,e*2.6),f(-13,.04,e*3.4),0xf4f1ea)}
 s.quad(f(-2.2,.3,-.7),f(1,.3,-.7),f(1,.3,.7),f(-2.2,.3,.7),blue);s.quad(f(.7,.6,-.7),f(.7,.6,.7),f(.4,1.05,.6),f(.4,1.05,-.6),glass);s.quad(f(-2.2,.04,-1),f(-2.2,.04,1),f(-8,.04,1.3),f(-8,.04,-1.3),0xf4f1ea)
 return s
}

// ---- The bank before the restaurant came: u runs north along the water, v to the land.
export const berth={x:842,z:-2291,a:atan2(-50,13),from:1968,to:1977}
function boats(){
 const s=new Solid(berth.x,berth.z,berth.a),hull=0x4b4744,deck=0x7b6a58,cabin=0xd9d4c6,wood=0x6f5a47
 // Trodden sand along the water.
 for(let i=0;i<10;i++){const f=(j,e)=>[-44+j*10,.03,e?11+j*3%4*1.6:-1.5];s.quad(f(i,0),f(i+1,0),f(i+1,1),f(i,1),i%2?0xd0bd95:0xcab68d)}
 // The hull in five frames: [u, half width, height of the side].
 const c=-11,ribs=[[-13,1.6,1.9],[-10,2.7,1.7],[2,3,1.6],[9,2.4,2.1],[13.6,0,3.1]],g=(u,v,y)=>[c0+u,y,c+v],c0=-12
 for(let i=1;i<ribs.length;i++)for(const e of [-1,1]){
  const [u,w,h]=ribs[i-1],[U,W,H]=ribs[i],n=.72
  s.quad(g(u,e*w*n,-.3),g(U-(W?0:1.6),e*W*n,-.3),g(U,e*W,H),g(u,e*w,h),hull);s.quad(g(u,e*(w+.05),h-.55),g(U,e*(W+.05),H-.55),g(U,e*(W+.05),H-.35),g(u,e*(w+.05),h-.35),white)
  s.quad(g(u,0,h-.25),g(U,0,H-.25),g(U,e*W,H-.25),g(u,e*w,h-.25),deck)
 }
 s.quad(g(-13,-1.6,1.9),g(-13,1.6,1.9),g(-13,1.15,-.3),g(-13,-1.15,-.3),hull)
 // Deck house with the bridge over it, funnel, mast, a derrick over the hold.
 s.box(c0-6,c,1.5,8,4,2.2,cabin);s.box(c0-4,c,3.7,3.4,3.2,2,cabin);s.box(c0-4,c,5.7,3.9,3.7,.14,iron);s.lathe(c0-7.2,c,[[3.7,.55],[6,.5],[6,.62],[6.3,.62],[6.3,0]],iron,8)
 for(const e of [-1,1]){for(let i=0;i<4;i++)s.pane(c0-9+i*1.9,c+e*2.02,2.4,e*PI/2,.5,.5,'o',.06,glass,white);for(const o of [-1,0,1])s.pane(c0-4+o,c+e*1.62,4.5,e*PI/2,.7,.75,'',.05,glass,white);for(let i=0;i<6;i++)s.box(c0-12.4+i*1.2,c+e*2.2,1.6,.06,.06,1,white);s.box(c0-9.4,c+e*2.2,2.55,6.1,.05,.06,white)}
 for(const o of [-.9,0,.9])s.pane(c0-2.28,c+o,4.5,0,.7,.75,'',.05,glass,white)
 s.box(c0-4.6,c,5.8,.14,.14,5.4,iron);beam(s,[c0-4.6,9.8,c],[c0-4.6,9.8,c+.01],.5,iron);s.box(c0-4.6,c,9.6,.08,2,.08,iron)
 s.box(c0+1.5,c,1.4,3.4,2.6,.8,0xc9c3b5);s.lathe(c0-1.2,c+.6,[[1.5,.45],[3,.45],[3,0]],iron,8);beam(s,[c0-.6,1.8,c],[c0+5.4,8.2,c],.3,iron);beam(s,[c0+5.4,8.2,c],[c0-4.6,10.4,c],.06,iron);beam(s,[c0+5.4,8.2,c],[c0+5.4,2.6,c],.05,iron)
 // The boarded shed on piles with a steep roof.
 s.box(-32,2,-.3,20,11,1.1,plank);s.box(-32,2.4,.8,18,9.4,3.6,wood);for(let i=0;i<24;i++)s.box(-40.6+i*.75,-2.33,.8,.07,.05,3.6,0x4f4034);s.roof(-32,2.4,20,12,4.4,5.4,0x594b40,0,0)
 for(let i=0;i<9;i++)s.box(-41.5+i*2.4,-3.7,-.4,.24,.24,2,dark)
 for(const e of [-1,1])s.tri([-32+e*9,4.4,-2.3],[-32+e*9,4.4,7.1],[-32+e*9,9.4,2.4],wood)
 // Old piles, a plank way and rowing boats, some afloat, some turned over on the sand.
 for(let i=0;i<13;i++)s.box(5+i*1.7,-6+i%3*.5,-.4,.18,.18,.9+i*7%4*.2,dark);s.box(14,-5.2,.35,17,.7,.1,plank)
 const boat=(o,p,t,up,k)=>{const C=cos(t),S=sin(t),q=up?-1:1,y0=up?.75:.05,f=(a,y,b)=>[o+a*C-b*S,y0+q*y,p+a*S+b*C]
  for(const e of [-1,1]){s.quad(f(-2.6,0,0),f(1.6,0,0),f(1.7,.6,e*.75),f(-2.6,.6,e*.6),k);s.tri(f(1.6,0,0),f(3.2,.7,0),f(1.7,.6,e*.75),k)}s.quad(f(-2.6,.6,-.6),f(-2.6,.6,.6),f(-2.6,0,.1),f(-2.6,0,-.1),k);if(!up)for(const a of [-1.4,.3])s.quad(f(a,.45,-.65),f(a,.45,.65),f(a+.3,.45,.65),f(a+.3,.45,-.65),plank)}
 const paint=[0x5d5348,0x6f7f7c,0x4f4a44,0x7d6a55]
 for(let i=0;i<7;i++)boat(9+i*4.6,-8.2+i%2*1.5,.1+i%3*.12,false,paint[i%4]);for(let i=0;i<9;i++)boat(4+i*4.4,4+i*5%4,1.2+i%4*.25,i%3>0,paint[(i+1)%4])
 for(let i=0;i<8;i++)beam(s,[16+i*2.5,.2+i%2*.2,9+i%3],[21+i*2.5,.25,10+i%4*.6],.3,plank)
 return s
}

// ---- The stand of the rescuers between the road and the house. u runs north, the front
// looks at -v, to the river.
export const post={x:1018,z:-2549.5,a:atan2(-.892,.453),from:1985,to:1992}
function rescue(){
 const s=new Solid(post.x,post.z,post.a),board=0x4c5a63,wood=0x5b4a3c,wall=0x6d5a48
 // A tall board on posts; the picture leaves only the first and the last letters.
 for(const u of [-1.5,1.7])s.box(u,.1,0,.12,.12,3.6,iron);s.box(.1,0,1.9,3.8,.08,1.6,board);sign(s,'СПАСАТЕЛЬНЫЙ',1.88,-.07,-1,0,2.75,.36,white);sign(s,'ПОСТ',.75,-.07,-1,0,2.1,.36,white)
 // The case with posters under a cornice, a bench before it.
 s.box(-3.6,.05,.55,2.5,.3,2,wall);s.box(-3.6,0,2.55,2.9,.6,.14,wood);for(const e of [-1,1])s.box(-3.6+e*1.3,0,0,.16,.36,2.6,wood)
 for(const o of [-.55,.55]){s.pane(-3.6+o,-.12,.75,-PI/2,.95,1.6,'',.03,white,wood);for(let i=0;i<3;i++){s.box(-3.6+o,-.2,.85+i*.5,.7,.02,.36,[0xd9b48a,0xb9cbd0,0xe0c9a0][i]);s.box(-3.6+o-.1+i*.1,-.23,.92+i*.5,.16,.02,.22,[red,blue,dark][i])}}
 s.box(-3.3,-.9,.42,2.6,.36,.07,plank);for(const e of [-1,1])s.box(-3.3+e*1.1,-.9,0,.1,.32,.42,iron)
 // The ladder and a ring buoy.
 for(const e of [-1,1])s.box(3.1+e*.4,.2,0,.09,.09,4.1,plank);for(let i=0;i<9;i++)s.box(3.1,.2,.4+i*.43,.8,.07,.07,plank)
 for(let i=0;i<12;i++){const p=(t,r)=>[1.1+r*cos(t),1.35+r*sin(t),-.12];s.quad(p(i*PI/6,.24),p(i*PI/6+PI/6,.24),p(i*PI/6+PI/6,.42),p(i*PI/6,.42),i%3?white:red)}
 // Three bicycles on the asphalt.
 for(const [u,v,t,k] of [[1.6,-3.4,.5,blue],[-.4,-3.9,.35,red],[-2.3,-3.5,.6,0x4f6b52]]){
  const C=cos(t),S=sin(t),f=(a,y,b=0)=>[u+a*C-b*S,y,v+a*S+b*C],rod=(a,b,w=.045)=>beam(s,f(...a),f(...b),w,k)
  for(const e of [-.53,.53])for(let i=0;i<14;i++){const p=(j,r)=>f(e+r*cos(j*PI/7),.33+r*sin(j*PI/7));s.quad(p(i,.28),p(i+1,.28),p(i+1,.34),p(i,.34),dark)}
  rod([-.53,.33],[-.05,.3]);rod([-.53,.33],[-.2,.85]);rod([-.05,.3],[-.22,.95]);rod([-.05,.3],[.36,.8]);rod([.53,.33],[.33,1.02]);rod([.33,1.02,-.28],[.33,1.02,.28])
  const [x,,z]=f(-.22,0);s.box(x,z,.95,.24,.16,.07,dark)
 }
 return s
}
export const embankmentGrounds=[
 {id:'berth75',from:berth.from,to:berth.to,x:berth.x,z:berth.z,make:boats},
 {id:'bank80',from:1970,to:2021,x:bx,z:bz,reach:420,make:slope},
 {id:'post87',from:post.from,to:post.to,x:post.x,z:post.z,make:rescue}
]
// Boys with the bicycles and two smaller ones by the case, [u, v, yaw, scale, id].
export const cyclists=[[1.2,-3,-1.4,1,83],[-.8,-3.4,-1.8,1,86],[-2.7,-3.1,-1.4,1,92],[-4.2,-2,-2.4,.74,95],[-5,-1.7,-2.1,.72,98]]
