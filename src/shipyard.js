// The settlement of the Kirov shipyard on Kazachy Bugor, 1933-1937. It lies beyond the
// east edge of the city data (x 6073), so the houses have no contour in the register and
// stand here by themselves. Outlines and streets: OpenStreetMap (ODbL). Plans, storeys and
// facades of Ukrainskaya, 18, Komarova, 65a and the kindergarten: S. Berezkin,
// https://archvuz.ru/files/N71_8_Berezkin.pdf, heights scaled off his drawings.
// Komarova, 65: three storeys and 1937 by the same article and the register, its look
// is assumed. The office of the shipyard: https://pastvu.com/p/1155351, 1852715, 1950950
// (1958) and 2071517 (1983), built in the 1930s, by eye. The nursery at 61a: https://pastvu.com/p/2071510, "the 1930s" there and
// 1950 in how-old-is-this.house, so it is shown from 1950. The trees are assumed.
import {Solid} from './temples'
const {PI,sin,cos,hypot}=Math
const brick=0xb06a50,edge=0xd9c9ae,tin=0x7d6b60,glass=0x3a4750,plinth=0x8c8479,cream=0xe2d3ae,white=0xeae5d8,road=0xb5a48b
// The frame: u along the house, v from the main facade to the yard.
const windows=(s,u,v,t,n,step,floors,w=1.1,h=1.7)=>{for(const y of floors)s.row(u,v,y,t,n,step,w,h,'',.1,glass,edge)}
const three=[1.5,4.9,8.3]
function hip(s,u,v,L,D,y,h,k=tin){s.roof(u,v,L+.8,D+.8,y,h,k,D/2,D/2)}
function wing(s,u,v,w,d,h){
 s.box(u,v+d/2,0,w,d,h,brick);s.roof(u,v+d/2-1.2,d+2.4,w+.6,h,1.7,tin,0,2.6,brick,true)
 windows(s,u,v+d+.01,PI/2,2,3.6,three);for(const e of [-1,1])windows(s,u+e*(w/2+.01),v+d/2,e>0?0:PI,2,2.6,three,.9)
}
function balcony(s,u,v,w,y){s.box(u,v-.55,y,w,1.1,.14,plinth);s.box(u,v-1.06,y+.14,w,.06,.9,0x4b4f50)}
// Ukrainskaya, 18: two staircases under triangular gables.
function first(s){
 const n=-6.9,D=8,H=10.7
 s.box(0,n+D/2,0,39.3,D,H,brick);s.box(0,n+D/2,0,39.6,D+.3,1,plinth);hip(s,0,n+D/2,39.3,D,H,2.6)
 for(const e of [-1,1]){
  const u=e*9.6,w=9.4
  s.box(u,n-.05,0,w,.7,H,brick);for(const q of [n-.4,n+.6])s.tri([u-w/2,H,q],[u+w/2,H,q],[u,13.3,q],brick);for(const f of [-1,1])s.quad([u,13.4,n-.5],[u+f*(w/2+.2),H-.05,n-.5],[u+f*(w/2+.2),H-.05,n+4],[u,13.4,n+4],tin)
  s.pane(u,n-.41,3.2,-PI/2,1.5,7.1,'r',.14,glass,edge);s.pane(u,n-.41,0,-PI/2,1.4,2.3,'',.16,0x5e3f30,edge)
  for(const f of [-1,1])windows(s,u+f*3,n-.41,-PI/2,1,1,three)
  wing(s,u,n+D,8.6,5.9,H);windows(s,e*17.2,n-.01,-PI/2,2,2.6,three);for(const y of [4.4,7.8]){balcony(s,e*17,n,4.6,y);balcony(s,e*2.6,n,4.4,y)}
  s.row(e*(19.66),n+D/2,1.5,e>0?0:PI,2,3.4,1.1,1.7,'',.1,glass,edge)
 }
 windows(s,0,n-.01,-PI/2,4,2.5,three);for(const u of [-14,-5,5,14])s.box(u,n+D/2,H+1.4,1,1.1,2,brick)
}
// Komarova, 65a: stepped attics with a round window, a star in its bars.
function second(s){
 const n=-6.7,D=7.9,H=10.7
 s.box(0,n+D/2,0,35.8,D,H,brick);s.box(0,n+D/2,0,36.1,D+.3,1,plinth);hip(s,0,n+D/2,35.8,D,H,2.5)
 for(const e of [-1,1]){
  const u=e*9.05
  s.box(u,n+.4,0,3.5,1.9,12.1,brick);s.box(u,n+.4,0,4.7,1.7,11.4,brick);s.box(u,n+.4,12.1,3.8,2.1,.18,edge)
  s.pane(u,n-.56,2.9,-PI/2,1.2,5.9,'',.12,glass,edge);s.pane(u,n-.56,9.2,-PI/2,1.5,1.5,'o',.14,glass,edge);s.pane(u,n-.56,0,-PI/2,1.5,2.3,'',.16,0x5e3f30,edge)
  for(let i=0;i<5;i++){const a=PI/2+i*4*PI/5,b=a+4*PI/5,p=a=>[u+.7*cos(a),9.95+.7*sin(a),n-.68];const [x,y,z]=p(a),[X,Y,Z]=p(b);s.quad([x,y-.05,z],[X,Y-.05,Z],[X,Y+.05,Z],[x,y+.05,z],0xb23a34)}
  windows(s,e*14.6,n-.01,-PI/2,3,2.1,three,1);wing(s,u,n+D,7.9,5.6,H);s.box(e*17.6,n-.1,0,.6,.3,H,brick)
  for(const y of [4.4,7.8])balcony(s,e*3.2,n,4.2,y);s.row(e*17.91,n+D/2,1.5,e>0?0:PI,2,3.2,1,1.7,'',.1,glass,edge)
 }
 windows(s,0,n-.01,-PI/2,6,2.1,three,1);for(const u of [-13,-4.5,4.5,13])s.box(u,n+D/2,H+1.2,1,1.1,2.1,brick)
}
function plain(s,L,D,floors,k){
 const H=floors.length*3.4+.6
 s.box(0,0,0,L,D,H,k);s.box(0,0,0,L+.3,D+.3,1,plinth);hip(s,0,0,L,D,H,2.4)
 for(const e of [-1,1]){windows(s,0,e*(D/2+.01),e*PI/2,Math.floor(L/2.9),2.8,floors);s.row(e*(L/2+.01),0,1.5,e>0?0:PI,2,3.4,1.1,1.7,'',.1,glass,edge)}
 for(const u of [-.3,.3])s.pane(u*L,-D/2-.02,0,-PI/2,1.4,2.3,'',.14,0x5e3f30,edge)
}
// The kindergarten: the facade looks south. The additions of the 1950s are left out.
function kindergarten(s){
 const f=5.2,H=7.5
 s.box(0,0,0,40,10.4,4,cream);s.box(0,0,4,40,10.4,3.1,brick);s.box(0,0,3.85,40.3,10.7,.2,white);s.box(0,0,7.1,40.6,11,.4,white);hip(s,0,0,38,8.5,H,1.5)
 for(const e of [-1,1]){
  s.box(e*18.1,f+.2,0,3.8,.7,H,cream);s.pane(e*18.1,f+.56,.9,PI/2,2.4,5.4,'r',.16,0xcdbb92,white);for(const u of [16.4,13,9,5])s.box(e*u,f+.1,H,.45,.45,.7,brick)
  windows(s,e*9.2,f+.01,PI/2,6,2.15,[1.3,4.7],1.2,1.8);s.row(e*20.01,0,1.3,e>0?0:PI,3,2.8,1.2,1.7,'',.1,glass,edge)
 }
 s.box(0,f+.1,H+.55,33,.06,.1,0x4b4f50);s.row(0,f+.01,4.7,PI/2,3,1.2,.8,1.8,'',.08,glass,edge);windows(s,0,-5.21,-PI/2,12,3,[1.3,4.7],1.2,1.7)
 s.box(0,f+1,0,4.6,2.2,3.7,cream);s.box(0,f+1,3.7,5,2.6,.3,white);s.row(0,f+2.11,0,PI/2,2,1.9,1.3,2.9,'r',.14,0x5e3f30,white)
}
// A tall block across the end of a long wing, the stairs behind one slit of glass, moulded
// capitals. The wing had two storeys in 1958, on the photograph of 1983 it has three.
function office(s,year){
 const S=Math.PI/2,wall=0xe6e1d2,k=0xf3efe4,later=year>=1983,h=later?12.2:9.3,ys=[.9,4.6,8.3]
 s.box(-18,5.2,0,12,28.6,13.9,wall,tin);s.box(-13.9,20,0,4.2,1.6,14.8,wall,tin);s.box(7.5,10.5,0,39,17,h,wall,tin);s.box(7.5,10.5,h-.5,39.6,17.6,.5,k,tin)
 for(const [y,o,q] of [[11.7,.35,.3],[12,.6,.35]]){s.box(-18,5.2,y,12+o,28.6+o,q,k);s.box(-13.9,20,y+.5,4.2+o,1.6+o,q,k)}
 const post=(u,v,t)=>{const c=Math.round(cos(t)),d=Math.round(sin(t));s.box(u+c*.1,v+d*.1,.5,c?.25:.75,d?.25:.75,9.4,k);s.lathe(u+c*.1,v+d*.1,[[9.7,.5],[10.3,.6],[11.2,.75],[11.2,0]],0xcfc6b2,4,PI/4)}
 for(const u of [-23.6,-20.2,-16.8])post(u,19.5,S);for(const u of [-15.5,-12.3])post(u,20.8,S)
 for(let i=0;i<9;i++)post(-24,19-i*3.45,PI)
 for(const u of [-21.9,-18.5])for(const y of ys)if(y>1||u<-20)s.pane(u,19.52,y,S,1.7,2.3,'',.1,glass,k)
 s.pane(-13.9,20.82,1,S,1,10.6,'',.1,glass,k);for(let i=1;i<7;i++)s.box(-13.9,20.93,1+i*1.5,1,.06,.1,k)
 s.pane(-18.5,19.52,.4,S,1.6,2.4,'',.12,0x5e3f30,k);s.box(-18,20.3,3,3.6,1.6,.18,k);s.box(-18,20.3,0,4.2,1.8,.4,plinth)
 for(let i=0;i<8;i++)for(const y of ys)s.pane(-24.02,17.3-i*3.45,y,PI,1.7,2.3,'',.1,glass,k)
 // Pairs of windows between flat strips along the wing.
 for(let i=0;i<8;i++){
  const u=-9.4+i*4.8
  for(const y of later?ys:ys.slice(0,2))for(const [v,t,b] of [[19.02,S,.08],[1.98,-S,0]])for(const e of [-.95,.95])s.pane(u+e,v,y,t,1.25,2.2,'',b,glass,k)
  s.box(u+2.4,19.05,.5,.9,.25,h-1,k)
 }
 for(const y of later?ys:ys.slice(0,2))s.row(27.02,10.5,y,0,3,4.4,1.25,2.2,'',.08,glass,k)
 for(const y of ys)s.row(-18,-9.12,y,-S,2,4.4,1.7,2.3,'',.08,glass,k)
 // The gallery with the shop window beside the gate gave way to a new building about 1970.
 if(year<1970){s.box(-31,16.6,0,14,5,3.2,wall);s.box(-31,16.6,3.2,14.8,5.8,.4,k,tin);for(let i=0;i<5;i++)s.box(-37.3+i*3.1,19.2,.3,.5,.3,2.9,k);for(let i=0;i<4;i++)s.pane(-35.7+i*3.1,19.12,.9,S,1.8,1.7,'',.1,i===2?glass:0x9aa59c,k)}
}
const streets=[[8,[6072,-629,6096,-631,6111,-643,6117,-656,6117,-673,6114,-720]],[8,[6114,-720,6306,-715,6405,-719,6585,-719,6727,-721]],[5,[6585,-719,6586,-764,6582,-787,6573,-848]],[4,[6582,-787,6427,-793,6338,-805,6267,-838,6200,-880,6117,-904]],[6,[6114,-720,6110,-800,6112,-904]]]
function ground(s){
 for(const [w,a] of streets)for(let i=2;i<a.length;i+=2){
  const [x,z,X,Z]=a.slice(i-2,i+2),l=hypot(X-x,Z-z),u=(Z-z)/l*w/2,v=(x-X)/l*w/2,o=(x,z)=>[x-s.x,-.01,z-s.z]
  s.quad(o(x+u,z+v),o(X+u,Z+v),o(X-u,Z-v),o(x-u,z-v),road)
 }
 for(let i=0;i<34;i++){
  const x=i<16?6140+i*28:i<24?6152+(i-16)*22:6490+(i-24)*9,z=i<16?-709-(i%2)*18:i<24?-770-(i%3)*14:-778+sin(i*3)*3,h=5+1.4*sin(i*5),u=x-s.x,v=z-s.z
  if(x>6575&&x<6592)continue
  s.lathe(u,v,[[0,.16],[h*.35,.13]],0x6a5136,4);s.lathe(u,v,[[h*.25,h*.17],[h*.55,h*.33],[h,0]],i%2?0x5f7f42:0x77944c,6,i)
 }
}
const all=[
 ['ukrainskaya-18',1934,6604.3,-831.1,-.191,first],
 ['komarova-65a',1934,6611.7,-802.5,-.264,second],
 ['komarova-65',1937,6614.4,-749.8,.05,s=>plain(s,44,11.5,three,brick)],
 ['kindergarten',1937,6531.7,-807.8,0,kindergarten],
 ['nursery',1950,6448,-810,-.025,s=>plain(s,40.5,12,[1.4,4.8],cream)],
 ['office',1937,6148,-930,0,office],
 ['shipyard-ground',1934,6360,-780,0,ground]
]
export const shipyard=year=>all.filter(([,from])=>year>=from).map(([id,from,x,z,a,build])=>({id,from,x,z,make(){const s=new Solid(x,z,a);build(s,year);return s}}))
