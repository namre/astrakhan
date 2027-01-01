// The ice cream cafe on piles over Swan lake. Pictures: https://pastvu.com/p/667296 (1960-1965),
// 1592276 (1961), 210688 and 210689 (1963), 1543908 (1966, in colour), 210066.
// The sizes are by the people of 210688: a bay of 3.2 m, a front of 26 m, the floor 1.6 m above
// the bank. It stood on the south-western shore; the viewing platform of today has the same
// length and bow there, so the cafe is put on it. That is a guess, and so are the colours of
// the umbrellas and the plan behind the front. On a picture of 1958 (1155714) the shore is empty.
import {Solid} from './temples'
import {sign} from './landmarks20'
const {PI,sin,cos,round}=Math,north=-PI/2
const wall=0xb9cdd4,white=0xf3efe4,tin=0x9aa3a2,dark=0x33383a,glass=0x3c5058,pile=0x5c5245,floor=0xa79c88,blue=0x3f78a8,red=0xa8362f
export const cafe={x:-638,z:493,a:.42,from:1960,to:1967}
const F=1.6,bay=3.2,half=2.5*bay,W=5,D=6.5,A=half+3.4,B=10
// The rim of the terrace, from one end of the bow to the other.
const rim=(t,k=0)=>[(A+k)*cos(t),-(B+k)*sin(t)],n=20
function house(s,e){
 const u=e*(half+W/2)
 s.box(u,D/2,-1.2,W,D,F+1.2,0x9fa9a8);s.box(u,D/2,F,W,D,4.9,wall)
 // The ridge runs from the street to the water, a round eye in both gables.
 const g=W/2+.3,y=F+4.9,Y=y+1.25
 for(const [v,o] of [[-.3,-1],[D+.3,1]]){s.tri([u-g,y,v],[u+g,y,v],[u,Y,v],wall);s.pane(u,v+o*.02,y+.3,o*PI/2,.45,.45,'o',.08,dark,white);for(const q of [-1,1])s.quad([u+q*g,y-.1,v+o*.03],[u,Y-.1,v+o*.03],[u,Y+.12,v+o*.03],[u+q*g,y+.12,v+o*.03],white)}
 for(const q of [-1,1])s.quad([u+q*g,y+.1,-.35],[u,Y+.12,-.35],[u,Y+.12,D+.35],[u+q*g,y+.1,D+.35],tin)
 for(const q of [-1,1])for(const v of [-.06,D+.06]){s.box(u+q*(W/2-.5),v,F,.95,.16,4.9,wall);for(const h of [3.5,4.65])s.box(u+q*(W/2-.5),v,F+h,1.15,.3,.16,white)}
 // A tall arch on the outer side and to the street, a hatch to the terrace.
 s.pane(e*(half+W+.02),D/2,F+.5,e>0?0:PI,1.9,3.3,'r',.14,glass,white);s.pane(u,D+.04,F+.5,PI/2,1.7,3.1,'r',.14,glass,white);s.pane(u-e*.9,-.04,F+.05,north,.95,2,'',.08,dark,white)
 // «Кафе» runs along the ridge and looks outwards: from the lake one of the two is mirrored.
 s.box(u,D/2,Y+.3,.06,4,.06,dark);for(const q of [-1.7,0,1.7])s.box(u,D/2+q,Y,.07,.07,.9,dark)
 sign(s,'КАФЕ',u+e*.06,D/2+e*1.75,0,-e,Y+.4,1.2,red)
}
function hall(){
 const s=new Solid(cafe.x,cafe.z,cafe.a),top=F+3.7
 house(s,-1);house(s,1)
 s.box(0,D/2,-1.2,2*half,D,F+1.2,0x9fa9a8,floor)
 for(const v of [.5,D-.5]){
  for(let i=0;i<6;i++){const u=Math.max(-half+.3,Math.min(half-.3,-half+i*bay));s.lathe(u,v,[[F,.34],[F+.2,.34],[F+.2,.27],[top-.5,.23],[top-.45,.3],[top,.42]],white,8)}
  s.box(0,v,top,2*half,.75,.55,white);s.box(0,v,top+.55,2*half,1.1,.16,white)
 }
 s.box(0,D/2,top+.62,2*half,D+.2,.14,tin)
 // «Мороженое» between two cones, twice, to the street and to the water.
 for(const v of [.2,D-.2]){
  s.box(0,v,top+.95,11.6,.06,.07,dark);s.box(0,v,top+2.25,11.6,.05,.05,dark);for(let i=0;i<6;i++)s.box(-5.5+i*2.2,v,top+.7,.06,.06,1.6,dark)
  const o=v<1?-1:1;sign(s,'МОРОЖЕНОЕ',-o*4.35,v+o*.07,o,0,top+1.02,1.35,o>0?0xa9bab0:0x2f6152)
  for(const q of [-1,1]){s.tri([q*5.5-.35,top+2.1,v+o*.08],[q*5.5+.35,top+2.1,v+o*.08],[q*5.5,top+1,v+o*.08],0xc98a4a);s.box(q*5.5,v+o*.08,top+2.1,.75,.05,.25,white)}
 }
 // Steps from the street into the middle bay, a rail in the others.
 for(let i=0;i<5;i++)s.box(0,D+.25+i*.34,0,bay-.5+i*.3,.36,F-i*.32,0xb9b2a2)
 for(const i of [0,1,3,4]){const u=-half+(i+.5)*bay;s.box(u,D-.5,F+.85,bay-.6,.14,.12,white);for(let j=0;j<7;j++)s.box(u-1.14+j*.38,D-.5,F,.1,.08,.85,white)}
 return s
}
// Places of the umbrellas on the terrace, [u, v].
const shades=[[-8,-2.2],[-4,-2.4],[0,-2.2],[4,-2.4],[8,-2.2],[-6.6,-5.2],[-2.3,-5.4],[2.3,-5.4],[6.6,-5.2],[-3.6,-8],[0,-8.3],[3.6,-8]]
function terrace(){
 const s=new Solid(cafe.x,cafe.z,cafe.a)
 for(let i=0;i<n;i++){
  const t=i*PI/n,T=(i+1)*PI/n,[a,b]=rim(t),[c,d]=rim(T),[p,q]=rim((t+T)/2,-.08)
  s.tri([0,F,0],[a,F,b],[c,F,d],floor);s.quad([a,F-.35,b],[c,F-.35,d],[c,F+.03,d],[a,F+.03,b],0x8c8474)
  s.quad([a,F+.9,b],[c,F+.9,d],[c,F+1.02,d],[a,F+1.02,b],0xd8d2c2);{const [e,f]=rim(t,-.2),[g,h]=rim(T,-.2);s.quad([a,F+1.02,b],[c,F+1.02,d],[g,F+1.02,h],[e,F+1.02,f],0xd8d2c2)}
  for(let j=0;j<5;j++){const t0=t+(j+.25)*PI/n/5,t1=t0+PI/n/9,[x,y]=rim(t0,-.06),[X,Z]=rim(t1,-.06);s.quad([x,F,y],[X,F,Z],[X,F+.9,Z],[x,F+.9,y],0xcfc8b8)}
  if(i%2)s.lathe(p,q,[[-1.2,.16],[F-.3,.14]],pile,6)
 }
 for(let i=1;i<8;i++){const [u,v]=rim(i*PI/8,-3.6);s.lathe(u,v,[[-1.2,.16],[F-.3,.14]],pile,5)}
 // Striped umbrellas with a scalloped edge over round tables.
 shades.forEach(([u,v],i)=>{
  s.lathe(u,v,[[F,.04],[F+2.5,.03]],white,4);s.lathe(u,v,[[F+.7,.5],[F+.76,.5],[F+.76,0]],white,8)
  for(let j=0;j<10;j++){const f=(r,t,y)=>[u+r*cos(t*PI/5),y,v+r*sin(t*PI/5)],k=j%2?white:i%3?blue:red;s.tri([u,F+2.6,v],f(1.5,j,F+2.05),f(1.5,j+1,F+2.05),k);s.tri(f(1.5,j,F+2.05),f(1.5,j+1,F+2.05),f(1.52,j+.5,F+1.85),k)}
  for(const t of [.6,2.2,3.9,5.3]){const x=u+.95*cos(t),y=v+.95*sin(t);s.box(x,y,F+.42,.4,.4,.05,0x8a6b48);s.lathe(x,y,[[F,.13],[F+.42,.05]],dark,4)}
 })
 return s
}
export const cafeGrounds=[['lakecafe',hall],['lakecafeTerrace',terrace]].map(([id,make])=>({id,from:cafe.from,to:cafe.to,x:cafe.x,z:cafe.z,make}))
export const cafeAt=year=>year>=cafe.from&&year<cafe.to
// Guests at the tables, a few on the way from the street. [u, v, yaw, scale, id, height, pose]
export const guests=[...shades.flatMap(([u,v],i)=>[.6,2.2,3.9,5.3].filter((_,j)=>(i*3+j)%4<(i%3?2:3)).map((t,j)=>[round((u+.95*cos(t))*100)/100,round((v+.95*sin(t))*100)/100,t+PI,(i+j)%5?.97:.72,40+i*5+j*2,F,'sit'])),
 [-7.5,-7.1,-2.1,.95,40,F],[1.2,3.2,-1.5,.96,52,F],[-.9,2.2,-1.3,.97,47,F],[-4.5,12,-.2,.95,58,0],[-3.7,12.3,-.2,.6,64,0],[3.8,11.6,3,.97,35,0]]
