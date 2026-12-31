// Schools of the 1930s-1970s: № 46 facing the kremlin, № 11 on Bakinskaya, № 59 on
// Khmelnitskogo and № 10 on Shelgunova, and the front door of the House of Pioneers. All
// four schools stand on the satellite picture of 22 October 2025 (Esri World Imagery), so
// none has a last year. Plans by the contours of today's map, forms after the photographs
// named below. The photographs are black and white: every colour is a guess.
import {Solid} from './temples'
import {sign} from './landmarks20'
import {beam} from './childhood'
const {PI,sin,cos,atan2}=Math,pastvu='https://pastvu.com/p/'
const glass=0x2d3b45,white=0xf0ece0,iron=0x3c4347,tin=0xaeb3b0,stone=0xb9b0a0,dark=0x34302c,door=0x5a4030,red=0xa8362f,paving=0xc4bdb0,flat=0x77756f
const west=-PI/2,east=PI/2
// A sheet of glass without a frame, two triangles.
const win=(s,u,v,y,t,w,h,k=glass)=>{const f=(x,z)=>[u+cos(t)*.07-sin(t)*x,y+z,v+sin(t)*.07+cos(t)*x];s.quad(f(-w/2,0),f(w/2,0),f(w/2,h),f(-w/2,h),k)}
const row=(s,n,step,u,v,y,t,w,h,k)=>{for(let i=0;i<n;i++){const q=(i-(n-1)/2)*step;win(s,u-sin(t)*q,v+cos(t)*q,y,t,w,h,k)}}
const steps=(s,u,v,w,n,rise)=>{for(let i=0;i<n;i++)s.box(u,v-i*.35,0,w+i*.5,.35,rise*(n-i)/n,paving)}

// ---- № 46. u runs down the street to the south-west, the front looks at -v, at the
// kremlin. No photograph of the front was found: four storeys and the pediment with the
// date come from a description, the plan from the map, the rest is a guess.
function school46(b){
 const s=new Solid(b.x,b.z,b.a),wall=0xe3cf9e,L=36.2,D=14.4,F=3.75,H=1+4*F
 s.box(0,D/2,0,2*L,D,H,wall);s.box(-30,17.4,0,12.4,6,H,wall);s.box(30.2,17.4,0,12.4,6,H,wall);s.box(0,17.5,0,8.4,6.2,H,wall)
 s.box(0,-.06,0,2*L+.2,.3,1,stone);for(const [y,h,o] of [[1+F-.35,.25,.2],[H-.45,.45,.7]])s.box(0,-o/2+.05,y,2*L+o,o+.1,h,white)
 s.roof(0,D/2,2*L+1,D+1,H,2.8,tin,6,6);for(const u of [-30,30.2])s.roof(u,17,7.4,13,H,2.2,tin,3,0,tin,true);s.roof(0,17,8,9,H,2.2,tin,3,0,tin,true)
 for(let f=0;f<4;f++){
  const y=1.9+f*F
  for(let i=0;i<21;i++){const u=(i-10)*3.4;if(f||i!==10)win(s,u,0,y,west,1.6,2.1);if(f)s.box(u,-.08,y-.16,1.9,.2,.12,white)}
  for(const u of [-20.6,-16.9,-13.2,-9.5,-6.1,6.1,9.5,13.2,16.9,20.6])win(s,u,D,y,east,1.6,2.1)
  for(const u of [-33,-30,-27,27.2,30.2,33.2,-1.9,1.9])win(s,u,20.5,y,east,1.6,2.1)
  for(const e of [-1,1])row(s,4,3.6,e*L,9.5,y,e<0?PI:0,1.5,2.1)
 }
 // The middle of five windows with flat pillars and the pediment over it.
 for(let i=0;i<6;i++)s.box((i-2.5)*3.4,-.18,1+F,.7,.4,3*F-.5,white)
 s.tri([-10.6,H,-.45],[10.6,H,-.45],[0,H+3.9,-.45],wall);for(const e of [-1,1]){s.quad([e*10.9,H,-.8],[0,H+4.2,-.8],[0,H+4.2,5],[e*10.9,H,5],tin);beam(s,[e*10.6,H+.12,-.6],[0,H+4,-.6],.34,white)}
 s.box(0,-.5,H,21.6,.3,.25,white);sign(s,'1938',2.15,-.62,-1,0,H+.75,1.5,0x6d5b4d)
 s.pane(0,0,.75,west,1.9,2.9,'',.25,door,white);s.box(0,-1,4.05,4,2,.22,white);steps(s,0,-.7,3.4,4,.7)
 return s
}

// ---- № 11. u runs west, the front looks at -v, at Bakinskaya. The photograph of 1937 shows
// the yard: four storeys under a balustrade, two wings of two storeys, a tall shaft.
function school11(b){
 const s=new Solid(b.x,b.z,b.a),wall=0xe6dcc6,L=36.3,D=11.6,F=3.8,H=.8+4*F,low=.8+2*F,tile=0x8a5548
 s.box(0,D/2,0,2*L,D,H,wall,flat)
 for(const y of [.8+F,H-.4])s.box(0,D/2,y-.1,2*L+.4,D+.4,.25,white)
 // End parts under hipped roofs, a row of posts with rails between them.
 for(const e of [-1,1]){s.roof(e*30.4,D/2,12.4,D+.9,H,2.3,tile,4,e<0?4:4);for(const v of [.1,D-.1]){s.box(e*12.1,v,H+.8,24,.08,.08,white);s.box(e*12.1,v,H+.45,24,.08,.08,white);for(let i=0;i<7;i++)s.box(e*(1+i*3.8),v,H,.35,.35,1,white)}}
 for(let f=0;f<4;f++){
  const y=1.7+f*F
  for(let i=0;i<20;i++){const u=(i-9.5)*3.5;if(f||Math.abs(u)>2.5)win(s,u,0,y,west,1.55,2.2);if(Math.abs(u)<23&&Math.abs(u)>4.6)win(s,u,D,y,east,1.55,2.2);else if(f>1&&Math.abs(u)>24)win(s,u,D,y,east,1.55,2.2)}
  for(const e of [-1,1])row(s,3,3.3,e*L,D/2,y,e<0?PI:0,1.45,2.1)
 }
 // The wings into the yard.
 for(const [u,w,e] of [[30.3,11.2,1],[-30.4,11.6,-1]]){
  s.box(u,D+12,0,w,24.4,low,wall);s.box(u,D+12.1,low-.35,w+.5,24.6,.3,white);s.roof(u,D+12.2,25,w+.9,low,2.4,tile,0,5,wall,true)
  for(const y of [1.7,1.7+F]){for(const t of [0,PI])row(s,6,3.7,u+cos(t)*w/2,D+12,y,t,1.6,2.2);row(s,3,3.2,u,D+24.2,y,east,1.6,2.2)}
 }
 // The stairs in the middle of the yard side and the shaft above the roof.
 s.box(-.6,D+3,0,9,6.4,low+2.6,wall,flat);for(const u of [-2.9,-.6,1.7])win(s,u,D+6.2,3.6,east,1.3,6.2);s.pane(-.6,D+6.2,.2,east,1.8,2.6,'',.2,door,white)
 s.box(5.6,D+.7,0,1.9,1.9,H+4.4,wall,white)
 for(const o of [-1.4,1.4])s.pane(o,0,.75,west,1.5,2.7,'',.2,door,white);s.box(0,-.9,3.75,6.4,1.9,.25,white);for(const o of [-2.9,2.9])s.box(o,-1.6,0,.45,.45,3.75,white);steps(s,0,-1,5.4,4,.7)
 return s
}

// ---- № 59. u runs west, the front looks at -v, at Khmelnitskogo. Two storeys, a low
// pediment on flat pillars, round reliefs by the door, chimneys and round dormers.
function school59(b){
 const s=new Solid(b.x,b.z,b.a),wall=0xead9ae,slate=0x9c9a92,L=20.9,D=17.3,F=3.7,H=.9+2*F,W=13.2
 s.box(0,D/2,0,2*L,D,H,wall);for(const e of [-1,1])s.box(e*(L-W/2),D+14.8,0,W,29.6,H,wall)
 s.box(0,-.05,0,2*L+.2,.3,.9,stone);s.box(0,-.3,H-.4,2*L+.9,.9,.4,white)
 s.roof(0,D/2,2*L+1.2,D+1.2,H,4,slate,7,7);for(const e of [-1,1])s.roof(e*(L-W/2),D+10.5,39.4,W+1.2,H,3.2,slate,0,6,slate,true)
 for(let f=0;f<2;f++){
  const y=1.75+f*F
  for(let i=0;i<13;i++){const u=(i-6)*3.1,far=Math.abs(i-6);if(f||far>1)s.pane(u,0,y,west,1.5,2,'',.12,glass,white);if(far>2&&!f)s.box(u,-.1,y+2.2,1.9,.25,.12,white);if(!f&&far===1)s.pane(u,0,y,west,1,1.5,'',.12,glass,white)}
  for(const e of [-1,1]){row(s,11,3.9,e*L,D+7.5,y,e<0?PI:0,1.5,2);row(s,6,4,e*(L-W),D+15,y,e<0?0:PI,1.5,2);row(s,3,3.6,e*(L-W/2),D+29.6,y,east,1.5,2)}
  row(s,4,3.4,0,D,y,east,1.5,2)
 }
 // Pillars of two storeys in the middle, reliefs between the windows.
 for(let i=0;i<6;i++)s.box((i-2.5)*3.1,-.17,.9,.75,.36,H-1.3,white)
 for(const e of [-1,1]){s.pane(e*3.1,-.02,3.72,west,1.25,1.25,'o',.14,stone,white);s.pane(e*3.1,-.12,4,west,.6,.7,'o',0,white)}
 s.pane(0,-.02,4.05,west,1.5,1,'',.1,stone,white);s.pane(0,-.12,4.2,west,.8,.7,'k',0,white)
 s.pane(0,0,.8,west,1.7,2.7,'',.25,door,white);for(const e of [-1,1])win(s,e*1.32,-.12,2.6,west,.62,.45,dark);steps(s,0,-.7,5.4,4,.75)
 const g=8.6;s.tri([-g,H,-.6],[g,H,-.6],[0,H+2.6,-.6],0xc9b98e);for(const e of [-1,1]){s.quad([e*(g+.5),H,-.95],[0,H+2.85,-.95],[0,H+2.85,6.4],[e*(g+.5),H,6.4],slate);beam(s,[e*g,H+.1,-.75],[0,H+2.7,-.75],.28,white)}
 for(const u of [-13.4,13.4]){s.lathe(u,3.2,[[H+.9,.95],[H+1.9,.75],[H+2.1,0]],slate,8);s.pane(u,2.35,H+1,west,1,.8,'f',.1,dark,white)}
 for(const [u,v,h] of [[-10,7.5,5],[5,8.2,4.9],[-3.2,8.5,4.8],[17,12,4.6]]){s.box(u,v,H+2,.8,.8,h-2,0x8d6249);s.box(u,v,H+h,1,1,.2,iron)}
 // The rack for wires that stood on the slope of the roof.
 for(const e of [-.8,.8])s.box(8.2+e,6,H+2.4,.1,.1,3.4,iron);for(const y of [4.6,5.4])s.box(8.2,6,H+y,2,.08,.1,iron)
 // Picket fence along the street, open at the door.
 for(const e of [-1,1]){s.box(e*12.4,-9,.75,17,.06,.08,white);s.box(e*12.4,-9,.3,17,.06,.08,white);for(let i=0;i<28;i++)s.box(e*(4.1+i*.62),-9.06,.05,.14,.05,1,white)}
 return s
}

// ---- № 10. u runs south along Shelgunova, the front looks at -v. A block of five storeys
// ribbed with piers, a lower block across the yard, the hall of the sports school at the
// south end with four tall windows and the rings.
function school10(b){
 const s=new Solid(b.x,b.z,b.a),wall=0xe9e4d6,L=35.7,D=12.4,F=3.25,H=.5+5*F,n=24,step=2*(L-.3)/n
 s.box(0,D/2,0,2*L,D,H,wall,flat);s.box(0,D/2,H,2*L+.5,D+.5,.3,white)
 for(const [v,t] of [[0,west],[D,east]]){
  for(let f=0;f<5;f++)for(let i=0;i<n;i++)if(v||f||Math.abs(i-14)>1)win(s,-L+.3+(i+.5)*step,v,1.2+f*F,t,1.9,1.85)
  if(!v)for(let i=0;i<=n;i++)s.box(-L+.3+i*step,-.18,.5,.42,.4,H-.5,white)
 }
 // The blind north end: a slit of glass over the stairs beside a wall that comes forward.
 s.box(-L-.25,8.9,0,.5,6.9,H,wall);win(s,-L,5,.6,PI,.8,H-1);for(let i=1;i<9;i++)s.box(-L-.05,5,i*1.8,.12,.8,.3,white)
 // The door under a slab on posts, a stair with a wall of rough stone.
 for(const o of [-1.5,1.5])s.pane(5.4+o,0,1,west,2.2,2.6,'',.15,glass,iron);s.box(5.4,-3.4,3.9,9,6.8,.35,white);for(const e of [-1,1])for(const v of [-2.4,-6])s.box(5.4+e*3.8,v,0,.35,.35,3.9,white)
 s.box(5.4,-3.6,0,9.6,7,1,stone,paving);for(let i=0;i<4;i++)s.box(5.4,-7.3-i*.4,0,9.6,.4,.8-i*.2,paving);s.box(-1.4,-4,0,3.4,.7,1.5,0x9a8f7c)
 // The block across the yard: a link, plain windows, then a wall of glass.
 const w=11.2;s.box(-27.8,17.4,0,7.4,10,w-1,wall,flat);s.box(-29.9,38.3,0,13.2,31.8,w,wall,flat)
 for(const [u,t] of [[-36.5,PI],[-23.3,0]]){for(let f=0;f<3;f++)row(s,2,2.6,u,25,1.2+f*3.5,t,1.6,1.9);for(let i=0;i<8;i++){win(s,u,30.6+i*2.9,4.4,t,2.5,6,0x3d4f5a);win(s,u,30.6+i*2.9,.7,t,2.5,2.9);s.box(u+(t?-.12:.12),30.6+i*2.9,7.2,.12,2.6,.25,white)}}
 // The hall.
 const h=13,m=37.2
 s.box(52.3,12,0,29.6,24,h,wall,flat);s.box(54,42,0,18,36,8.6,wall,flat)
 s.box(m+6,-.25,0,12.2,.7,h+.7,white,flat)
 for(let i=0;i<4;i++){const u=m+1.9+i*2.75;win(s,u,-.6,5.3,west,1.75,6,0x3d4f5a);for(const y of [7.2,9.2])s.box(u,-.68,y,1.75,.08,.12,white)}
 s.box(m+6,-.75,3.9,11,.35,1,white);for(const e of [-1,1])s.box(m+6+e*2.9,-.98,4.05,4.6,.06,.7,red);s.pane(m+6,-.9,3.95,west,.9,.9,'o',0,tin)
 win(s,m+6,-.6,1,west,10,2.8,dark);for(let i=0;i<8;i++)s.box(m+1.6+i*1.27,-.72,1,.1,.1,2.8,white)
 s.box(m+7,-3.6,0,15,6.2,1,0x9a8f7c,paving);for(let i=0;i<4;i++)s.box(m-1.6-i*.4,-3.4,0,.4,5,.8-i*.2,paving)
 // Five rings on the blind wall.
 for(let r=0;r<5;r++){const c=63.6-r*2.05,y=r%2?9.7:10.8,k=[0x2f5f8a,0xc9a23c,dark,0x4f7a3e,red][r];for(let i=0;i<10;i++){const p=(q,j)=>[c+q*cos(j*PI/5),y+q*sin(j*PI/5),-.06];s.quad(p(.76,i),p(.76,i+1),p(1,i+1),p(1,i),k)}}
 for(let i=0;i<7;i++)win(s,46.4+i*2.6,60,3,east,1.6,2.6)
 return s
}

// ---- The front door of the Gubin house, Palace of Pioneers from 1937: two globes held by
// iron griffins, as a frame of the film of 1975 shows them. The house itself is the map's.
export const pioneers={x:582,z:-580.5,a:atan2(-7,-30),from:1937,to:1992}
function entrance(){
 const s=new Solid(pioneers.x,pioneers.z,pioneers.a),wood=0x8f6233
 s.pane(0,-.05,.75,west,1.9,3.2,'',.35,wood,white);for(const e of [-1,1])s.pane(e*.45,-.18,2,west,.4,1.5,'r',.08,dark,wood);s.pane(0,-.05,4.15,west,1.8,.9,'',.2,glass,white)
 steps(s,0,-.35,2.6,4,.7)
 for(const e of [-1,1]){
  const u=e*2.1
  s.box(u,-.3,0,1.1,.7,2.1,0x8f8a9a);s.box(u,-.3,2.1,1.2,.8,.15,white)
  // Body, neck, beak and a raised wing, then the lamp.
  s.lathe(u,-.55,[[2.3,0],[2.7,.14],[3.4,.2],[3.8,.1],[4.1,.13],[4.25,0]],iron,6);beam(s,[u,4.1,-.6],[u,3.95,-.95],.1,iron)
  for(const q of [-1,1])s.tri([u,3.5,-.5],[u+q*.75,4.5,-.35],[u+q*.35,3.1,-.35],iron)
  beam(s,[u,3.4,-.6],[u,4.3,-1.05],.09,iron);s.lathe(u,-1.05,[[4.2,0],[4.35,.2],[4.65,.34],[4.95,.3],[5.15,0]],white,8)
 }
 return s
}

// The Moskvich before № 59: a body with a rounded roof, seen from the side in the picture.
export const moskvich={x:-1103.5,z:1682,a:atan2(-15,39),from:1965,to:1976}
function car(){
 const s=new Solid(moskvich.x,moskvich.z,moskvich.a),k=0x8fa3a0,side=[[-2,.35],[-2,.95],[-1.45,1.02],[-1.05,1.5],[.45,1.52],[.95,1],[1.9,.92],[2.05,.6],[2,.35]]
 for(let i=1;i<side.length;i++){const [a,c]=[side[i-1],side[i]],f=y=>y>1.1?.6:.76;s.quad([a[0],a[1],-f(a[1])],[c[0],c[1],-f(c[1])],[c[0],c[1],f(c[1])],[a[0],a[1],f(a[1])],i===3||i===5?glass:k);for(const e of [-1,1])s.tri([0,.35,e*.76],[a[0],a[1],e*f(a[1])],[c[0],c[1],e*f(c[1])],k)}
 for(const e of [-1,1]){for(const [u,w] of [[-.72,.6],[.02,.7]])win(s,u,e*.66,1.03,e*PI/2,w,.38);for(const u of [-1.3,1.35]){s.pane(u,e*.74,.03,e*PI/2,.62,.62,'o',0,dark);s.pane(u,e*.8,.2,e*PI/2,.28,.28,'o',0,tin)}}
 for(const u of [-2.08,2.1])s.box(u,0,.38,.1,1.5,.14,tin)
 return s
}

export const schools=[
 {key:-410036,from:1938,x:43.5,z:-170.5,a:atan2(39,-61),h:16,ground:[13,-151,1,-168,13,-175,16,-170,32,-180,29,-186,36,-190,39,-185,55,-195,52,-200,63,-208,74,-190],name:'school46',later:[2532],make:school46,source:'https://ast-news.ru/node/angliyskaya-shkola-vchera-segodnya-zavtra-zametki-po-povodu-yubileya-astrakhanskoy-shkoly-46-nyne-gi/',look:[pastvu+'357371'],guess:'everything but the plan, four storeys and the pediment with the date: the photograph was taken from the school and does not show it'},
 {key:-410037,from:1937,x:36,z:1029.5,a:atan2(9,-72),h:16,ground:[-4,998,7,996,10,1021,31,1019,30,1012,39,1011,40,1017,57,1015,54,990,68,988,72,1025,0,1034],name:'school11',later:[376],make:school11,source:pastvu+'2649724',look:['https://lotosgtrk.ru/news/v-astrahani-otmetili-15-letie-rekonstrukcii-srednej-shkoly--11-im-gejdara-alieva/'],guess:'the side to the street; a comment to the photograph calls it № 51, the plan on the satellite picture speaks for № 11; the look after the works of 2011'},
 {key:-410038,from:1956,x:-1109.5,z:1666.5,a:atan2(15,-39),h:9,ground:[-1145,1630,-1133,1625,-1123,1653,-1107,1647,-1118,1620,-1106,1615,-1090,1659,-1129,1674],name:'school59',later:[925],make:school59,source:pastvu+'1621293',look:[pastvu+'1621292'],guess:'the year is the register; the yard side, the number of windows'},
 {key:-410039,from:1969,x:984.5,z:38.5,a:atan2(71,-7),h:17,ground:[987.6,5,981,74,977,104,953,101,918,95,921,83,927,82,928,72,953,74,969,74,974,13,933,10,934,-3,966,0,966,5,974.5,6],name:'school10',later:[1474,1471],make:school10,source:pastvu+'1147155',look:[pastvu+'432479'],guess:'the yard, the depth of the hall, what the boards over its door said'}
]
export const schoolGrounds=[{id:'pioneers',from:pioneers.from,to:pioneers.to,x:pioneers.x,z:pioneers.z,make:entrance},{id:'moskvich',from:moskvich.from,to:moskvich.to,x:moskvich.x,z:moskvich.z,make:car}]
