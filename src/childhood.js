// Places of the 1950s-1980s that people remember from childhood: the carved gate of the
// Karl Marx park, the cinemas «Луч» and «Лотос», the floating restaurant «Рыбак» with the
// pier «Стадион» and a yard of the new blocks on Tatishcheva in 1962. Forms after the
// photographs named below, sizes by eye from the people in them, about ±20 %. All the
// photographs are black and white, so every colour here is a guess.
import {stationsAt} from './landmarks20'
import {Solid} from './temples'
import {sign} from './landmarks20'
import {person} from './figures'
import {savushkina,savushkinaGrounds,poplars} from './savushkina'
export {boulevard,town} from './savushkina'
import {embankmentGrounds,cyclists,post} from './embankment'
export {bankLine,berth,post} from './embankment'
import {schools,schoolGrounds} from './schools'
export {pioneers} from './schools'
import {turnGrounds} from './crossing'
import {cafe,cafeGrounds,guests} from './lakecafe'
export {cafe,cafeAt,guests} from './lakecafe'
import {volga,volgaAt,volgaGrounds,volgaTrees,audience} from './volgacinema'
export {volga,volgaAt,volgaTrees,audience} from './volgacinema'
const {PI,sin,cos,atan2,hypot,round,min}=Math,pastvu='https://pastvu.com/p/'
const glass=0x2d3b45,white=0xf0ece0,cream=0xe6dcc6,iron=0x3c4347,tin=0x858b89,stone=0xb9b0a0,dark=0x34302c,red=0xa8362f
const wood=0xc9964f,pale=0xead5a4,deep=0x8f6233,blue=0x74a99f,roofing=0x6b5348,plank=0x8a7863
const north=-PI/2

// Carved boards that hang from an edge between two points [u,y,v].
function lace(s,a,b,h=.4,k=pale){
 const n=round(hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/.7)||1,f=t=>a.map((p,i)=>p+(b[i]-p)*t/n)
 for(let i=0;i<n;i++){const m=f(i+.5);s.tri(f(i),f(i+1),[m[0],m[1]-h,m[2]],k)}
}
export const beam=(s,a,b,w,k)=>{s.quad([a[0],a[1],a[2]-w/2],[b[0],b[1],b[2]-w/2],[b[0],b[1],b[2]+w/2],[a[0],a[1],a[2]+w/2],k);s.quad([a[0],a[1]-w/2,a[2]],[b[0],b[1]-w/2,b[2]],[b[0],b[1]+w/2,b[2]],[a[0],a[1]+w/2,a[2]],k)}

// ---- The gate. u looks out to the street, v runs to the left of the visitor.
function gate(b){
 const s=new Solid(b.x,b.z,b.a),W=3.9,H=6.3,D=8,cy=2.45,r=2.4
 // A wall with a horseshoe opening: rays from the centre of the arch to the frame.
 const corner=[atan2(H-cy,W),PI-atan2(H-cy,W)],low=-.72
 const turns=[...Array.from({length:19},(_,i)=>low+i*(PI-2*low)/18),...corner].sort((a,c)=>a-c)
 const out=t=>{const c=cos(t),d=sin(t),k=min(c?W/Math.abs(c):1e9,d>0?(H-cy)/d:d<0?-cy/d:1e9);return [k*c,cy+k*d]},arc=(t,q)=>[q*cos(t),Math.max(.05,cy+q*sin(t))]
 for(const [u,k] of [[0,wood],[-D,deep]])for(let i=1;i<turns.length;i++){
  const [a,c]=[turns[i-1],turns[i]],[A,B,C,E]=[arc(a,r),arc(c,r),out(c),out(a)].map(([v,y])=>[u,y,v]);s.quad(A,B,C,E,k)
  if(!u){const [p,q,m,n]=[arc(a,r-.02),arc(c,r-.02),arc(c,r+.55),arc(a,r+.55)];s.quad(...[p,q,m,n].map(([v,y])=>[.07,y,v]),pale);s.quad([.07,p[1],p[0]],[.07,q[1],q[0]],[-.8,q[1],q[0]],[-.8,p[1],p[0]],deep)}
 }
 for(const e of [-1,1]){
  s.box(-D/2,e*W,0,D,.25,H,wood);s.pane(-2,e*(W+.14),0,e*PI/2,1.5,3.4,'r',.25,dark,pale)
  // Carved piers in five fields, with a plinth.
  s.box(.12,e*3.35,0,.3,1.15,H-.2,deep);s.box(.25,e*3.1,0,.7,1.7,.75,pale)
  for(let i=0;i<5;i++){const y=1+i*1.02;s.box(.3,e*3.35,y,.06,.9,.86,pale);beam(s,[.35,y+.08,e*3.35-.36],[.35,y+.78,e*3.35+.36],.12,i%2?blue:deep);beam(s,[.35,y+.78,e*3.35-.36],[.35,y+.08,e*3.35+.36],.12,i%2?blue:deep)}
  // Posts in the passage, low wings to either side, globes of the lamps.
  for(const u of [-2.6,-5.4])s.lathe(u,e*1.7,[[0,.28],[1.2,.2],[2.6,.3,blue],[4,.18],[5,.34]],pale,6)
  s.box(-3.4,e*5.7,0,5,3.4,3.7,wood);s.quad([-6.2,4,e*3.9],[-.5,4,e*3.9],[-.5,3.6,e*7.9],[-6.2,3.6,e*7.9],roofing)
  s.box(-.86,e*7,0,.14,.7,3.6,pale);s.box(-.86,e*5.4,1,.1,1.7,2,white)
  for(const [y,l,k] of [[2.55,1.3,red],[1.9,1,glass],[1.4,1.2,glass]])s.box(-.8,e*5.4,y,.06,l,.22,k)
  s.lathe(1,e*2.55,[[6,0],[6.2,.25],[6.45,.25],[6.65,0]],white,6)
  // The fence with bills.
  for(let i=0;i<4;i++){s.box(-1.2,e*(9.1+i*2.6),0,.12,2.5,2.7,cream);s.box(-1.2,e*(7.9+i*2.6),0,.25,.25,3,wood)}
  s.box(-1.1,e*10,.8,.06,1.5,1.7,white);s.box(-1.06,e*10,1.9,.04,1.2,.4,red);s.box(-1.06,e*10,1.2,.04,1,.4,glass)
 }
 s.quad([-D,H,-W],[0,H,-W],[0,H,W],[-D,H,W],deep)
 // The name over the arch: one straight line, one bent round it.
 sign(s,'ПАРК',.12,.62,0,-1,5.84,.42,white)
 const text='КУЛЬТУРЫ И ОТДЫХА';for(const [i,l] of [...text].entries()){const t=PI/2-.82+i*1.64/(text.length-1);sign(s,l,.12,3.02*cos(t)+.1,0,-1,cy+3.02*sin(t)-.02,.34,white)}
 // The wide skirt of the roof and the steep gable standing on it.
 const y0=6,y1=8.2,g=2.7,Y=15.2
 for(const e of [-1,1]){
  s.quad([1,y0,e*6.1],[-D-.6,y0,e*6.1],[-D-.6,y1,e*g],[1,y1,e*g],roofing);lace(s,[1,y0,e*6.1],[1,y1,e*g],.5);lace(s,[1,y0,e*6.1],[-D-.6,y0,e*6.1],.35)
  s.quad([1,y1,e*g],[-6.4,y1,e*g],[-6.4,Y,0],[1,Y,0],roofing);beam(s,[1.04,y1,e*(g-.1)],[1.04,Y+.3,0],.34,pale);lace(s,[1.05,y1+.2,e*(g-.35)],[1.05,Y-.6,0],.45)
  s.box(1,e*2.35,H,.12,.5,y1-H,pale);beam(s,[1.02,y1,e*2.1],[1.02,10.4,0],.2,pale)
 }
 s.tri([.5,y1,-g],[.5,y1,g],[.5,Y,0],deep);s.box(1,0,y1-.12,.2,2*g,.24,pale)
 for(let i=0;i<19;i++){const t=.34+i*(PI-.68)/18,l=min(3.1,2.35/Math.abs(cos(t)||1e-9)*.62);beam(s,[.9,10.4,0],[.9,10.4+l*sin(t),l*cos(t)*.6],.07,pale)}
 beam(s,[1.02,10.4,0],[1.02,14.4,0],.2,pale);s.lathe(.95,0,[[10.05,.05],[10.2,.35],[10.6,.35],[10.75,.05]],pale,8)
 // Marx in a round frame under it.
 s.quad([.1,H,-W],[.1,H,W],[.1,y1,2.4],[.1,y1,-2.4],deep);s.pane(.8,0,6.32,0,1.75,1.75,'o',.28,glass,pale);s.pane(.86,0,6.55,0,.95,1.2,'o',0,0xc9c1b2);s.pane(.9,0,6.72,0,.5,.72,'o',0,0x8a7a6c);s.box(.5,0,6.2,.6,2.1,2,wood)
 // The square tower behind, its bulb, tent and lantern.
 const c=-5
 s.box(c,0,H,5.4,5.4,4.9,wood);for(const [u,v] of [[1,1],[1,-1],[-1,1],[-1,-1]])s.lathe(c+u*2.72,v*2.72,[[8,.22],[9.5,.32],[11.1,.2]],pale,5)
 s.lathe(c,0,[[11,5.5],[11.9,3.3],[11.95,2.9],[12.5,3.25],[13.1,2.9],[13.6,1.9],[15.9,1.05],[16,1.3],[16.15,1.3],[16.15,0]],roofing,4,PI/4)
 for(const e of [-1,1]){const q=3.89;lace(s,[c-q,11,e*q],[c+q,11,e*q],.4);lace(s,[c+e*q,11,-q],[c+e*q,11,q],.4)}
 for(const [u,v] of [[1,1],[1,-1],[-1,1],[-1,-1]])s.box(c+u*.6,v*.6,16.1,.18,.18,1.5,pale)
 s.lathe(c,0,[[17.4,1.5],[18.6,.5],[18.8,.75],[19.2,.35],[20,.12],[20.2,.26],[20.4,.05],[23.6,.03]],roofing,6)
 return s
}

// ---- «Луч». u runs up the street, the front looks at -v. One storey with a raised middle.
function luch(b){
 const s=new Solid(b.x,b.z,b.a),wall=0xe8dfcb,base=0x9a9288,H=4.8,m=3,L=24,step=5.4
 s.box(0,5.5,0,2*L,11,H,wall);s.roof(0,5.5,2*L+.6,11.8,H,2.3,tin,4,4)
 s.box(0,-.08,0,2*L+.1,.2,.75,base);s.box(0,-.15,H-.25,2*L+.3,.5,.3,white);s.box(0,-.1,H-.75,2*L+.1,.25,.14,white)
 for(let i=0;i<110;i++)s.box(-L+.4+i*(2*L-.8)/109,-.2,H-.4,.16,.2,.16,white)
 const pier=u=>{s.box(u,-.13,0,.75,.32,H-.2,wall);s.box(u,-.18,.75,.9,.4,.15,white);s.box(u,-.2,H-1,.95,.45,.2,white)}
 const window=(u,top)=>{s.pane(u,-.02,1.15,north,1.15,2.1,'',.14,glass,white);s.box(u,-.03,1.2,.07,.06,2,white);s.box(u,-.03,2.5,1.1,.06,.07,white);s.box(u,-.12,3.45,1.6,.3,.14,white)
  if(top)for(const e of [-1,1])beam(s,[u+e*.8,3.6,-.2],[u,4.05,-.2],.13,white)}
 const door=u=>{s.pane(u,-.02,.1,north,1.2,2.9,'',.12,0x4a3a2e,white);s.box(u,-.14,3.2,1.7,.35,.16,white)}
 // The middle: door between two windows, a stepped top with two ovals.
 for(const e of [-1,1]){pier(m+e*step);window(m+e*3.1);s.pane(m+e*3.9,-.14,5.35,north,.75,1.15,'o',.12,glass,white)}
 s.pane(m,-.02,.1,north,1.5,2.9,'',.12,dark,white);for(const e of [-1,1])s.box(m+e*1.2,-.6,.1,.08,1,2.7,0x4a3a2e)
 s.box(m,.1,H,2*step+.9,.5,1.75,wall);s.box(m,.1,H+1.75,2*step+1.3,.75,.2,white);s.box(m,.1,H+1.95,5.6,.5,.55,wall);s.box(m,.1,H+2.5,6,.7,.16,white)
 // The shell of rays over the door, a word to each side.
 for(let i=0;i<13;i++){const t=.25+i*(PI-.5)/12,f=(q,o)=>[m+q*cos(t+o),4+q*sin(t+o)*1.05];const [A,B,C,E]=[f(.35,-.1),f(2.25,-.09),f(2.25,.09),f(.35,.1)];s.quad([A[0],A[1],-.3],[B[0],B[1],-.62],[C[0],C[1],-.62],[E[0],E[1],-.3],i%2?0xd9a441:red)}
 s.pane(m,-.4,3.65,north,.8,.8,'o',0,0xd9a441)
 sign(s,'КИНО',m+4.95,-.25,-1,0,H+.05,.62,red);sign(s,'ТЕАТР',m-2.45,-.25,-1,0,H+.05,.62,red)
 // Towards the Volga end two windows, a door and the wall with bills; the far end is plain.
 window(m-7.4);window(m-9.8);door(m-12.1);pier(m-13.6);pier(-L+.5)
 for(const u of [m-16.6,m-22.3])for(const e of [-1,1])beam(s,[u+e*1,3.7,-.12],[u,4.3,-.12],.16,white)
 for(let i=0;i<3;i++){const u=m-16.2-i*2.6;s.box(u,-.12,1.05,2.4,.12,2.2,0x5b6b62);s.box(u,-.2,1.2,2.1,.06,1.9,white);s.box(u,-.24,2.4,1.5,.05,.4,[red,glass,0x31517c][i]);s.box(u,-.24,1.6,1.7,.05,.35,glass)}
 for(const u of [m+7.4,m+9.8,m+12.2])window(u);pier(m+13.9);for(const u of [m+16,m+18.6])window(u,true);pier(L-.4)
 for(let i=0;i<6;i++)s.pane(-18+i*7,11.02,1.4,PI/2,1.2,1.8,'',.1,glass,white)
 for(const u of [-L-.02,L+.02])for(const v of [3.5,7.5])s.pane(u,v,1.2,u<0?PI:0,1.1,1.9,'',.1,glass,white)
 s.lathe(m+8,4,[[6.4,.35],[8,.35],[8,.55],[8.3,.55],[8.3,0]],iron,7)
 return s
}

// ---- «Лотос» in the park over the Kutum: a drum of concrete folds on posts.
function lotos(b){
 const s=new Solid(b.x,b.z,b.a),R=11.2,n=64,at=(r,t,y)=>[r*cos(t),y,r*sin(t)]
 s.lathe(0,0,[[0,9.7],[2.7,9.7]],0x5d5a57,32);s.lathe(0,0,[[2.65,9.6],[2.65,R+.3],[3.1,R+.3],[3.1,R]],white,40)
 for(let i=0;i<14;i++){const t=i*2*PI/14,[u,,v]=at(R-.1,t,0);s.lathe(u,v,[[0,.45],[2.7,.45]],white,4,t+PI/4)}
 for(let i=0;i<n;i++){
  const a=i*2*PI/n,c=(i+.72)*2*PI/n,e=(i+1)*2*PI/n
  s.quad(at(R,a,3.1),at(R+.5,c,3.1),at(R+.75,c,7),at(R,a,7),white);s.quad(at(R+.5,c,3.1),at(R,e,3.1),at(R,e,7),at(R+.75,c,7),0xd3cdbf)
 }
 s.lathe(0,0,[[6.7,R+.6],[6.7,R+1],[7.8,R+1],[7.8,R+.7],[7.6,R+.6],[7.75,0]],0x4b4a48,40)
 for(let i=0;i<30;i++){const t=i*2*PI/30,[u,,v]=at(R+.4,t,0);s.box(u,v,7.7,.07,.07,1.3,iron);for(const y of [8.4,9])s.quad(at(R+.4,t,y),at(R+.4,t+2*PI/30,y),at(R+.4,t+2*PI/30,y+.06),at(R+.4,t,y+.06),iron)}
 // Small windows of the ground floor, the way in and its bills.
 for(const t of [.35,.8,1.25,2.2,2.7,3.15,3.6,4.05,5.4,5.85])s.pane(9.72*cos(t),9.72*sin(t),1.1,t,1,.8,'',.1,glass,white)
 for(const o of [-.17,0,.17])s.pane(9.73*cos(1.72+o),9.73*sin(1.72+o),.05,1.72+o,1.4,2.4,'',.1,glass,white)
 for(const o of [-.42,.42]){const t=1.72+o;s.pane(9.75*cos(t),9.75*sin(t),.6,t,1.7,1.8,'',0,white);s.pane(9.78*cos(t),9.78*sin(t),1.6,t,1.3,.5,'',0,red);s.pane(9.78*cos(t),9.78*sin(t),.9,t,1.4,.4,'',0,glass)}
 s.lathe(0,0,[[0,R+4],[.06,R+4],[.06,9]],0xc4bdb0,40)
 return s
}

// ---- Two floating houses at the bank below Pobedy boulevard. u along the bank, v to it.
function gallery(s,u,U,v,y,h,step){
 // Posts with small braces that make a row of arches, a rail below.
 const n=round((U-u)/step),w=(U-u)/n
 for(let i=0;i<=n;i++)s.box(u+i*w,v,y,.13,.13,h,white)
 s.box((u+U)/2,v,y+.85,U-u,.08,.1,white);s.box((u+U)/2,v,y+h-.16,U-u,.1,.16,white)
 for(let i=0;i<n;i++)for(const e of [0,1]){const a=u+(i+e)*w,b=a+(e?-1:1)*w*.36;s.tri([a,y+h-.65,v],[b,y+h-.12,v],[a,y+h-.12,v],white)}
}
export const rybak={x:829,z:-2299,a:-1.153,from:1977,to:1980,look:pastvu+'356952'}
export const stadion={x:853,z:-2361,a:-1.153}
function floats(){
 const s=new Solid(rybak.x,rybak.z,rybak.a),hull=0x5a4334,wall=0x7d4a3a,L=22,W=5.4
 s.box(0,0,-.4,2*L,2*W+1.4,1.9,hull,plank);s.box(0,W+.75,.95,2*L,.12,.16,white)
 for(const e of [-1,1]){s.tri([e*L,1.5,-W-.7],[e*L,1.5,W+.7],[e*(L+4),1.9,0],plank);for(const q of [-1,1])s.quad([e*L,-.4,q*(W+.7)],[e*L,1.5,q*(W+.7)],[e*(L+4),1.9,0],[e*(L+3),-.4,0],hull)}
 for(const y of [1.5,4.5]){
  s.box(0,0,y,2*L-4,7.4,3,wall);if(y>2)s.box(0,0,y-.15,2*L-1,2*W+.4,.2,plank)
  for(const e of [-1,1])for(let i=0;i<17;i++)if(y>2||e<0||Math.abs(i-8)>1)s.pane(-18.4+i*2.3,e*3.72,y+.8,e*PI/2,1.1,1.5,'',.12,glass,white)
  for(const e of [-1,1])gallery(s,-L+.6,L-.6,e*W,y,2.9,2.1)
 }
 s.box(0,3.75,1.5,3.4,.1,2.4,dark);s.box(0,W+.15,3.95,4.6,.12,.7,white)
 for(const e of [-1,1])for(const y of [1.5,4.5]){s.box(e*(L-.6),0,y+.85,.08,2*W,.1,white);for(let i=0;i<6;i++)s.box(e*(L-.6),-W+i*2*W/5,y,.13,.13,2.9,white)}
 s.roof(0,0,2*L,2*W+1.6,7.4,2,0xc9cfcd,2.5,2.5)
 // The gabled middle looks both ways, the name stands on a frame over it.
 for(const e of [-1,1]){
  const v=e*(W+.35),q=[[-7,7.2],[-7,8.3],[-3.4,9.3],[0,9.9],[3.4,9.3],[7,8.3],[7,7.2]]
  for(let i=1;i<q.length-2;i++)s.quad([q[i][0],7.2,v],[q[i+1][0],7.2,v],[q[i+1][0],q[i+1][1],v],[q[i][0],q[i][1],v],white)
  for(let i=1;i<q.length-2;i++)s.quad([q[i][0],q[i][1],v],[q[i+1][0],q[i+1][1],v],[q[i+1][0],q[i+1][1],0],[q[i][0],q[i][1],0],0xc9cfcd)
  for(const u of [-11,11]){s.box(u,e*3.4,8.1,1.7,1.6,.9,white);s.pane(u,e*4.22,8.25,e*PI/2,1.1,.55,'',0,glass)}
 }
 s.box(0,0,9.3,6.4,3.6,.8,white);for(let i=0;i<6;i++)s.box(-3+i*1.2,1.5,10.1,.08,.08,1.5,iron);s.box(0,1.5,10.4,6.2,.06,.08,iron);s.box(0,1.5,11.5,6.2,.06,.08,iron)
 sign(s,'РЫБАК',-2.55,1.6,1,0,10.5,1,red);s.box(2,-1,10.1,.09,.09,5,iron)
 // Gangway on piles to the sand.
 s.quad([-1.3,1.6,W+.6],[1.3,1.6,W+.6],[1.3,1.3,W+15],[-1.3,1.3,W+15],plank)
 for(const e of [-1,1]){s.quad([e*1.3,2.6,W+.6],[e*1.3,2.7,W+.6],[e*1.3,2.4,W+15],[e*1.3,2.3,W+15],white);for(let i=0;i<7;i++)s.box(e*1.3,W+1+i*2.3,-.3,.14,.14,2.9,plank)}
 return s
}
// The pier: one storey, open in the middle where people wait for the boat.
function pier(){
 const s=new Solid(stadion.x,stadion.z,stadion.a),u=0,v=0
 s.box(0,0,-.4,19,6.6,1.5,0x5a4334,plank)
 for(const [o,l] of [[-5.2,5],[5.2,5]]){s.box(u+o,v,1.1,l,4.4,2.5,0x9a7a52);for(let i=0;i<4;i++)for(const e of [-1,1])s.pane(u+o-1.8+i*1.2,v+e*2.22,1.8,e*PI/2,.75,1.25,'',.1,glass,white)}
 s.roof(u,v,17,6.4,3.6,.8,0xd4d6d1,1,1);s.box(u,v,3.45,17,6.4,.18,white);s.lathe(u+1.4,v,[[4.2,.35],[5,.35],[5,.6],[5.2,0]],white,6)
 for(const e of [-1,1])for(const o of [-9.3,-3.1,3.1,9.3])s.box(u+o,v+e*3.1,1.1,.12,.12,o*o>50?1:2.4,white);for(const e of [-1,1])s.box(u,v+e*3.2,2,18.8,.06,.08,white)
 s.quad([u-.9,1.2,v+3.3],[u+.9,1.2,v+3.3],[u+.9,1.1,v+15],[u-.9,1.1,v+15],plank);for(const e of [-1,1]){s.box(u+e*.9,v+9.2,2,.06,11.6,.08,white);for(let i=0;i<5;i++)s.box(u+e*.9,v+4+i*2.6,-.3,.12,.12,2.4,plank)}
 // Rowing boats drawn up on the sand.
 for(const [o,p,t] of [[-24,14,.2],[-13,12,-.3],[14,15,.5],[25,13,0]]){const c=cos(t),d=sin(t),f=(a,y,b)=>[o+a*c-b*d,y,p+a*d+b*c];for(const e of [-1,1]){s.quad(f(-2,.05,0),f(1.4,.05,0),f(1.5,.65,e*.75),f(-2,.65,e*.6),0x7f9aa3);s.tri(f(1.4,.05,0),f(2.6,.75,0),f(1.5,.65,e*.75),0x7f9aa3)}s.quad(f(-2,.65,-.6),f(-2,.65,.6),f(-2,.05,.1),f(-2,.05,-.1),white);s.quad(f(0,.55,-.7),f(0,.55,.7),f(.3,.55,.7),f(.3,.55,-.7),plank)}
 return s
}

// ---- The yard, https://pastvu.com/p/1425885 and 1425886: a sandpit under a mushroom, a
// low slide, bare poles, hardly any trees. The point is where the photographer stood.
export const yard={x:1905,z:-1911,from:1962,to:1963}
function sandpit(){
 const s=new Solid(yard.x,yard.z,.4),n=6,at=(r,i,y)=>[r*cos(i*PI/3),y,r*sin(i*PI/3)],board=0xb08a5e
 for(let i=0;i<n;i++){
  s.quad(at(2,i,0),at(2,i+1,0),at(2,i+1,.38),at(2,i,.38),board);s.quad(at(1.6,i,.38),at(1.6,i+1,.38),at(2.1,i+1,.38),at(2.1,i,.38),0xc7a271);s.tri([0,.16,0],at(1.7,i,.16),at(1.7,i+1,.16),0xe0c990)
  s.tri([0,2.95,0],at(1.35,i,2.35),at(1.35,i+1,2.35),i%2?red:white);s.tri([0,2.4,0],at(1.35,i,2.35),at(1.35,i+1,2.35),0x9a8a70)
 }
 s.lathe(0,0,[[0,.12],[2.6,.09]],0x7b5f45,6)
 // The slide lies almost on the ground, a hoop to climb stands by it.
 s.quad([5,.05,3.1],[6.3,.75,3.1],[6.3,.75,3.7],[5,.05,3.7],0xa9adab);s.quad([6.3,.75,3.1],[9,.75,3.1],[9,.75,3.7],[6.3,.75,3.7],board)
 for(const u of [6.3,8.9])for(const v of [3.1,3.7])s.box(u,v,0,.1,.1,.75,plank)
 for(const v of [1.2,1.8])s.box(6.2,v,0,.06,.06,1,iron);s.box(6.2,1.5,1,.06,.66,.06,iron)
 const poles=[[-7,-9],[8,-13],[19,-9]];for(const [u,v] of poles)s.lathe(u,v,[[0,.17],[8,.11],[8,0]],0x6b5440,6)
 beam(s,[8.1,6,-13],[11,0,-13],.16,0x6b5440)
 for(let i=1;i<3;i++)for(const y of [7.3,7.7]){const [a,b]=[poles[i-1],poles[i]],m=[(a[0]+b[0])/2,y-.5,(a[1]+b[1])/2];beam(s,[a[0],y,a[1]],m,.03,iron);beam(s,m,[b[0],y,b[1]],.03,iron)}
 return s
}

// ---- Four machines with fizzy water by the wooden theatre, https://pastvu.com/p/1504956.
// The picture shows the stair tower behind them; the exact spot is by eye.
// The numbers stand here as they are: leisure.js, where the theatre is, loads after this file.
export const soda={x:1533.2,z:-799.7,a:-.14,from:1955,to:1964}
function machines(){
 const s=new Solid(soda.x,soda.z,soda.a),k=0xb9c6c2
 for(let i=0;i<4;i++){
  const u=(i-1.5)*1.35
  s.box(u,0,0,.8,.75,1.75,k);s.lathe(u,0,[[1.75,.53],[1.88,.45],[1.92,0]],k,4,PI/4);s.box(u,.39,.05,.78,.04,.7,red)
  s.pane(u,.385,1.4,PI/2,.42,.42,'o',.05,0xdfe8e6,iron);s.pane(u,.385,.88,PI/2,.34,.36,'r',.05,glass,white);s.box(u,.5,.84,.4,.22,.05,iron);s.box(u+.27,.4,1.15,.1,.04,.22,iron)
  s.box(u-.62,-.05,0,.4,.55,.75,k)
 }
 return s
}

const list=[
 {key:-410031,from:1954,to:1977,x:1606,z:-643,a:PI/10,h:15,box:[-8.4,.6,-4,4],name:'gate',make:gate,source:'https://pastvu.com/p/2575855',look:['1161137','2605504','212837','215405'].map(n=>pastvu+n),guess:'the first year is the first dated picture, 1977 comes from one source, see SOVIET.md'},
 {key:-410032,from:1959,to:1987,x:120.6,z:-352.8,a:atan2(-174,118),h:5,box:[-24,24,0,11],name:'luch',later:[3154],make:luch,source:pastvu+'985633',look:[pastvu+'985632'],guess:'years of opening and closing unknown: shown from the first picture to the last memories; the length and the back by eye'},
 {key:-410033,from:1973,to:2008,x:986,z:-1255,a:0,h:8,ring:12.2,name:'lotos',make:lotos,source:'https://astmuseum.ru/ru/project/park/teatralnyy-park/',look:[pastvu+'2649713'],guess:'the last year: taken down for the park of the opera house, the date was not found; where the door was'},
 ...savushkina,...schools
]
export const childhoodAt=year=>list.filter(b=>year>=b.from&&!(year>=b.to)).map(b=>({...b,make:()=>b.make(b)}))
// Houses of today's map on the same ground: they came after the place was gone.
export const laterHouse=(key,year)=>[...childhoodAt(year),...stationsAt(year)].some(b=>b.later?.includes(key))
const spot=(b,u,v)=>[b.x+u*cos(b.a)-v*sin(b.a),b.z+u*sin(b.a)+v*cos(b.a)].map(n=>round(n*10)/10)
export const childhoodLots=year=>childhoodAt(year).map(b=>{
 const [u,U,v,V]=b.box||[]
 return {key:b.key,a:b.ground||(b.ring?Array.from({length:12},(_,i)=>[b.ring*cos(i*PI/6),b.ring*sin(i*PI/6)]):b.plan||[[u,v],[U,v],[U,V],[u,V]]).flatMap(p=>spot(b,...p)),h:b.h,kind:'lost',style:'childhood'}
})
// Trees of the park round «Лотос»: their number and places are a guess, the photograph has
// young acacias right by the wall. [x, z, height]
export const lotosTrees=Array.from({length:34},(_,i)=>{const t=i*2.399,r=17+i*1.05;return [round((986+r*cos(t))*10)/10,round((-1255+r*sin(t))*10)/10,5+i*7%5]})
export const treesAt=year=>[...childhoodAt(year).some(b=>b.name==='lotos')?lotosTrees:[],...year>=1975&&year<2011?poplars:[],...volgaAt(year)?volgaTrees:[]]
// Entries for grounds.js: things without a contour of a house.
export const childhoodGrounds=[
 {id:'rybak',from:rybak.from,to:rybak.to,x:rybak.x,z:rybak.z,make:floats},
 {id:'stadion',from:rybak.from,to:rybak.to,x:stadion.x,z:stadion.z,make:pier},
 {id:'yard62',from:yard.from,to:yard.to,x:yard.x,z:yard.z,make:sandpit},
 {id:'soda',from:soda.from,to:soda.to,x:soda.x,z:soda.z,make:machines},
 ...savushkinaGrounds,...embankmentGrounds,...schoolGrounds,...turnGrounds,...volgaGrounds,...cafeGrounds
]
// Children of the photographs: three girls with a ball and a boy in the yard, a queue at
// the machines. They stand still, [x, z, yaw, scale, id, pose].
const yardKids=[[2.7,.6,2.4,.76,61],[3.4,.9,2.2,.74,64],[3.1,1.5,2,.7,67],[-1,2.6,-.6,.6,70],[8.4,1.8,3,.72,60]]
const sodaKids=[[-1.6,1.3,-1.6,1,31],[-1.1,1.6,-1.8,.5,34],[.6,1.9,-1.2,.72,37],[1.4,1.2,-1.6,.96,40],[2.3,1.5,-2,.94,30]]
export function children(k,year){
 for(const [p,kids,x,z,a] of [[yard,yardKids,yard.x,yard.z,.4],[soda,sodaKids,soda.x,soda.z,soda.a],[post,cyclists,post.x,post.z,post.a],[volga,audience,volga.x,volga.z,volga.a],[cafe,guests,cafe.x,cafe.z,cafe.a]]){
  if(year<p.from||year>=p.to)continue
  k.push(x,0,z,-a)
  for(const [u,v,yaw,size,id,y=0,pose='stand'] of kids){k.push(u,y+.02,v,-yaw,size);person(k,id,year,id*.7,null,pose,true);k.pop()}
  if(p===yard)k.egg(3.1,1,.75,.24,.24,.24,0xc0553f)
  k.pop()
 }
}
