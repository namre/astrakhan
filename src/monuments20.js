// Monuments of the Soviet century that stand on their own ground. Place, years, sources
// and what is guessed are in monuments20.json. `face` is the direction the front looks:
// 0 east, 90 south. Shapes are after the photographs named there, heights by eye. The
// monument of the Bratsky garden is in parade.js, that of Lenin Square in grounds.js.
import {Solid} from './temples'
import {shipyard} from './shipyard'
import rows from './monuments20.json'
const {PI,sin,cos,hypot}=Math
const bronze=0x5a564a,granite=0x8e8d89,dark=0x3b3a3c,black=0x2f2f32,red=0x9c5a50,pale=0xdedbd2,plaster=0xd2cfc6,marble=0xc9bfae,gold=0xc5a253,paving=0xbdb3a4,bed=0x71904e,flowers=0xb0614e
// An upright body from ellipses [height, half depth, half width, forward, sideways].
function loft(s,rings,k,n=8,shade){
 let old
 for(const [y,p,q,u=0,v=0] of rings){
  const ring=Array.from({length:n},(_,i)=>[u+p*cos(i*2*PI/n),y,v+q*sin(i*2*PI/n)])
  if(old)for(let i=0;i<n;i++)s.quad(old[i],old[(i+1)%n],ring[(i+1)%n],ring[i],shade?shade(i):k)
  old=ring
 }
}
// A square bar between two points, for arms, legs, guns.
function limb(s,a,b,r,q,k){
 const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hypot(...d)||1,flat=hypot(d[0],d[2])
 const x=flat>.01*l?[-d[2]/flat,0,d[0]/flat]:[0,0,1],y=[(d[1]*x[2]-d[2]*x[1])/l,(d[2]*x[0]-d[0]*x[2])/l,(d[0]*x[1]-d[1]*x[0])/l]
 const at=(p,w,i)=>{const c=[1,1,-1,-1][i%4]*w,e=[1,-1,-1,1][i%4]*w;return p.map((n,j)=>n+x[j]*c+y[j]*e)}
 for(let i=0;i<4;i++)s.quad(at(a,r,i),at(a,r,i+1),at(b,q,i+1),at(b,q,i),k)
 s.quad(at(b,q,0),at(b,q,1),at(b,q,2),at(b,q,3),k)
}
function head(s,p,h,k,cap){
 const [u,y,v]=p,r=rings=>loft(s,rings.map(([a,b,c,d=0])=>[y+a*h,b*h,c*h,u+d*h,v]),k)
 r([[-.03,.034,.036],[.01,.036,.036],[.03,.052,.044,.008],[.075,.06,.052],[.11,.058,.052],[.135,.036,.034],[.142,.001,.001]])
 if(cap)r([[.095,.075,.058,.02],[.115,.074,.07,.008],[.14,.06,.06],[.145,.001,.001]])
}
// The common figure. Everything in shares of its height h: arms are [elbow, hand],
// each [forward, up, sideways], the right one first. coat is where the skirt ends.
function figure(s,y,h,k,{coat=.28,flare=1,cap,arms,step=.05}){
 const at=([u,a,v])=>[u*h,y+a*h,v*h]
 for(const v of [-1,1]){
  const foot=[v*step,.02,v*.062]
  limb(s,at(foot),at([v*step*.4,.5,v*.055]),.036*h,.05*h,k)
  s.box((foot[0]+.025)*h,foot[2]*h,y,.13*h,.065*h,.045*h,k)
 }
 loft(s,[[coat,.13*flare,.15*flare,-.01*flare],[.5,.1,.12],[.62,.088,.112],[.76,.098,.142],[.82,.075,.125],[.85,.045,.06],[.87,.03,.03]].map(([a,b,c,d=0])=>[y+a*h,b*h,c*h,d*h]),k,9)
 head(s,at([.01,.855,0]),h,k,cap)
 for(const [i,[elbow,hand]] of arms.entries()){
  const shoulder=[0,.8,i?-.13:.13]
  limb(s,at(shoulder),at(elbow),.042*h,.036*h,k);limb(s,at(elbow),at(hand),.036*h,.026*h,k)
 }
}
function bust(s,y,h,k){
 loft(s,[[0,.13,.17],[.12,.17,.3],[.34,.19,.36],[.46,.16,.3],[.54,.1,.13]].map(([a,b,c])=>[y+a*h,b*h,c*h]),k)
 head(s,[.03*h,y+.57*h,0],h*2.95,k)
}
// Blocks one on another, [depth, width, height, colour, half depth and half width on top].
function pedestal(s,blocks,y=0){
 for(const [d,w,h,k,D=d,W=w] of blocks){
  const low=[[-d,-w],[d,-w],[d,w],[-d,w]],top=[[-D,-W],[D,-W],[D,W],[-D,W]]
  for(let i=0;i<4;i++){const j=(i+1)%4,p=([a,b],h)=>[a/2,h,b/2];s.quad(p(low[i],y),p(low[j],y),p(top[j],y+h),p(top[i],y+h),k)}
  s.quad(...top.map(([a,b])=>[a/2,y+h,b/2]),k);y+=h
 }
 return y
}
function star(s,u,y,v,r,k,side=false){
 const p=i=>{const a=PI/2+i*PI/5,q=i%2?r*.4:r;return side?[u+q*cos(a),y+q*sin(a),v]:[u,y+q*sin(a),v+q*cos(a)]}
 for(let i=0;i<10;i++)s.tri([u,y,v],p(i),p(i+1),k)
}
// A lawn with a kerb and a band of flowers.
function garden(s,w,h=.12){s.box(0,0,0,w,w,h,marble,bed);s.box(0,0,h,w*.86,w*.86,.1,flowers);s.box(0,0,h,w*.76,w*.76,.12,bed)}
export const shapes={
 trusov(s){
  s.box(0,0,0,6.4,5.6,.25,granite);s.box(.3,0,.25,5,4.6,.3,dark);s.box(2.9,-1.8,0,.7,.8,.9,black);s.box(2.9,1.8,0,.7,.8,.9,black)
  const y=pedestal(s,[[3.3,3.8,.5,black],[3,3.4,2.9,red,2.4,2.7],[2.5,2.9,.45,red]],.55)
  s.pane(1.43,0,1.1,0,1.7,1,'',0,pale);s.pane(1.33,0,2.25,0,1.5,1.5,'r',.16,black,gold)
  s.lathe(1.35,0,[[2.35,.36],[2.75,.3],[2.85,.12]],pale,6);s.lathe(1.35,0,[[2.85,.14],[3.1,.19],[3.3,0]],pale,6)
  // A worker on one knee among broken stones, a flag behind him.
  s.box(-.1,0,y,1.6,2,.3,bronze);limb(s,[.4,y+.3,.35],[.45,y+.95,.3],.16,.15,bronze);limb(s,[.45,y+.95,.3],[-.1,y+.95,.15],.17,.18,bronze);limb(s,[.3,y+.35,-.3],[-.1,y+.9,-.15],.17,.18,bronze)
  loft(s,[[y+.75,.25,.32],[y+1.3,.22,.3],[y+1.6,.24,.38],[y+1.72,.1,.12]],bronze);head(s,[.05,y+1.78,0],2.1,bronze)
  limb(s,[0,y+1.62,.32],[.25,y+1.95,.55],.1,.08,bronze);limb(s,[.25,y+1.95,.55],[.2,y+2.5,.5],.08,.06,bronze)
  limb(s,[0,y+1.62,-.32],[.3,y+1.2,-.4],.1,.08,bronze);limb(s,[-.4,y,-.6],[-.5,y+2.6,-.75],.05,.04,bronze);s.quad([-.5,y+2.6,-.75],[-.42,y+1.2,-.65],[-.7,y+.9,.2],[-.75,y+2,.1],bronze)
 },
 sailors(s){
  const wall=0xcfc8bb
  s.box(0,0,0,11,11,.95,wall,paving);for(const i of [0,1,2])s.box(5.8+i*.4,-3.2,0,.4,2.6,.75-i*.25,wall)
  for(const a of [-1,1])for(const b of [-1,1]){s.box(a*5.1,b*5.1,0,1.1,1.1,1.6,wall);s.lathe(a*5.1,b*5.1,[[1.6,.2],[1.9,.5],[2.25,.5],[2.6,.1]],wall,7)}
  let y=pedestal(s,[[6.2,6.2,1.9,wall,5.8,5.8],[4,4,1,wall,3,3],[2.2,2.2,2,wall],[2.7,2.7,.7,wall]],.95)
  for(const a of [-1,1])for(const b of [-1,1]){s.box(a*2.3,b*2.3,2.85,1.1,1.1,.4,wall);s.lathe(a*2.3,b*2.3,[[3.25,.6],[4.5,0]],0x9d978c,4,PI/4)}
  s.pane(2.98,0,1.3,0,1.7,1.2,'r',.14,bronze,marble)
  for(const b of [-1,1])for(const f of [-1,1]){s.lathe(f*1.05,b*.62,[[5.1,.5],[5.1,.0]],marble,7);star(s,f*1.14,4.7,b*.62,.45,dark)}
  // The naval guns on either side, barrels up.
  for(const b of [-1,1]){limb(s,[-.3,3.9,b*1],[.9,5.4,b*3.4],.17,.09,bronze);s.box(-.2,b*1.35,3.6,.6,.6,.7,bronze)}
  s.lathe(0,0,[[y,.98],[y+4,.82],[y+4,1.05],[y+4.45,1.05],[y+4.7,1.5],[y+4.9,1.75]],wall,12);s.box(0,0,y+4.9,2.9,2.9,.16,wall)
  y+=5.06;for(const h of [.35,.7])for(const b of [-1.35,1.35]){s.box(0,b,y+h,2.7,.05,.05,dark);s.box(b,0,y+h,.05,2.7,.05,dark)}
  for(const a of [-1.35,1.35])for(const b of [-1.35,1.35])s.box(a,b,y,.07,.07,.75,dark)
  s.lathe(0,0,[[y,.7],[y+.75,.7],[y+.75,.85],[y+.85,.8],[y+1.15,.5],[y+1.3,.12],[y+1.5,.08]],wall,9)
  for(const t of [0,1])star(s,0,y+1.95,0,.5,0xb23a34,!t)
 },
 burov(s){garden(s,4.4);bust(s,pedestal(s,[[1.5,1.5,.35,granite],[1,1,1.7,granite,.85,.85],[1.05,1.05,.15,granite]],.1),1,bronze)},
 'kremlin-obelisk'(s){
  const base=0x4e5b50,rose=0xa9705c,grey=0xb3aa93
  s.lathe(0,0,[[0,5.1],[.75,5],[.75,4.7],[1.75,2.3],[1.75,0]],base,8,PI/8)
  for(let i=0;i<8;i+=2){const a=i*PI/4,f=(r,w,y)=>[r*cos(a)-w*sin(a),y,r*sin(a)+w*cos(a)];s.quad(f(4.33,-1.5,.86),f(4.33,1.5,.86),f(2.55,.9,1.62),f(2.55,-.9,1.62),marble)}
  let y=pedestal(s,[[2,2,.4,base],[1.9,1.9,3,rose,1.7,1.7],[2.1,2.1,.25,grey],[1.75,1.75,.9,grey,1.45,1.45]],1.75)
  for(const t of [0,PI/2,PI,-PI/2]){s.pane(cos(t)*.96,sin(t)*.96,3.1,t,.9,1.5,'',0,black)}
  s.box(0,0,y,1.55,1.55,.85,rose);for(const a of [-1,1]){star(s,a*.79,y+.42,0,.3,0xa03a34);star(s,0,y+.42,a*.79,.3,0xa03a34,true)}
  pedestal(s,[[1.35,1.35,5.2,grey,.85,.85],[.85,.85,.6,grey,.01,.01]],y+.85)
  // Rocks and five fighters round the corner that looks at the paths.
  s.lathe(.6,0,[[1.6,2.3],[2.2,1.7],[2.5,.6]],bronze,7)
  for(const [u,v,h,low] of [[1.35,-1.35,2.1,0],[1.7,-.75,2,0],[1.9,.1,1.2,1],[1.75,.95,1.3,1],[1.2,1.5,2,0]]){
   const y=2.15-(low?.15:0),r=h*(low?.2:.14);loft(s,[[y,r,r],[y+h*.45,r*.8,r*.8],[y+h*.75,r,r*1.35],[y+h*.84,r*.4,r*.5]].map(a=>[...a,u,v]),bronze,6);s.lathe(u,v,[[y+h*.82,.1],[y+h*.9,.15],[y+h,.02]],bronze,6)
   limb(s,[u+.1,y+h*.62,v-.45],[u+.3,y+h*.62+.35,v+.6],.05,.03,bronze)
  }
 },
 kirov(s){
  garden(s,16,.06);const stone=0x4b3e40,y=pedestal(s,[[8,8,.3,marble],[6.8,6.8,.3,granite],[4,4,.45,stone],[2.9,2.9,4.6,stone,2.7,2.7],[2.3,2.3,.45,stone]],.06)
  figure(s,y,5.3,bronze,{coat:.3,flare:1.35,cap:true,step:.06,arms:[[[.05,.8,.29],[.13,.85,.47]],[[-.05,.62,-.2],[.04,.5,-.15]]]})
  for(const b of [-1,1])limb(s,[-.35,y+1.8,b*.85],[-.05,y+4,b*.55],.3,.1,bronze)
 },
 stalin(s){
  garden(s,14,.3);const y=pedestal(s,[[5.4,5.4,.3,granite],[4.4,4.4,.3,granite],[3.4,3.4,.3,granite],[2.1,2.1,.5,dark],[1.8,1.8,2,dark,1.45,1.45],[1.6,1.6,.3,dark]],.1)
  s.box(-.45,0,y,.4,.9,1.2,plaster);figure(s,y,3.5,plaster,{coat:.25,arms:[[[.02,.62,.2],[.13,.7,.02]],[[0,.6,-.19],[.08,.48,-.17]]]})
 },
 gorky(s){
  garden(s,9);const y=pedestal(s,[[2.2,2.2,.25,granite],[1.6,1.6,1.5,0x6f706e,1.5,1.5],[1.65,1.65,.12,granite]],.1)
  figure(s,y,3,pale,{coat:.2,flare:1.1,arms:[[[-.06,.64,.21],[.07,.6,.13]],[[-.01,.61,-.19],[.03,.44,-.18]]]});s.lathe(.12,-.56,[[y+1.12,.2],[y+1.16,.2],[y+1.32,.11],[y+1.34,0]],pale,7)
 },
 soldiers(s){
  const y=pedestal(s,[[4.4,4.4,.35,pale],[3.2,3.2,.65,pale,2.9,2.9],[2.1,2.1,.7,pale,1.6,1.6],[1.7,1.7,.15,pale],[1.15,1.15,2.3,pale,.72,.72],[.72,.72,.35,pale,.01,.01]])
  star(s,.52,y-1.6,0,.28,0xb23a34)
 },
 pushkin(s){s.box(0,0,0,4,4,.15,paving);s.lathe(0,0,[[.15,.95],[.4,.95],[.4,.72],[2.6,.68],[2.6,0]],0x7a6a66,12);bust(s,2.6,1.6,bronze)},
 'shipyard-lenin'(s){
  garden(s,10);const y=pedestal(s,[[3.4,3.4,.4,pale],[2.6,2.6,.5,pale],[2.1,2.1,3,pale,1.75,1.75],[1.9,1.9,.2,pale]],.1)
  figure(s,y,3,bronze,{coat:.36,step:.05,arms:[[[-.04,.65,.2],[.1,.71,.08]],[[-.05,.63,-.2],[.12,.55,-.17]]]})
 },
 ulyanov(s){
  const stone=0xb4b1aa
  s.box(0,0,0,8,8,.55,0x9a958c,paving);let y=pedestal(s,[[1.7,1.9,3.4,stone],[1.3,1.6,.4,stone]],.55)
  loft(s,[[y,.55,.8],[y+.7,.58,.8],[y+1.4,.55,.88],[y+1.65,.35,.6],[y+1.75,.2,.22]],stone,9);head(s,[.05,y+1.78,0],5.2,stone)
  s.lathe(.3,0,[[y+1.75,.05],[y+1.95,.17],[y+2.1,.14]],stone,6)
  for(const b of [-1,1]){limb(s,[0,y+1.4,b*.8],[.35,y+.55,b*.8],.22,.19,stone);limb(s,[.35,y+.55,b*.8],[.75,y+.35,b*.1],.18,.13,stone)}
 },
 'lost-ships'(s){
  for(const [i,r] of [5.8,5.2,4.6,4].entries())s.lathe(0,0,[[i*.2,r],[i*.2+.2,r],[i*.2+.2,0]],i%2?0xb9b4aa:0xc6c1b6,16)
  for(const b of [-1,1]){
   // An anchor leaning on the other: shank, stock, ring, arms with flukes.
   const c=.25*b,f=(y,v)=>[b*.35,.8+y*.96-(v*b)*c*.9,b*(1.9-y*.33)+v]
   limb(s,f(.3,0),f(5.4,0),.24,.16,black);limb(s,f(4.8,-1.1),f(4.8,1.1),.12,.12,black)
   for(let i=0;i<8;i++){const a=i*PI/4,g=a=>f(5.75+.36*sin(a),.36*cos(a));limb(s,g(a),g(a+PI/4),.07,.07,black)}
   for(const e of [-1,1]){limb(s,f(.3,0),f(.75,e*1.1),.24,.2,black);limb(s,f(.75,e*1.1),f(1.7,e*1.6),.2,.08,black)}
  }
  // A shield on both sides, with a star, two branches and four lines of text.
  for(const e of [-1,1]){
   const f=(v,y,o=0)=>[e*(.8+o),y,v],k=0xe6e0d0
   s.quad(f(-1.25,3.2),f(1.25,3.2),f(1.25,5.2),f(-1.25,5.2),k);s.quad(f(-1.25,3.2),f(-.95,2.85),f(.95,2.85),f(1.25,3.2),k);s.tri(f(-.45,2.85),f(.45,2.85),f(0,2.5),k)
   s.tri(f(-.2,4.88,.03),f(.2,4.88,.03),f(0,4.55,.03),gold);s.tri(f(-.2,4.65,.03),f(.2,4.65,.03),f(0,5,.03),gold)
   for(const [y,w] of [[4.25,.5],[3.95,.6],[3.65,.6],[3.35,.35]])s.quad(f(-w,y,.03),f(w,y,.03),f(w,y+.13,.03),f(-w,y+.13,.03),gold)
   for(const b of [-1,1])for(let i=0;i<6;i++){const t=-.9+i*.32,v=b*(1.05-.12*Math.abs(i-3)+.1*(i>3)),y=3.95+Math.sin(t)*.95;s.tri(f(v,y,.03),f(v-b*.22,y+.12,.03),f(v,y+.24,.03),gold)}
  }
 },
 // Fuselage 30.6 m, span 25.5 m, as the type is. It rests on brick piers.
 tu124(s){
  const R=1.42,H=3.6,silver=0xa9adb0,white=0xe9eae8,stripe=0x31517c,k=[0,1,2,3,4,5,6,7,8,9]
  const rings=[[15.3,.12,-.35],[14.8,.62,-.28],[13.6,1.05,-.12],[12,1.36,0],[10,R,0],[-5,R,0],[-9,1.15,.25],[-13,.6,.7],[-15.2,.2,1]]
  const at=([u,r,c],i)=>[u,H+c+r*sin(i*PI/5),r*cos(i*PI/5)]
  for(let j=1;j<rings.length;j++)for(const i of k)s.quad(at(rings[j-1],i),at(rings[j-1],i+1),at(rings[j],i+1),at(rings[j],i),j===1||j===2&&i>4?0x57656d:i<5&&i>0&&i<4?white:i===0||i===4?stripe:silver)
  s.quad([13.4,H+.75,-.5],[13.4,H+.75,.5],[12.4,H+1.3,.55],[12.4,H+1.3,-.55],0x39444c)
  for(const b of [-1,1]){
   const wing=(a,c,d,e,t)=>{s.quad(a,c,d,e,silver);s.quad(...[a,c,d,e].map(([u,y,v])=>[u,y-t,v]),silver);s.quad(a,[a[0],a[1]-t,a[2]],[e[0],e[1]-t,e[2]],e,silver)}
   wing([4.6,H-.7,b*1.1],[-2.2,H-.7,b*1.1],[-5,H-.35,b*12.75],[-3.4,H-.35,b*12.75],.22);wing([-11.6,H+.8,b*.5],[-14.4,H+.8,b*.4],[-15.8,H+1,b*4.6],[-14.6,H+1,b*4.6],.1)
   s.quad([3.6,H-1.3,b*2.1],[-3.5,H-1.1,b*2.1],[-3.5,H-.3,b*2.1],[3.6,H-.3,b*2.1],silver);s.box(-3.2,b*3.6,0,2,1.2,1.5,0x9a5c48);limb(s,[-3.2,1.5,b*3.6],[-3.2,H-.6,b*3.6],.14,.12,dark)
   for(let i=0;i<9;i++)s.quad([9-i*1.5,H+.35,b*1.39],[8.55-i*1.5,H+.35,b*1.39],[8.55-i*1.5,H+.75,b*1.23],[9-i*1.5,H+.75,b*1.23],0x39444c)
   s.quad([-10.6,H+1.2,b*.13],[-14.6,H+1.2,b*.13],[-16,H+5.1,b*.05],[-14.4,H+5.1,b*.05],white)
   s.box(-15.1,b*.09,H+3.4,.9,.05,.7,0xb23a34)
  }
  s.box(10.2,0,0,2,1.7,1.4,0x9a5c48);limb(s,[10.2,1.4,0],[10.2,H-1.2,0],.14,.12,dark)
  // The stairs for the audience run back along the side from the front door.
  for(const [v,V] of [[1.5,2.6]]){s.quad([10.6,H-1,v],[10.6,H-1,V],[4.2,.5,V+1],[4.2,.5,v+1],pale);for(const [p,q] of [[v,v+1],[V,V+1]])s.quad([10.6,H-1.3,p],[10.6,H,p],[4.2,1.4,q],[4.2,.2,q],white)}
  s.box(6.6,2.9,0,5.4,1.7,.7,white)
 }
}
export const monuments=rows
export const standing=year=>rows.filter(m=>!m.card&&year>=m.from&&(!m.to||year<m.to))
export function build(m){
 const s=new Solid(m.x,m.z,m.face*PI/180);shapes[m.id](s);return s
}
// Assumed houses of the old plans leave the ground of a monument free: its square where
// that is known, otherwise the pedestal itself. As outlines for yieldTo of satellite.js.
export const groundOf=year=>standing(year).map(m=>({key:0,a:m.square||[-1,-1,1,-1,1,1,-1,1].map((n,i)=>(i%2?m.z:m.x)+n*m.r)}))
// No tree grows and nobody walks through a monument.
export function inTheWay(year){
 const list=standing(year)
 return (x,z,r=0)=>list.some(m=>hypot(x-m.x,z-m.z)<m.r+r)
}
// Neighbours share one mesh, so that the whole centre takes a single draw call.
export function monumentsAt(year){
 const parts=new Map(),add=(m,make)=>{const k=Math.round(m.x/1400)+' '+Math.round(m.z/1400);if(!parts.has(k))parts.set(k,[]);parts.get(k).push([m,make])}
 for(const m of standing(year))add(m,()=>build(m))
 for(const m of shipyard(year))add(m,m.make)
 return [...parts.values()].map(list=>{
  const x=list.reduce((a,[m])=>a+m.x,0)/list.length,z=list.reduce((a,[m])=>a+m.z,0)/list.length
  return {id:'monuments-'+list.map(([m])=>m.id),x,z,reach:Math.max(...list.map(([m])=>hypot(m.x-x,m.z-z)+30)),make(){
   const all=new Solid(0,0)
   for(const [,make] of list){const s=make();for(const n of s.p)all.p.push(n);for(const n of s.c)all.c.push(n)}
   return all.mesh()
  }}
 })
}
