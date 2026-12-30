// Where the city went out: the cinema «Модерн», later «Октябрь», and the wooden
// summer theatre of the «Аркадия» garden. All sizes are by eye from the dated photographs
// named below, scaled by the people in them, ±20 %. SOVIET.md tells what is disputed.
import {Solid} from './temples'
const {PI,sin,cos,atan2,hypot,round}=Math
const glass=0x2d3b45,pane=0x8fb0b8,white=0xf1eee4,shade=0xd9d3c4,iron=0x3c4347,stone=0x8d8579

// ---- The cinema. The frame starts at the west corner on Molodoy Gvardii: u runs east
// along the street, v into the block. The outline is that of the present map for all three
// forms, no plan of the older ones was seen. The street front is on the photographs, the
// court side is not.
const STREET=-PI/2
export const cinemaSources={
 modern:['https://pastvu.com/p/197398','https://pastvu.com/p/216143'],
 columns:['https://pastvu.com/p/929992','https://pastvu.com/p/612636'],
 ribbon:['https://pastvu.com/p/1147166','https://pastvu.com/p/1376960','https://pastvu.com/p/542083']
}
// Sawtooth or plain glass roof of the winter garden, on posts every `step` metres.
function garden(s,u,v,w,d,y,h){
 s.box(u,v,y,w,d,h*.45,pane,pane)
 s.roof(u,v,w,d,y+h*.45,h*.55,pane,0,0)
 const n=round(w/3)
 for(let i=0;i<=n;i++)for(const a of [-1,1]){
  const x=u-w/2+i*w/n
  s.box(x,v+a*d/2,y,.16,.16,h*.45,white)
  s.quad([x-.09,y+h*.45+.05,v+a*d/2],[x+.09,y+h*.45+.05,v+a*d/2],[x+.09,y+h+.05,v],[x-.09,y+h+.05,v],white)
 }
}
const forms={
 // Towers, a gable like a wave, a round window with a star. The photographs do not say
 // which way they look: the entrance is put west of the low wing because the turret on
 // its other end needs a free corner.
 modern(s){
  const wall=0xe0d3b8,trim=0xf5efdf,roof=0x47494a,m=18
  s.box(14.5,17,0,25,30,10,wall,roof)
  // The mansard over the hall, bulging, with a flat crown.
  const ring=[[10,11,13],[12.2,11.3,13.3],[14.6,9.8,11.6],[16.4,7,8.6],[17,4.6,6]]
  ring.forEach(([y,a,b],i)=>{
   const at=(p,q,h)=>[15+p,h,17.5+q]
   if(i){const [Y,A,B]=ring[i-1]
    for(const c of [-1,1]){s.quad(at(-A,c*B,Y),at(A,c*B,Y),at(a,c*b,y),at(-a,c*b,y),i%2?roof:0x55585a);s.quad(at(c*A,-B,Y),at(c*A,B,Y),at(c*a,b,y),at(c*a,-b,y),0x505355)}
   }
   if(i===4)s.quad(at(-a,-b,y),at(a,-b,y),at(a,b,y),at(-a,b,y),roof)
  })
  // Entrance: two pylons with vases, the gable with the name between them.
  s.box(m,1.1,0,9.4,1.8,9.6,wall,trim)
  for(const a of [-1,1]){
   s.box(m+a*5.9,.9,0,2.6,2,12.6,wall,trim);s.box(m+a*5.9,.9,12.6,3,2.3,.3,trim)
   s.lathe(m+a*5.9,.9,[[12.9,.35],[13.3,.4],[13.8,.95],[14.1,.9]],trim,8)
   s.pane(m+a*5.9,-.12,10,STREET,1.5,1.5,'o',.12,0xb8a078)
   for(const x of [-.35,0,.35])s.box(m+a*5.9+x,-.14,7.6,.13,.1,2.4,trim)
   s.pane(m+a*5.9,-.12,1.6,STREET,1.3,2.6,'r',.18,0x6f6650)
  }
  const wave=Array.from({length:13},(_,i)=>{const x=(i-6)/6;return [m+x*4.7,9.6+3.3*(.5+.5*cos(x*PI))+.5*Math.abs(x)**3]})
  wave.forEach(([x,y],i)=>{if(!i)return
   const [X,Y]=wave[i-1]
   s.quad([X,9.4,.2],[x,9.4,.2],[x,y,.2],[X,Y,.2],wall);s.quad([X,Y,.02],[x,y,.02],[x,y,1.4],[X,Y,1.4],trim)
   if(i>2&&i<12)s.quad([X,Y-1.7,.08],[x,y-1.7,.08],[x,y-.35,.08],[X,Y-.35,.08],0x7a6a4c)
  })
  s.pane(m,.2,11.5,STREET,.9,.9,'o',.16)
  s.pane(m,.2,4.5,STREET,6.2,5.2,'o',.35)
  // The star in the round window.
  for(let i=0;i<12;i++){const a=i*PI/6,b=a+.13,c=a-.13;s.tri([m+.5*cos(b),7.1+.5*sin(b),.03],[m+.5*cos(c),7.1+.5*sin(c),.03],[m+2.1*cos(a),7.1+2.1*sin(a),.03],trim)}
  s.pane(m,.2,0,STREET,2.6,3.9,'r',.2,0x4a3a2c);for(const a of [-1,1])s.pane(m+a*2.9,.2,.6,STREET,1.5,2.9,'r',.18)
  // West part in two storeys, its own gable and the big round tower with a cap.
  s.box(6.4,1.6,0,9.2,2.4,10,wall,trim)
  s.tri([2,10,.4],[10.8,10,.4],[6.4,13.2,.4],wall);s.pane(6.4,.35,10.4,STREET,1.5,1.2,'o',.2)
  s.row(6.4,.35,6,STREET,3,2.6,1.2,2.7,'r',.18);s.pane(6.4,.35,1.2,STREET,3,3,'r',.22);for(const a of [-1,1])s.pane(6.4+a*3.2,.35,1.2,STREET,1.1,3,'r',.16)
  for(const x of [-1.3,1.3])s.lathe(6.4+x,.15,[[5.6,.26],[8.6,.22]],trim,8)
  s.lathe(6.6,6.5,[[9.8,3.3],[17.2,3],[17.2,3.9],[17.6,3.9]],wall,16)
  s.lathe(6.6,6.5,[[17.6,3.9],[18.3,3.3],[20.4,2.5],[22,1.3],[22.8,.25],[24.6,.03]],roof,16)
  // Low wing with arched windows and the turret on the corner.
  s.box(38,17,0,22,30,6.4,wall,0x6d675c);s.box(37.5,2,6.4,21,.35,.9,trim)
  s.row(37.4,1.98,1.3,STREET,5,4,1.9,3.7,'r',.22)
  for(let i=0;i<6;i++)s.box(27.4+i*4,1.9,0,.7,.4,7.7,trim)
  s.lathe(51.4,3.7,[[0,3.6],[.8,3.6],[.8,3.4],[6.8,3.3],[6.8,3.6,trim],[7.1,3.6,trim],[7.1,3.05],[8.6,3.05],[8.6,3.35,trim],[8.9,3.35,trim]],wall,16)
  s.ring(51.4,3.7,7.4,3.02,8,0,1,.8,'',.1);for(const t of [STREET,STREET+.95,STREET-.95])s.pane(51.4+3.36*cos(t),3.7+3.36*sin(t),1.4,t,1.4,3.4,'r',.18)
  s.dome(51.4,3.7,8.9,3.1,2.9,roof,16);s.lathe(51.4,3.7,[[11.7,.35],[12.2,.5],[12.7,.12],[16.6,.03]],roof,8)
  s.box(51.4,19,0,5,25,6,wall,0x6d675c)
  garden(s,38,17,19,15,6.4,3.4)
 },
 // After the rebuilding of 1955 or 1956: one tall storey, two porticoes with square fluted
 // columns, a balustrade and a lantern with a flag over the west one.
 columns(s){
  const wall=0xe6d9b4,trim=0xf7f1e1,roof=0x7d6a5a,h=9
  s.box(27.5,17.5,0,54,30,h,wall,roof);s.box(27.5,2.4,h-.9,54.4,.5,.9,trim);s.box(27.5,2.4,h,54.6,.9,.3,trim)
  for(const m of [6.2,48.8]){
   s.box(m,1.6,0,10.6,3.2,.5,stone);s.box(m,1.5,h-1.5,10.6,2.9,1.5,trim)
   for(let i=0;i<4;i++){
    const x=m+(i-1.5)*2.9
    s.box(x,.7,.5,1.15,1.15,.5,trim);s.box(x,.7,1,.95,.95,h-3,trim);s.box(x,.7,h-2,1.25,1.25,.5,trim)
    for(const e of [-.24,0,.24])s.box(x+e,.21,1.3,.09,.04,h-3.9,shade)
   }
   s.roof(m,4.6,9,11,h,2.7,roof,0,0,trim,true)
   s.pane(m,-.92,h+.55,STREET,1.5,1,'o',.14,0xc9b98c)
   s.row(m,2.45,.5,STREET,3,2.9,1.8,5.6,'',.14,0x4d3b2c)
  }
  for(let i=0;i<6;i++){
   const x=14.6+i*5.15
   s.pane(x,2.45,1.1,STREET,3.7,6,'',.22)
   for(let j=-2;j<=2;j++)s.box(x+j*.62,2.32,1.1,.08,.05,6,trim)
   for(let j=1;j<6;j++)s.box(x,2.32,1.1+j,3.7,.05,.08,trim)
  }
  s.box(27.5,2.5,h+1.1,31.6,.34,.16,trim)
  for(let i=0;i<=40;i++)s.box(12+i*.775,2.5,h+.3,i%5?.16:.4,.3,.8,trim)
  s.lathe(6.2,8,[[h,2.9],[h+3,2.7],[h+3,3.1],[h+3.3,3.1],[h+3.3,2.1],[h+4.3,2.1]],trim,12)
  for(let i=0;i<8;i++){const a=(i+.5)*PI/4;s.box(6.2+1.5*cos(a),8+1.5*sin(a),h+4.3,.36,.36,3,trim)}
  s.lathe(6.2,8,[[h+4.3,.9],[h+7.3,.9]],glass,8);s.lathe(6.2,8,[[h+7.3,2],[h+7.6,2],[h+7.6,1.6],[h+8.5,.8],[h+8.8,.1],[h+12,.05]],trim,12)
  s.quad([6.2,h+10.7,8],[8.3,h+10.6,8.1],[8.3,h+11.9,8.1],[6.2,h+12,8],0xb23a2e)
  garden(s,30,18,30,15,h,3.6)
 },
 // The box of about 1970: a dark shop-window floor, a ribbon of folded glass, the ribbed
 // glass of the winter garden above and the blank hall at the east end.
 ribbon(s){
  const wall=0xefeee8,panel=0xdfe3df,dark=0x4b4f57,E=43
  s.box(E/2,18,0,E,29,4.4,glass,wall);for(let i=0;i<=14;i++)s.box(.3+i*3.05,3.4,0,.3,.3,4.4,white)
  s.box(E/2,1.7,0,E-2,3,.5,stone)
  s.box(E/2,16.8,4.4,E,32,1.2,wall);s.box(E/2,16.8,10.3,E,32,1.9,wall,0xb9b6ad)
  s.box(E/2,18.4,5.6,E-.4,28.6,4.7,pane)
  // Every other fold stands forward.
  const n=14,w=(E-3)/n
  for(let i=0;i<n;i++){
   const x=1.5+i*w,a=i%2?1.2:2.9,b=i%2?2.9:1.2
   s.quad([x,5.6,a],[x+w,5.6,b],[x+w,10.3,b],[x,10.3,a],i%2?0x5f7f8b:0x7fa0aa);s.box(x,a,5.6,.14,.14,4.7,white)
   s.quad([x,8.9,a-.03],[x+w,8.9,b-.03],[x+w,9,b-.03],[x,9,a-.03],white)
  }
  s.box(.75,3,5.6,1.5,4.4,4.7,wall);s.box(E-.75,3,5.6,1.5,4.4,4.7,wall)
  // Winter garden: a tall front of folded panes, the roof falls towards the court.
  const g=13,q=(E-6)/g
  for(let i=0;i<g;i++){
   const x=4+i*q,m=x+q/2
   for(const [p,r,e,f,k] of [[x,m,5,4.1,0x9fbcc2],[m,x+q,4.1,5,0x86a7af]]){
    s.quad([p,12.2,e],[r,12.2,f],[r,17.4,f],[p,17.4,e],k);s.quad([p,17.4,e],[r,17.4,f],[r,13.4,22],[p,13.4,22],k)
   }
   s.box(x,5,12.2,.2,.24,5.3,white);s.box(m,4.05,12.2,.14,.14,5.3,white)
   for(const y of [13.9,15.6])s.box(x+q/2,4.6,y,q,.08,.09,white)
  }
  s.box(4+g*q,5,12.2,.2,.24,5.3,white);s.box(22.5,22,12.2,g*q,.3,1.2,white)
  for(const x of [4,4+g*q])s.tri([x,12.2,5],[x,17.4,5],[x,13.4,22],pane),s.tri([x,12.2,5],[x,13.4,22],[x,12.2,22],pane)
  s.box(49,17,0,11.8,32,4.4,glass);s.box(49,17,4.4,12,32.4,1.5,dark);s.box(49,17,5.9,11.8,32,10.6,panel,0xb9b6ad)
  for(let i=0;i<5;i++)s.box(44.4+i*2.3,.95,5.9,.5,.5,10.9,white)
  for(let j=1;j<6;j++)s.box(54.92,17,5.9+j*1.75,.06,32,.06,0xc3c8c4)
  for(let j=0;j<14;j++)s.box(54.92,2.5+j*2.25,5.9,.06,.06,10.6,0xc3c8c4)
 }
}
export function cinema(form,a){
 const [x,z,X,Z]=a.slice(2,6),s=new Solid(x,z,atan2(Z-z,X-x))
 forms[form](s)
 return s
}

// ---- The theatre. It burned on 13 November 1976, so 1975 is the last year on the
// scale that has it. Place: Kalinina, 51 and the points of the photographs, they agree
// within some 30 m. Direction: the photographs from the east show the porch, the line
// follows the garden on the plan of 1942. Today's theatre stands on about the same spot.
export const arkadia={key:-410001,from:1899,to:1976,x:1523,z:-811,a:-.14,height:22.6,
 source:'https://pastvu.com/p/197405',pictures:['https://pastvu.com/p/197406','https://pastvu.com/p/467221','https://pastvu.com/p/1345160'],
 // u from, u to, half the width: the outline for the map, the trees and the check.
 outline:[[-42,-7,11.6],[-7,3.4,13.2]]}
export const lostAt=year=>[arkadia].filter(b=>year>=b.from&&year<b.to)
const place=(b,u,v)=>[b.x+u*cos(b.a)-v*sin(b.a),b.z+u*sin(b.a)+v*cos(b.a)]
export const lostLots=year=>lostAt(year).map(b=>{
 const [[a,m,w],[,e,q]]=b.outline
 return {key:b.key,a:[[a,-w],[m,-w],[m,-q],[e,-q],[e,q],[m,q],[m,w],[a,w]].flatMap(p=>place(b,...p).map(n=>round(n*10)/10)),h:11,kind:'lost',style:'arkadia'}
})
// The garden south of the theatre: outline and eight alleys from a round bed, read off the
// German plan of 1942. The same shape before and after is an assumption, so are the trees.
const HUB=[1531,-686]
export const lawn=[1457,-768,1561,-776,1590,-650,1586,-610,1500,-608,1464,-722]
export const alleys=[[1527,-772],[1562,-756],[1586,-664],[1574,-609],[1536,-609],[1502,-612],[1484,-680],[1470,-750]].map(p=>[...HUB,...p])
// The place in front of the porch, where the postcards show benches and a flower bed.
export const forecourt=[[1527,-772,1530,-790],[1530,-790,1548,-814]]
const off=([x,z,X,Z],u,v)=>{const k=Math.max(0,Math.min(1,((u-x)*(X-x)+(v-z)*(Z-z))/((X-x)**2+(Z-z)**2)));return hypot(u-x-k*(X-x),v-z-k*(Z-z))}
const inLawn=(x,z)=>{let on=false;for(let i=0,j=lawn.length-2;i<lawn.length;j=i,i+=2)if(lawn[i+1]>z!==lawn[j+1]>z&&x<(lawn[j]-lawn[i])*(z-lawn[i+1])/(lawn[j+1]-lawn[i+1])+lawn[i])on=!on;return on}
// [x, z, height] of every tree. Always the same list, the garden does not reshuffle.
export const parkTrees=(()=>{
 const out=[],noise=n=>{const s=sin(n*127.1)*43758.5453;return s-Math.floor(s)}
 for(let x=1456,i=1;x<1592;x+=9.5)for(let z=-776;z<-606;z+=9.5,i++){
  const u=x+noise(i)*6,v=z+noise(i+.5)*6
  if(inLawn(u,v)&&hypot(u-HUB[0],v-HUB[1])>13&&alleys.every(a=>off(a,u,v)>3.8))out.push([u,v,6+noise(i+.25)*5])
 }
 // A few by the theatre itself, clear of the porch.
 for(const [u,v] of [[13,22],[4,25],[-8,20],[-22,20],[-36,21],[2,-24],[-14,-20],[-30,-20],[22,-24]])out.push([...place(arkadia,u,v),7.5+noise(u)*2])
 return out
})()
export const parkOpen=year=>year>=1886&&year<1977
// The round bed in the middle and the one before the porch.
export function gardenBeds(k,year){
 if(!parkOpen(year))return
 for(const [x,z,r] of [[...HUB,5.5],...(year>=arkadia.from?[[...place(arkadia,17,0),5]]:[])]){
  k.part('c',x,.1,z,2*r,.3,2*r,0xb9ad97);k.part('c',x,.2,z,2*r-.8,.3,2*r-.8,0x5f8040)
  for(let i=0;i<26;i++){const a=i*2.4,d=(r-.8)*Math.sqrt((i+.5)/26);k.egg(x+d*cos(a),.42,z+d*sin(a),.62,.4,.62,[0xc94f4a,0xe3b04b,0xe9e2d0][i%3])}
 }
}
const wood=0xc9964f,pale=0xead5a4,deep=0x8f6233,blue=0x74a99f,tin=0x5b4a42,dark=0x3a2c22
export function summerTheatre(){
 const s=new Solid(arkadia.x,arkadia.z,arkadia.a)
 // A run of carved boards that hang from an edge between two points.
 const lace=([u,y,v],[U,Y,V],h=.42,k=pale)=>{
  const n=round(hypot(U-u,V-v)/.85)||1
  for(let i=0;i<n;i++){const f=t=>[u+(U-u)*t/n,y+(Y-y)*t/n,v+(V-v)*t/n],p=f(i),q=f(i+1),m=f(i+.5);s.tri(p,q,[m[0],m[1]-h,m[2]],k)}
 }
 const post=(u,v,y,h,r=.2)=>s.lathe(u,v,[[y,r*1.5],[y+h*.26,r*1.2],[y+h*.5,r*1.45,blue],[y+h*.74,r*.8],[y+h,r*1.6]],pale,5)
 // Balcony front: rail, boards, a carved edge under it.
 const front=(u,v,U,V,y)=>{
  const a=atan2(V-v,U-u),n=[-.06*sin(a),.06*cos(a)]
  for(const e of [-1,1])s.quad([u+e*n[0],y,v+e*n[1]],[U+e*n[0],y,V+e*n[1]],[U+e*n[0],y+1,V+e*n[1]],[u+e*n[0],y+1,v+e*n[1]],wood)
  s.quad([u-2*n[0],y+1,v-2*n[1]],[U-2*n[0],y+1,V-2*n[1]],[U+2*n[0],y+1,V+2*n[1]],[u+2*n[0],y+1,v+2*n[1]],pale)
  for(const e of [-1.3,1.3]){lace([u+e*n[0],y+.86,v+e*n[1]],[U+e*n[0],y+.86,V+e*n[1]],.55);lace([u+e*n[0],y,v+e*n[1]],[U+e*n[0],y,V+e*n[1]])}
 }
 const [y1,y2,top]=[4.2,7.5,10.4]
 // The hall: log walls, two open galleries on either side, a long roof with vents.
 s.box(-24.5,0,0,35,18,9.6,deep)
 for(const a of [-1,1]){
  for(const y of [y1,y2]){s.box(-24.5,a*10.2,y-.25,35,2.6,.25,deep);front(-42,a*11.4,-7,a*11.4,y)}
  for(let i=0;i<8;i++)for(const [y,h] of [[0,y1-.25],[y1,3.05],[y2,2.3]])post(-41.6+i*4.9,a*11.35,y,h,.17)
  s.row(-24.5,a*9.03,.3,a*PI/2,6,5.4,1.7,2.8,'',.12,dark,blue);s.row(-24.5,a*9.03,y1+.1,a*PI/2,6,5.4,1.5,2.4,'',.12,dark,blue)
  lace([-42,9.8,a*11.9],[-7,9.8,a*11.9],.5)
 }
 s.roof(-24.5,0,35.6,24,9.8,4.4,tin,3,0,wood);s.box(-24.5,0,13.7,20,2.2,1.3,wood,tin)
 for(let i=0;i<5;i++)s.lathe(-32.5+i*4,0,[[15,.16],[15.9,.16],[15.9,.34],[16.2,.05]],tin,6)
 s.pane(-42,0,.2,PI,2.6,3.4,'',.2,dark,blue)
 // Side pavilions at the far end, with a round shield in the gable.
 for(const a of [-1,1]){
  s.box(-37,a*10.6,0,5.6,2.2,10.2,wood);s.roof(-37,a*10.6,2.4,6,10.2,4.2,tin,0,0,pale,true)
  s.pane(-37,a*11.82,10.5,a*PI/2,2,2,'o',.3,blue,pale);s.row(-37,a*11.72,y1+.2,a*PI/2,2,2.2,1.3,2.2,'r',.15,dark,pale);s.pane(-37,a*11.72,.2,a*PI/2,2,3.1,'r',.2,dark,pale)
 }
 // The porch: three arches under zigzag gables, two galleries, a steep gable above.
 s.box(-2.6,0,0,9.6,13,.7,stone,wood);s.box(-6,0,.7,2,12.6,9.6,deep)
 for(const y of [y1,y2]){s.box(-2.6,0,y-.25,9.4,12.8,.25,deep);front(2.1,-6.4,2.1,6.4,y);for(const a of [-1,1])front(-5,a*6.4,2.1,a*6.4,y)}
 for(let i=0;i<4;i++)for(const [y,h] of [[.7,y1-.95],[y1,3.05],[y2,2.7]])post(2,-6.2+i*4.13,y,h,.24)
 for(let i=0;i<3;i++){
  const v=-4.13+i*4.13
  s.pane(-4.98,v,.8,0,2.2,2.9,'r',.2,dark,blue);s.pane(-4.98,v,y1+.1,0,1.9,2.6,'r',.18,dark,blue)
  for(const e of [-1,1]){s.quad([2.5,3.3,v+e*2.06],[2.5,4.8,v],[2.5,5.15,v],[2.5,3.65,v+e*2.06],pale);s.quad([2.1,3.65,v+e*2.06],[2.1,5.15,v],[2.55,5.15,v],[2.55,3.65,v+e*2.06],tin);lace([2.52,3.3,v+e*2.06],[2.52,4.8,v],.4,blue)}
 }
 s.box(-2.4,0,top-.2,10,13.4,.3,wood);lace([2.7,top-.2,-6.7],[2.7,top-.2,6.7],.6)
 s.roof(-3,0,11.4,14.4,top+.1,2.6,tin,0,3)
 s.roof(-2.2,0,10.6,7,top+.1,5,tin,0,0,wood)
 for(const e of [-1,1]){s.quad([3.2,top-.3,e*3.9],[3.2,top+5.1,0],[3.2,top+5.6,0],[3.2,top+.3,e*3.9],pale);lace([3.22,top-.2,e*3.8],[3.22,top+5.1,0],.5)}
 s.pane(3.12,0,top+.7,0,1.8,2.6,'o',.3,blue,pale);s.lathe(3.1,0,[[top+5.2,.16],[top+6,.22],[top+7.4,.02]],pale,6)
 // Stair towers on either side, open, each under a tall spire.
 for(const a of [-1,1]){
  const v=a*11,q=1.75
  s.lathe(0,v,[[0,3.3],[1,2.9]],stone,4,PI/4);s.box(0,v,.9,4.1,4.1,.2,pale)
  for(const [y,h] of [[1.1,y1-1.35],[y1,3.05],[y2,3.4]]){
   for(const e of [-1,1])for(const f of [-1,1])post(e*q,v+f*q,y,h,.24)
   if(y<y2)for(const e of [-1,1]){post(e*q,v,y,h,.15);post(0,v+e*q,y,h,.15)}
   for(const e of [-1,1]){front(-q,v+e*q,q,v+e*q,y);front(e*q,v-q,e*q,v+q,y)}
  }
  for(const y of [y1,y2])s.box(0,v,y-.25,4.3,4.3,.25,wood)
  // Braces under the top.
  for(const e of [-1,1])for(const [p,r] of [[y2+.9,10.8],[10.8,y2+.9]])s.quad([e*q,p,v-q],[e*q,r,v+q],[e*q,r+.16,v+q],[e*q,p+.16,v-q],wood)
  s.lathe(0,v,[[10.9,2.7],[10.9,3.5],[11.3,3.4],[12,1.9]],tin,4,PI/4);for(const e of [-1,1]){lace([e*2.45,11,v-2.45],[e*2.45,11,v+2.45],.45);lace([-2.45,11,v+e*2.45],[2.45,11,v+e*2.45],.45)}
  s.box(0,v,11.9,2.5,2.5,1.3,wood);s.lathe(0,v,[[13.2,2.5],[13.45,2.4],[14,1.15],[21.4,.16],[22.6,.02]],tin,4,PI/4)
  // Flights from the tower to the galleries of the porch.
  for(const [y,Y] of [[1.1,y1],[y1,y2]])for(const u of [-1.2,1.2]){
   const from=v-a*q,to=a*6.4
   s.quad([u,y-.25,from],[u,Y-.25,to],[u,Y+1,to],[u,y+1,from],wood);s.quad([u-.12,y+1,from],[u-.12,Y+1,to],[u+.12,Y+1,to],[u+.12,y+1,from],pale)
   lace([u*1.03,y-.25,from],[u*1.03,Y-.25,to]);if(u<0)s.quad([-1.2,y-.1,from],[1.2,y-.1,from],[1.2,Y-.1,to],[-1.2,Y-.1,to],deep)
  }
 }
 return s
}
