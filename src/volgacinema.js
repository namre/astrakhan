// The summer cinema «Волга» in the park at the 17th pier, https://pastvu.com/p/426052, 1955.
// The size is by the people of the picture: a wall 33 m long, eaves at 6 m, the gable at 9 m.
// The lens is not known; with a usual one the camera stood 36 m before the wall and 21 m to
// the side. A commenter puts it at the end of Bulvarny lane: from there the wall comes out
// here, some 40 m inside the park, with an error of about 20 m. The yard behind the wall
// (booth, benches, screen) and all colours are a guess.
import {Solid} from './temples'
import {sign} from './landmarks20'
const {PI,sin,cos,round}=Math,north=-PI/2
const cream=0xeee5d0,board=0xd9cdb0,green=0x5d7a68,deep=0x48614f,white=0xf6f1e4,tin=0xa9aba4,dark=0x35322d,red=0xa8362f,wood=0x8a7355,asphalt=0x8b8a86,leaf=0x5f7d45
export const volga={x:-742,z:303,a:.585,from:1955,to:1960}
const step=3.5,first=3.1
const line=(s,a,b,w,k)=>s.quad([a[0]-w,a[1],a[2]],[a[0]+w,a[1],a[2]],[b[0]+w,b[1],b[2]],[b[0]-w,b[1],b[2]],k)
// A flat strip on the street side of the wall.
const strip=(s,u,v,y,w,h,k)=>s.quad([u+w/2,y,v],[u-w/2,y,v],[u-w/2,y+h,v],[u+w/2,y+h,v],k)
// An arch of lattice over a panel of the fence, a lamp hangs from it.
function lattice(s,u,v,y,h){
 s.pane(u,v,y,north,1.15,h,'r',.09,deep,white)
 for(let i=-1;i<=1;i++)for(const e of [-1,1])line(s,[u+i*.34-e*.2,y+.08,v-.17],[u+i*.34+e*.2,y+h-(i?.4:.12),v-.17],.035,white)
}
function wing(s,e,name){
 const U=e*(first+4*step),mid=e*(first+2*step),l=4*step+.8
 // Boarded frieze on five posts, teeth under the eaves, a shed of tin over it.
 s.box(mid,.1,4.6,l,.5,1.25,board);s.box(mid,-.05,5.85,l+.5,1,.16,white);s.box(mid,-.05,4.5,l,.62,.14,white)
 for(let i=0;i<22;i++)strip(s,mid-l/2+.2+i*(l-.4)/21,-.24,5.68,.14,.17,white)
 s.roof(mid,1.4,l+.5,4,6,1,tin,1.2,1.2)
 for(let i=0;i<5;i++){
  const u=e*(first+i*step)
  s.box(u,.1,.15,.52,.52,4.4,cream);s.box(u,.1,4.3,1.5,.4,.22,cream);s.box(u,.1,4.1,1,.38,.22,cream)
  s.box(u,2.4,.15,.36,.36,4,cream)
  s.box(u,-.2,4.86,.72,.08,.82,white);sign(s,name[e>0?4-i:i],u+.27,-.27,-1,0,4.98,.56,red)
 }
 // The fence of the yard between the back posts.
 for(let i=0;i<4;i++){
  const u=e*(first+(i+.5)*step),w=step-.36
  s.box(u,2.4,.55,w,.1,2.3,green);for(const y of [.5,2.85])s.box(u,2.36,y,w,.2,.13,white)
  for(const o of [-.68,.68])strip(s,u+o,2.32,.6,.07,2.25,white)
  for(const o of [-1,1])for(let j=0;j<4;j++)line(s,[u+o*(.75+j*.2),.65,2.33],[u+o*1.5,.65+(.75-j*.2)*2.6,2.33],.02,deep)
  lattice(s,u,2.4,2.95,.75);s.lathe(u,2.2,[[2.55,.09],[2.8,.09],[2.8,0]],white,5)
 }
 s.box(U,8,.1,.12,11,2.9,green)
}
function cinema(){
 const s=new Solid(volga.x,volga.z,volga.a)
 // The wet yard before the wall, a kerb along it, some pools.
 s.quad([-24,.04,-34],[24,.04,-34],[24,.04,3],[-24,.04,3],asphalt);s.box(0,-.6,0,36,2.6,.16,0xc9c2b2)
 for(const [u,v,r] of [[-17,-33,1.5],[-13.5,-32,1.9],[-19,-31.5,1.1],[-20,-27,1.2],[-11,-30.5,1.2],[-7,-23,.9]])s.lathe(u,v,[[.06,r],[.07,0]],0xa9bcc4,9)
 wing(s,-1,'ВОЛГА');wing(s,1,'ТЕАТР')
 // The gable in the middle with the gate, the painted bill over it, the finial.
 const v=-.15,w=2.75;s.box(0,.2,4.4,2*w,.6,2.8,cream);s.box(0,.2,3,2*w,.6,1.4,cream)
 for(const [q,n] of [[-.1,1],[.5,-1]])s.tri([-w-.35,7.2,q],[w+.35,7.2,q],[0,8.9,q],cream)
 for(const e of [-1,1]){s.quad([e*(w+.6),7.1,-.4],[0,9,-.4],[0,9,3.2],[e*(w+.6),7.1,3.2],tin);s.quad([e*(w+.6),6.95,-.42],[0,8.85,-.42],[0,9.03,-.42],[e*(w+.6),7.13,-.42],white);s.box(e*(w-.2),0,.1,.5,.7,2.95,cream);s.box(e*(w-.1),1.7,.1,.2,2.9,7,cream)}
 s.lathe(0,-.2,[[9,.08],[9.2,.08],[9.25,.24],[9.5,.24],[9.6,0]],white,7)
 s.box(0,v-.05,3.15,4.7,.12,2.4,0x7e8a86);s.box(0,v-.12,3.02,4.9,.3,.13,white)
 s.box(1.35,v-.14,3.3,1.5,.05,.75,0x4a5552);s.box(1.35,v-.17,4,.7,.05,.85,0xc99a72);s.box(1.35,v-.2,4.7,.85,.05,.3,dark);sign(s,'ГЕРОЯ',.45,v-.3,-1,0,3.75,.74,white)
 s.box(0,.75,.1,5,.1,2.95,dark)
 for(const u of [-1.35,0,1.35]){s.pane(u,.62,.15,north,1.3,2.7,'',.09,green,white);s.pane(u,.56,.4,north,.62,1.45,'r',.07,deep,white);for(let j=0;j<4;j++)for(const e of [-1,1])line(s,[u-.4+j*.27-e*.12,2.15,.5],[u-.4+j*.27+e*.12,2.7,.5],.03,white)}
 // The bill of «Дама с камелиями» leans on the first bay of the right wing.
 const p=-first-step/2;s.box(p,-.55,.18,3.3,.12,2.05,white);sign(s,'ДАМА',p+1.35,-.66,-1,0,1,.88,dark);sign(s,'С КАМЕЛИЯМИ',p+1.4,-.66,-1,0,.52,.34,red)
 return s
}
function yard(){
 const s=new Solid(volga.x,volga.z,volga.a)
 // The flower bed on the left.
 s.lathe(14.5,-14,[[.05,7],[.24,7],[.24,6.6]],0xcfc8b8,22);s.lathe(14.5,-14,[[.2,6.6],[.5,6.1],[.62,0]],leaf,18)
 for(let i=0;i<36;i++){
  const t=i*2.399,r=.8+5.2*Math.sqrt(i/36),u=14.5+r*cos(t),w=-14+r*sin(t),y=.45+(6-r)*.02
  s.lathe(u,w,[[y,.34],[y+.35+i%4*.08,0]],i%2?0x6d8b4e:0x557544,4,i)
  if(i%3===0)for(const [a,b] of [[.3,.1],[-.2,.3],[-.1,-.3]])s.lathe(u+a,w+b,[[y+.2,.13],[y+.42,0]],[0xc95a5a,white,0xd9a441][i/3%3|0],4)
 }
 // The yard: a booth on posts, benches, a screen in a frame.
 s.box(-9,8,1.9,5,3.2,2.3,board);for(const a of [-11.3,-6.7])for(const b of [6.6,9.4])s.box(a,b,0,.2,.2,1.9,wood);s.roof(-9,8,5.8,4.2,4.2,.7,tin,0,0,tin);s.pane(-9,6.38,2.7,north,2.4,.9,'',.08,dark,white);s.pane(-9,9.62,2.9,PI/2,.5,.4,'',.05,dark,white)
 for(let i=0;i<9;i++)for(const e of [-1,1]){s.box(e*6,13+i*2,.4,10,.32,.07,wood);for(const o of [-4.4,4.4])strip(s,e*6+o,13+i*2,0,.14,.4,dark)}
 s.box(0,34,1.6,9.5,.3,6.6,wood);s.box(0,33.8,1.9,8.6,.12,6,white);for(const e of [-1,1])s.box(e*4.6,34.4,0,.25,.25,8.2,wood)
 for(const e of [-1,1])s.box(e*17.1,24.5,.1,.12,22,2.6,green);s.box(0,35.5,.1,34.3,.12,2.6,green)
 return s
}
export const volgaGrounds=[{id:'volga55',from:volga.from,to:volga.to,x:volga.x,z:volga.z,make:cinema},{id:'volgayard',from:volga.from,to:volga.to,x:volga.x,z:volga.z,make:yard}]
const spot=(u,v)=>[volga.x+u*cos(volga.a)-v*sin(volga.a),volga.z+u*sin(volga.a)+v*cos(volga.a)].map(n=>round(n*10)/10)
// Tall trees round the yard as on the picture; their number and places are a guess.
export const volgaTrees=[...Array.from({length:9},(_,i)=>[21+i%2*3,2+i*4.6]),...Array.from({length:9},(_,i)=>[-21-i%2*3,5+i*4.2]),...Array.from({length:9},(_,i)=>[-17+i*4.3,40+i%2*3])].map(([u,v],i)=>[...spot(u,v),7+i*5%4])
export const volgaAt=year=>year>=volga.from&&year<volga.to
// The people of the picture: a woman with a girl by the hand, boys in a ring at the wall,
// some at the gate. [u, v, yaw, scale, id]
export const audience=[[-16.3,-29,-2.03,.95,40],[-15.7,-29.2,-2.03,.62,64],
 ...Array.from({length:8},(_,i)=>{const t=i*PI/4;return [round((-12.4+.75*cos(t))*100)/100,round((-1.9+.75*sin(t))*100)/100,t+PI,.86+i%3*.05,[30,35,47,32,54,36,48,33][i]]}),
 [.4,-.9,1.4,1,35],[-.2,-1,1.7,1,30],[4.7,-2.4,-1.2,1,47],[5.5,-1.8,-1.9,1,55],[6.3,-2.6,-.6,.98,34],[10.5,-1.9,2.8,.95,37]]
