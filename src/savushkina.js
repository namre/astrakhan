// Savushkina street of the 1970s and 1980s: the cinema «Призыв», the shop «Дом природы»,
// the brick fortress for children and the stone of Pobedy boulevard. Forms after the
// photographs named below, sizes by the contours of today's map and by eye, about ±20 %.
// «Дом природы» and the boulevard have faded colour photographs, the other colours are a guess.
import {Solid} from './temples'
import {sign} from './landmarks20'
import {beam} from './childhood'
const {PI,sin,cos,atan2}=Math,pastvu='https://pastvu.com/p/'
const glass=0x2d3b45,white=0xf0ece0,cream=0xe6dcc6,iron=0x3c4347,tin=0xaeb3b0,stone=0xb9b0a0,dark=0x34302c,red=0xa8362f,paving=0xc4bdb0
const west=-PI/2

// ---- «Призыв». u runs north along the street, the front looks at -v: a glass foyer of one
// storey round two sides, the blind hall of white blocks above it.
function prizyv(b){
 const s=new Solid(b.x,b.z,b.a),L=20.4,D=31,G=4.1,F=5.8,H=10.6,wall=0xe9e4d6
 s.box(0,-4,0,2*L+4,8,.3,paving);s.box(0,D/2,0,2*L-.4,D-.4,G,glass);s.box(6,D-4,0,28,8,G,wall)
 // Mullions, a transom and the row of radiators along the floor.
 for(let i=0;i<=22;i++)s.box(-L+.2+i*(2*L-.4)/22,.1,.3,.13,.2,G-.3,iron)
 for(let i=0;i<=12;i++)s.box(-L+.1,.2+i*1.9,.3,.2,.13,G-.3,iron)
 for(const y of [.3,1.15,3.05]){s.box(0,.08,y,2*L-.3,.14,.1,iron);s.box(-L+.08,11.5,y,.14,23,.1,iron)}
 for(let i=0;i<7;i++){s.box(-13+i*2.6,.35,1.35,1.9,.06,1.2,i%3?white:cream);s.box(-13+i*2.6,.3,1.5,.9,.05,.8,[red,0x5f7d8c,0x7a6a52][i%3])}
 // The doors at the north end, a solid pier beside them.
 s.box(L-1.2,-.02,.3,2,.3,G-.3,wall);for(let i=0;i<4;i++)s.pane(L-3.2-i*1.5,-.02,.3,west,1.3,2.5,'',.08,dark,tin)
 // The band of ribbed sheet with a portrait and two boards.
 s.box(0,D/2-.5,G,2*L+1.4,D+1,F-G,tin);for(let i=0;i<46;i++)s.box(-L-.5+i*(2*L+1)/45,-1.02,G+.05,.1,.08,F-G-.1,0x8f9592)
 for(let i=0;i<24;i++)s.box(-L-.72,-.6+i*1.35,G+.05,.08,.1,F-G-.1,0x8f9592)
 s.box(8,-1.1,G+.2,1.3,.08,1.4,cream);s.pane(8,-1.1,G+.45,west,.7,.95,'o',0,0x6d5b4d);for(const u of [4.2,11.6])s.box(u,-1.1,G+.45,3,.08,.75,white)
 // The hall, its joints and vents, letters on a frame along the edge.
 const m=1.4,l=36.4,v0=5.6,d=23.5
 s.box(m,v0+d/2,F,l,d,H-F,wall,0x77756f)
 for(let i=1;i<7;i++){const y=F+i*.7;s.box(m,v0-.01,y,l,.03,.04,0xc9c3b4);s.box(m-l/2-.01,v0+d/2,y,.03,d,.04,0xc9c3b4)}
 for(let i=0;i<5;i++)s.pane(-11+i*6.4,v0,F+1.9,west,.45,.4,'',0,0x9a9588)
 s.box(m,v0+.3,H,l,.06,.08,iron);for(let i=0;i<13;i++)s.box(m-17+i*2.83,v0+.3,H,.08,.08,1.2,iron);s.box(m,v0+.3,H+1.15,l,.06,.08,iron)
 sign(s,'ПРИЗЫВ',10.5,v0+.2,-1,0,H+.3,1.5,red)
 s.box(m-l/2+.3,v0+8,H+.9,.06,15,.08,iron);for(let i=0;i<6;i++)s.box(m-l/2+.3,v0+.6+i*3,H,.08,.08,1,iron)
 sign(s,'КИНОТЕАТР',m-l/2+.2,v0+1,0,1,H+.3,1.2,red)
 // The low wall of the terrace and the stand with bills under a tiered cap.
 s.box(9,-6.5,.3,15,1.1,.75,stone);s.box(1.8,-4.6,.3,.9,3.8,.75,stone);for(let i=0;i<2;i++)s.box(-8,-8.3-i*.5,0,15,.5,.3-i*.15,paving)
 const [p,q]=[-9.5,-5.5];s.box(p,q,.3,2.6,2.6,.5,white)
 for(let i=0;i<3;i++){
  const t=i*2*PI/3+PI/6,[a,c]=[t,t+2*PI/3].map(t=>[p+1.5*cos(t),q+1.5*sin(t)]),n=t+PI/3
  s.box(p+.75*cos(t),q+.75*sin(t),.8,.1,.1,9.4,iron);s.quad([a[0],2.4,a[1]],[c[0],2.4,c[1]],[c[0],5,c[1]],[a[0],5,a[1]],tin)
  s.pane(p+.76*cos(n),q+.76*sin(n),2.6,n,2,2.2,'',0,white);s.pane(p+.8*cos(n),q+.8*sin(n),3.5,n,1.5,.9,'',0,[red,0x5f7d8c,0x7a6a52][i]);s.pane(p+.8*cos(n),q+.8*sin(n),2.8,n,1.6,.4,'',0,dark)
 }
 for(const [y,r] of [[5.4,1.5],[5.9,2.1],[6.5,1.7]])s.lathe(p,q,[[y,0],[y,r],[y+.18,r],[y+.3,0]],0x5c5148,4,PI/4)
 return s
}

// ---- «Дом природы». u runs south, the front looks at -v. The glass shop stands on a slope
// along the street, a tower of nine storeys behind it.
function nature(b){
 const s=new Solid(b.x,b.z,b.a),wall=0xdcc48e,shade=0xc9b07c,L=20.4,B=1.3,G=B+3.6,roof=G+.8,tu=5.5,tv=20.6,W=19.6,D=18.6,storey=2.85,T=roof+.2
 s.box(0,6.5,0,2*L,13.4,B,stone,paving);s.box(0,-1.2,0,2*L+1,2.4,B,0x9a8a6a,paving);for(const e of [-1,1])s.quad([e*(L+.5),B,-2.4],[e*(L+.5),0,-4.6],[-e*0,0,-4.6],[0,B,-2.4],0x8f8a5a)
 s.box(0,6.7,B,2*L-.6,12.8,G-B,glass);s.box(L-2,6.7,B,3.6,12.9,G-B,wall)
 for(let i=0;i<=20;i++)s.box(-L+.4+i*(2*L-4)/20,.25,B,.12,.2,G-B,0x6e5a3e)
 s.box(0,6.3,G,2*L+1.6,14.4,roof-G,0xd8d2c0,0x77756f);s.box(0,-.93,G+.1,2*L+1.7,.06,.12,0x7a6a4c)
 sign(s,'ДОМ ПРИРОДЫ',12.6,-.7,-1,0,roof+.05,.95,red);s.box(3.5,-.5,roof,27,.06,.08,iron)
 // The slope: a rail and stairs down to the pavement.
 for(const y of [.55,1])s.box(-3,-2.3,B+y,31,.06,.07,white);for(let i=0;i<12;i++)s.box(-18+i*2.75,-2.3,B,.07,.07,1.05,white)
 for(let i=0;i<6;i++)s.box(-10.5,-2.7-i*.42,0,2.6,.42,B-(i+1)*.2,paving)
 for(const e of [-1.4,1.4])beam(s,[-10.5+e,B+1,-2.5],[-10.5+e,1,-5.1],.08,white)
 // The tower: windows in plain brick, a column of loggias on each long side.
 s.box(tu,tv,0,W,D,T+9*storey,wall,0x77756f);s.box(tu,tv,T+9*storey,W+.3,D+.3,.35,shade);s.box(tu+3,tv+2,T+9*storey,5,4,2.4,shade)
 for(let f=0;f<9;f++){
  const y=T+f*storey+.75
  for(const e of [-1,1]){
   const v=tv+e*D/2
   for(const o of [-8,-5.6,1.4,4,8])s.pane(tu+o,v,y,e*PI/2,1.35,1.4,'',0,glass)
   s.pane(tu-2.4,v,y-.65,e*PI/2,3,2.4,'',0,dark);s.box(tu-2.4,v+e*.45,y-.7,3,.95,.95,f%4?white:0x9fb0a4)
   const u=tu+e*W/2
   for(const o of [-7.4,-4.6,4.8,7.6])s.pane(u,tv+o,y,e<0?PI:0,1.35,1.4,'',0,glass)
   s.pane(u,tv,y-.65,e<0?PI:0,3,2.4,'',0,dark);s.box(u+e*.45,tv,y-.7,.95,3,.95,f%3?white:cream)
  }
 }
 return s
}

// ---- The fairy-tale town between the five-storey houses, photographed in 1983 and still
// there: the broken line of its walls is drawn after the satellite picture of 22 October
// 2025 (Esri World Imagery, Vantor, 0.31 m), within a metre or two. Forms after the
// pictures of 1983. x to the east, z to the south, metres from `town`.
export const town={x:1462,z:-2531,a:0,from:1983}
function fortress(year){
 const s=new Solid(town.x,town.z),brick=0xb98a68,light=0xcfa583,shade=0x8d6249,sand=0xd9c396
 // A block turned by t, its length along t.
 const block=(u,v,t,l,d,y,h,k,top=k)=>{
  const f=(a,b,y)=>[u+a*cos(t)-b*sin(t),y,v+a*sin(t)+b*cos(t)],q=[[-l/2,-d/2],[l/2,-d/2],[l/2,d/2],[-l/2,d/2]]
  q.forEach((p,i)=>{const n=q[(i+1)%4];s.quad(f(...p,y),f(...n,y),f(...n,y+h),f(...p,y+h),k)});s.quad(...q.map(p=>f(...p,y+h)),top)
 }
 const merlons=(u,v,U,V,y,n)=>{const t=atan2(V-v,U-u);for(let i=0;i<n;i++){const q=(i+.5)/n;block(u+(U-u)*q,v+(V-v)*q,t,.42,.42,y,.55,brick,light)}}
 const tower=(u,v,h,t,w=2)=>{
  block(u,v,t,w,w,0,h,brick,shade);block(u,v,t,w+.14,w+.14,h-.3,.14,light);const q=w/2-.21,f=(a,b)=>[u+a*cos(t)-b*sin(t),v+a*sin(t)+b*cos(t)]
  for(const [a,b] of [[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]]){const [x,z]=f(a*q,b*q);block(x,z,t,.44,.44,h,.55,brick,light)}
  for(let k=0;k<4;k++){const n=t+k*PI/2;for(const o of [-.42,.42])s.pane(u+w/2*cos(n)-sin(n)*o,v+w/2*sin(n)+cos(n)*o,h-1.7,n,.48,1.1,'k',.06,shade,light)}
 }
 const wall=([u,v],[U,V],h=1.45,arch=false)=>{
  const t=atan2(V-v,U-u),l=Math.hypot(U-u,V-v),m=(u+U)/2,n=(v+V)/2
  block(m,n,t,l,.5,0,h,brick);block(m,n,t,l,.62,h-.22,.12,light);merlons(u,v,U,V,h,Math.round(l/.85))
  if(arch)for(const e of [-1,1])s.pane(m-sin(t)*.26*e,n+cos(t)*.26*e,.02,t+e*PI/2,1.4,1.2,'r',.2,dark,light)
 }
 s.quad([-7,.03,-10],[9,.03,-10.6],[9,.03,9.5],[-5,.03,10.5],sand)
 // The north wall, a gap, the west wall that ends with the steps.
 const A=[-5.7,-5.5],B=[-2.8,-10.9],C=[.7,-12.7],D=[4.8,-10.9],E=[9.4,-10.8],G=[-7.7,2.5],H=[-6.8,5.8],I=[-6.1,9.1],J=[-4.6,11.4]
 wall(A,B,1.3,true);wall(B,C);wall(C,D,1.45,true);wall(D,E);wall(G,H,1.45,true);wall(H,I);wall(I,J)
 tower(...A,2.5,-1.08,1.8);tower(...D,2.6,.2);tower(-5.9,-1.2,2.5,.3,1.9);tower(...G,3.1,.25,2.2);tower(...J,2.3,.6,1.7);block(...H,.25,.7,.8,0,1.95,brick,light)
 for(let i=0;i<5;i++)block(-2.2-i*.45,10-i*.1,.6,.5,1.8,0,1.5-i*.28,brick,light);block(-1.3,10.6,.6,1.6,1.8,0,1.55,light,sand)
 // The small merry-go-round and the bench belong to the old pictures.
 if(year<1992){
  s.lathe(-1.5,-3,[[.3,0],[.3,1.5],[.38,1.5],[.4,0]],0x7a8f94,10);s.lathe(-1.5,-3,[[0,.12],[1.1,.12]],iron,5)
  for(let i=0;i<8;i++){const f=t=>[-1.5+1.4*cos(t),1,-3+1.4*sin(t)];beam(s,f(i*PI/4),f((i+1)*PI/4),.07,red);const [u,,v]=f(i*PI/4);s.box(u,v,.35,.06,.06,.65,red)}
  s.box(3,3,.4,2.2,.4,.08,0x8a7863);for(const e of [-.9,.9])s.box(3+e,3,0,.1,.4,.4,stone)
 }
 return s
}

// ---- 9 May 1975: the stone with the new name of the boulevard before a bed of red salvia.
// u looks down the boulevard to the Volga, so the visitor stands at -u.
export const boulevard={x:1343,z:-2150,a:atan2(-16,-128),from:1975,to:1985}
function memorial(){
 const s=new Solid(boulevard.x,boulevard.z,boulevard.a),granite=0x5a4a4c,lit=0xe9e0d2
 // A slab leaning on rough blocks, its lines of text, flowers laid on the blocks.
 for(const [u,v,w,d,h] of [[.5,.2,1.1,2.2,.45],[.7,1.9,1.2,1.6,.4],[.4,-1.5,.9,1,.3],[.9,3,.8,.9,.28]])s.box(u,v,0,w,d,h,stone,0xd2cabb)
 s.quad([-.35,.25,-1.1],[-.35,.25,1.1],[.35,1.15,1.1],[.35,1.15,-1.1],granite);s.quad([-.35,.25,-1.1],[.35,1.15,-1.1],[.5,.2,-1.1],[-.35,.05,-1.1],0x44383a);s.quad([-.35,.25,1.1],[.35,1.15,1.1],[.5,.2,1.1],[-.35,.05,1.1],0x44383a)
 s.quad([-.35,.05,-1.1],[-.35,.05,1.1],[-.35,.25,1.1],[-.35,.25,-1.1],0x44383a)
 const line=(t,w,h)=>{const f=(q,v)=>[-.35+.7*q-.02,.25+.9*q+.02,v];s.quad(f(t,-w),f(t,w),f(t+h,w),f(t+h,-w),lit)}
 line(.74,.85,.14);for(const [t,w] of [[.58,.7],[.48,.8],[.38,.75],[.26,.45],[.12,.4]])line(t,w,.045)
 for(let i=0;i<14;i++){const u=.4+i%3*.25,v=1.1+i*.17;s.lathe(u,v,[[.4,.02],[.62,.13],[.74,0]],i%4?0xb3262b:0x4f7a3e,5)}
 // The mound: rings of red spikes, a white edge.
 const cu=10,at=(r,t,y)=>[cu+r*1.25*cos(t),y,r*sin(t)],n=26
 for(let i=0;i<n;i++){
  const a=i*2*PI/n,c=(i+1)*2*PI/n
  for(const [r,y,R,Y,k] of [[5.7,.03,5.2,.22,0xd8d6cc],[5.2,.22,3.4,.62,0xb52a24],[3.4,.62,0,.95,0xc3352b]])s.quad(at(r,a,y),at(r,c,y),at(R,c,Y),at(R,a,Y),k)
  for(const [r,y] of [[4.9,.3],[4.1,.45],[3.1,.65],[1.8,.75]]){const t=a+r,[u,,v]=at(r,t,0);s.lathe(u,v,[[y,.17],[y+.42,0]],i%3?0xcf3b30:0x98201f,3)}
 }
 return s
}
export const savushkina=[
 {key:-410034,from:1968,to:2003,x:1405.5,z:-2082.5,a:atan2(-41,5),h:10.6,box:[-20.6,20.6,0,31],name:'prizyv',later:[2135],make:prizyv,source:'https://punkt-a.info/news/glavnoe/fotografii-astrakhani-v-proshlom-i-nastoyashchem-k-300-letiyu-astrakhanskoy-gubernii-chast-5',look:['https://kaspyinfo.ru/news/gorod/53695'],guess:'the first year is the register, the press says 1961; closed in the early 2000s, the year unknown; the back and the north side'},
 {key:-410035,from:1975,to:2011,x:1291,z:-1661.5,a:atan2(41,-4),h:31,plan:[[-20.6,.4],[20.6,.4],[20.6,13.2],[15.4,13.2],[15.4,29.9],[-4.4,29.9],[-4.4,13.2],[-20.6,13.2]],name:'nature',later:[2919],make:nature,source:pastvu+'432503',look:[],guess:'the year is the register, neighbours remember 1968 and the 1970s; when the shop closed is unknown; the back'}
]
export const savushkinaGrounds=[
 {id:'town83',from:town.from,x:town.x,z:town.z,make:fortress},
 {id:'boulevard75',from:boulevard.from,to:boulevard.to,x:boulevard.x,z:boulevard.z,make:memorial}
]
// The poplars along the house north of the boulevard, on the photograph of 1975. [x, z, height]
export const poplars=Array.from({length:16},(_,i)=>[1246+i*6.2,Math.round((-2203+i*.66)*10)/10,9+i*5%4])
