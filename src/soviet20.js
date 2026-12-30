// Buildings of the Soviet years with a look of their own: the house of the communal
// department, the teachers' institute, the club of the Kirov shipyard and the two summer
// cinemas by the Bratsky garden. Forms after the photographs named here and in dated.js,
// sizes by eye from storeys and people, about ±15 %, on the contours of the map.
import {Solid} from './temples'
import {sign} from './landmarks20'
const {PI,sin,cos,atan2,hypot,round}=Math,pastvu='https://pastvu.com/p/'
const glass=0x2d3b45,pane=0x8fa5ac,white=0xf0ece0,cream=0xe6dcc6,iron=0x4a5052,tin=0x8b8f8c,stone=0x7c7a72,wood=0x6a4a35,dark=0x34383a,red=0xa8362f
const south=PI/2,north=-PI/2,west=PI
// Windows in columns us along u on the wall v that looks at ±v, or the same along v.
const cols=(s,us,v,t,ys,w,h,border=.13,k=glass)=>{for(const u of us)for(const y of ys)t===0||t===PI?s.pane(v,u,y,t,w,h,'',border,k,white):s.pane(u,v,y,t,w,h,'',border,k,white)}
const span=(n,a,step)=>Array.from({length:n},(_,i)=>a+i*step)

// ---- Sovetskaya, 25. https://pastvu.com/p/2610931 (1984), 2610932 (1951), 2610924 (1935,
// still without plaster). u runs along Sovetskaya to the corner, -v along the side street.
export function communal(){
 const s=new Solid(1109,121,atan2(4,48)),ochre=0xc98d4d,g=4.4,f=3.35,top=g+5*f,floors=span(5,g+.85,f)
 for(const [y,h,k] of [[0,g,stone],[g,top-g,ochre]]){
  s.box(-26.1,-5.6,y,44.2,11.2,h,k,tin);s.box(-5.6,-15.6,y,11.2,23.2,h,k,tin);s.lathe(-4,-4,[[y,4],[y+h,4],[y+h,0]],k,7,0,PI/2)
 }
 // Belts over the shops, under the upper floor and along the edge.
 for(const [y,h,o] of [[g-.1,.4,.25],[g+4*f-.25,.4,.25],[top-.1,.45,.4],[top+.35,.75,.12]]){
  s.box(-26.1,o/2-.1,y,44.2,o+.2,h,cream);s.box(o/2-.1,-15.6,y,o+.2,23.2,h,cream);s.lathe(-4,-4,[[y,4],[y,4+o],[y+h,4+o],[y+h,3.7]],cream,7,0,PI/2)
 }
 for(const u of [-7.8,-2.9])s.box(u,0,top+1.1,1,.3,.5,cream);for(const v of [-7.8,-2.9])s.box(0,v,top+1.1,.3,1,.5,cream)
 // The corner: three windows and a round balcony on each floor.
 for(const [i,y] of floors.entries()){
  for(const d of [.3,PI/4,PI/2-.3])s.pane(-4+3.97*cos(d),-4+3.97*sin(d),y-.3,d,1.05,i<4?2.3:2,'',.12,glass,cream)
  if(i===4)continue
  const b=y-.75;s.lathe(-4,-4,[[b-.4,3.9],[b,5.15],[b+.12,5.15],[b+.12,3.9]],cream,7,.05,PI/2-.1)
  s.lathe(-4,-4,[[b+.9,5.15],[b+1.06,5.15],[b+1.06,4.95]],cream,7,.05,PI/2-.1)
  for(let j=0;j<=12;j++){const p=(e,y)=>{const d=.08+j*(PI/2-.16)/12+e;return [-4+5.08*cos(d),y,-4+5.08*sin(d)]};s.quad(p(-.02,b+.1),p(.02,b+.1),p(.02,b+.95),p(-.02,b+.95),cream)}
 }
 s.pane(-4+3.97*cos(PI/4),-4+3.97*sin(PI/4),0,PI/4,2.4,3,'',.2,dark,0x9b988c)
 for(const a of [-4.15,-8.05]){s.box(a,.05,g,.55,.35,top-g,cream);s.box(.05,a,g,.35,.55,top-g,cream)}
 cols(s,[-6.1,-9.6],.02,south,floors,1.5,1.95,.12);cols(s,[-6.1,-9.6],.02,0,floors,1.5,1.95,.12)
 // The stairs: a half round shaft of glass, higher than the roof.
 for(const [u,v,d] of [[-12.8,0,0],[0,-13,north]]){
  s.lathe(u,v,[[g,1.6],[24.2,1.6],[24.2,0]],cream,8,d,PI);s.box(u-(d?.9:0),v-(d?0:.9),g,d?1.8:3.2,d?3.2:1.8,24.2-g,cream)
  for(let i=1;i<7;i++){const t=d+i*PI/8,r=1.6;for(const y of span(3,g+1.1,5.9))s.pane(u+(r-.06)*cos(t),v+(r-.06)*sin(t),y,t,.5,5.55,'',0,0x4d6168)}
  s.pane(u+1.5*(d?1:0),v+1.5*(d?0:1),.1,d?0:south,1.4,2.7,'',.2,wood,cream)
 }
 const row=span(11,-46.3,3.1)
 cols(s,row,.02,south,floors,1.35,1.95,.12);cols(s,[-17.2,-20.8,-24.4],.02,0,floors,1.35,1.95,.12)
 cols(s,row.concat(-9),.02,south,[1],2,2.6,.15);cols(s,[-7.6,-17.2,-20.8,-24.4],.02,0,[1],2,2.6,.15)
 for(const i of [1,4,6,9]){
  const u=row[i];for(const y of floors.slice(0,4)){s.box(u,.5,y-.95,2,.95,.2,cream);s.quad([u-1,y-.75,.95],[u+1,y-.75,.95],[u+1,y+.2,.95],[u-1,y+.2,.95],cream);for(const e of [-1,1])s.quad([u+e,y-.75,0],[u+e,y-.75,.95],[u+e,y+.2,.95],[u+e,y+.2,0],cream)}
  s.box(u,0,top+1.1,5,.35,1.2,cream);for(const e of [-1.3,0,1.3])s.pane(u+e,.13,top+1.3,south,.7,.7,'o',0,dark)
  for(const e of [-1.55,1.55])s.box(u+e,.08,g,.4,.3,top-g,cream)
 }
 cols(s,span(7,-44,5),-11.22,north,[1.2,...floors],1.3,1.8,0);cols(s,[-14,-17.5,-21,-24.5],-11.22,west,[1.2,...floors],1.3,1.8,0)
 return s
}

// ---- The teachers' institute, now the main building of the university.
// https://pastvu.com/p/1790559 from the south-west, 1790552 the front before the plaster.
// u goes north along the front, v into the yard. The house to the left of it on the
// first picture is of 1961 in the register, so the picture is not of 1946-1950.
export function institute(form,plan){
 const s=new Solid(1644,-3059,atan2(-78,8)),wall=0xeae6da,roof=0x93534b,H=15,ys=span(4,1.5,3.5),L=78.4
 s.outline(plan,0,H,wall)
 const cover=(u,v,l,d,h,a,across)=>s.roof(u,v,l,d,H+.05,h,roof,a,a,roof,across)
 cover(L/2,9.1,L+1,19.2,2.6,9.4);cover(38.6,30,35.5,18.2,2.2,6,true);cover(72,24,29,13.6,2,3,true);cover(5.9,24,28,13,2,3,true)
 cover(79,36.7,27,14.8,2,6.5);cover(-.7,35.4,27.6,17,2,6.5)
 const side=(u,v,U,V)=>{const l=hypot(U-u,V-v);s.box((u+U)/2,(v+V)/2,H-.45,U===u?.7:l+.7,V===v?.7:l+.7,.5,white);s.box((u+U)/2,(v+V)/2,0,U===u?.7:l+.3,V===v?.3:l+.3,.95,0xbdb8aa)}
 side(0,0,L,0);side(0,0,0,27);side(L,0,L,29)
 // Shallow piers between the nineteen windows, the gable over the middle.
 const x=span(19,L/2-9*3.98,3.98);cols(s,x,-.02,north,ys,1.6,2.25)
 for(let i=0;i<=19;i++)s.box(x[0]-1.99+i*3.98,-.05,.95,.55,.3,H-1.4,white)
 const a=L/2-13.5,b=L/2+13.5,m=L/2,t=H+1.9
 s.tri([a,H,-.3],[b,H,-.3],[m,t,-.3],wall);for(const [p,e] of [[a,-1],[b,1]]){s.quad([p+e*.5,H,-.6],[m,t+.12,-.6],[m,t+.12,5.5],[p+e*.5,H,5.5],roof);s.quad([p+e*.5,H-.1,-.62],[m,t,-.62],[m,t+.3,-.62],[p+e*.5,H+.2,-.62],white)}
 for(const e of [-3.98,0,3.98])s.pane(m+e,-.12,.4,north,1.9,3.2,'',.2,wood,white);s.box(m,-1,0,13,1.4,.4,0xbdb8aa)
 // The southern wing: eight windows, then the block at its end.
 cols(s,span(8,2.2,3.25),-.2,west,ys,1.5,2.2);cols(s,[30.5,33.8,37.1,40.4],-14.25,west,ys,1.5,2.2)
 cols(s,span(7,2.5,3.6),L+.03,0,ys,1.5,2.2,0);cols(s,[32,35.4,38.8,42],91.85,0,ys,1.5,2.2,0)
 cols(s,span(4,17,4.1).concat(span(4,50.5,4.1)),18.33,south,ys,1.5,2.2,0);cols(s,span(4,33,4),47.4,south,ys,1.5,2.2,0)
 cols(s,span(6,-10.5,4),44,south,ys,1.5,2.2,0);cols(s,span(6,69,4),43.75,south,ys,1.5,2.2,0)
 // The glazed look-out with a terrace on its roof.
 const [u,v]=[9.8,17.1],q=PI/8
 s.lathe(u,v,[[H,4.1],[H+2.2,4.1],[H+2.2,3.7],[H+4.9,3.7],[H+4.9,4.1],[H+5.2,4.1],[H+5.2,0]],white,8,q);s.ring(u,v,H+2.6,3.72,8,q,2.1,1.7,'',0,glass)
 s.lathe(u,v,[[H+6.2,3.95],[H+6.28,3.95]],iron,8,q);for(let i=0;i<16;i++){const d=q+i*q,r=i%2?3.95*cos(q):3.95;s.box(u+r*cos(d),v+r*sin(d),H+5.2,.07,.07,1.05,iron)}
 s.box(u-3.4,v-1.6,H+5.2,.1,.1,4.6,iron)
 for(const [p,r] of [[2.5,6],[6,11.5],[31,8],[60,8]])s.lathe(p,r,[[H+1,.35],[H+3,.35],[H+3,.65],[H+3.6,.65],[H+3.6,0]],iron,7)
 return s
}

// ---- The club of the shipyard, https://pastvu.com/p/2236033 (1975). The front looks at
// +v, across the tram line. The glazed hall stands in front of five tall bays.
export function club(){
 const s=new Solid(5990,-750,-.17),wall=0xefece4,H=11.8,front=10.5,ys=[1.4,5,8.5],P=5.7,rail=0x9aa0a0
 const box=(a,b,c,d,h,k,top)=>s.box((a+b)/2,(c+d)/2,0,b-a,d-c,h,k,top)
 box(-25.4,25.4,-6,front,H,wall,tin);box(-25.4,-13,-36,-6,H,wall,tin);box(6.2,25.4,-40.4,-6,H,wall,tin);box(-13,6.2,-24.8,-6,9.5,0xd6d2c8,tin)
 s.roof(0,2.2,51.8,17.6,H,3.2,tin,8.5,8.5);s.roof(-19.2,-18,38,13.4,H,2.6,tin,6,3,tin,true);s.roof(15.8,-20,42,20,H,3,tin,9,3,tin,true)
 s.box(0,front+.1,H-.35,51.4,.7,.35,white);s.box(25.45,-15,H-.35,.6,51,.35,white);s.box(-25.45,-12.8,H-.35,.6,46.6,.35,white)
 // Wings.
 for(const e of [-1,1])cols(s,[e*16.6,e*20.2],front+.02,south,ys,1.9,2.2)
 cols(s,[6,1,-4,-11,-18,-25,-32],25.42,0,ys,1.8,2.2);cols(s,[6,1,-4,-11,-18,-25,-32],-25.42,west,ys,1.8,2.2,0)
 cols(s,[9,13,17,21],-40.42,north,ys,1.8,2.2,0);cols(s,[-22,-17],-36.02,north,ys,1.8,2.2,0)
 // The middle part: piers, a blank top with a carved emblem, loggias behind.
 const w=15,z=front+1.6
 s.box(0,front+.8,10.6,2*w,1.6,3.9,wall);for(const e of [-1,1])s.box(e*(w-.2),front+.8,0,.4,1.6,10.6,wall)
 for(let i=0;i<=5;i++)s.box(-w+.6+i*(2*w-1.2)/5,front+.9,4,1.2,1.5,6.6,wall)
 for(let i=0;i<5;i++){
  const u=(i-2)*P
  s.quad([u-2.3,4,front+.05],[u+2.3,4,front+.05],[u+2.3,10.6,front+.05],[u-2.3,10.6,front+.05],i%2?0x4a4d4c:0xb9b5aa);s.pane(u,front+.06,4.6,south,1.8,1.9,'',.12,glass,white);s.box(u,front+.8,6.6,4.6,1.6,.4,wall)
  if(i%2){s.pane(u,front+.06,7.2,south,2.2,2.4,'',.12,glass,white);for(const y of [7.45,7.9])s.box(u,z-.1,y,4.6,.07,.07,iron)}
  else{
   s.box(u,z-.2,7,4.6,.1,3.6,red);const y=8.9,q=(a,b,c,d)=>s.quad(...[a,b,c,d].map(([p,r])=>[u+p,y+r,z-.13]),white)
   if(i===2){q([-.5,-.9],[.45,-1.1],[.6,-.2],[-.35,-.1]);q([-.65,-.1],[.6,-.2],[.55,.8],[-.55,.85]);q([-.55,.85],[.55,.8],[.2,1.25],[-.3,1.25])}
   else{
    for(let j=0;j<7;j++){const g=t=>[[.95*cos(t),.35+.95*sin(t)],[.75*cos(t)-.08*sin(t*.5),.35+.75*sin(t)]],t=-2.3+j*.6,[A,B]=g(t),[C,D]=g(t+.6);q(A,C,D,B)}
    q([-.62,.8],[-.42,.98],[.75,-.55],[.55,-.72]);q([-1.05,.55],[-.45,1.35],[-.1,1.05],[-.7,.3]);q([-.85,-.65],[-.6,-.42],[-.4,-.62],[-.65,-.85]);q([-.9,-1.45],[.9,-1],[.95,-1.1],[-.85,-1.6])
   }
  }
 }
 // A banner in folds: scroll, sheet, swag and knot, darker folds on it.
 const bronze=0x5d5348,fold=0x453d36,at=([u,y],o)=>[u,12.4+y,z+o]
 for(const a of [[-2.6,.45,-1.5,.7,-1.3,-.8,-2.2,-1.1],[-1.5,.7,1.9,1,1.6,-.3,-1.3,-.8],[-.2,-.5,1.6,-.3,1.1,-.95,.3,-1],[1.9,1.1,2.6,1.2,2.6,-.2,1.6,-.3]])s.quad(...[0,2,4,6].map(i=>at([a[i],a[i+1]],.06)),bronze)
 for(const [a,b,c,d] of [[-1.4,.5,.6,-.6],[-.4,.75,1.2,-.35],[.8,.85,1.7,0],[-2.4,.2,-1.6,-.7]])s.quad(at([a,b],.1),at([a+.22,b+.03],.1),at([c+.2,d],.1),at([c,d-.05],.1),fold)
 // The hall of glass under a flat canopy, a railing on top.
 const l=17.2,c=17.3
 s.box(0,(front+c)/2,3.6,2*l+1,c-front+.8,.45,white);s.box(0,(front+c)/2,0,2*l,c-front,.3,0xb9b5aa)
 s.quad([-l,.3,c],[l,.3,c],[l,3.6,c],[-l,3.6,c],pane);for(const e of [-1,1])s.quad([e*l,.3,front],[e*l,.3,c],[e*l,3.6,c],[e*l,3.6,front],pane)
 for(let i=0;i<=18;i++)s.box(-l+i*l/9,c,.3,.1,.14,3.3,dark);for(const e of [-1,1])for(let i=1;i<4;i++)s.box(e*l,front+i*1.8,.3,.14,.1,3.3,dark);s.box(0,c,2.75,2*l,.14,.08,dark)
 s.pane(-5.7,c,.3,south,1.8,2.3,'',.1,dark,white)
 for(const y of [4.35,4.65,4.95]){s.box(0,c+.2,y,2*l+.6,.05,.05,rail);for(const e of [-1,1])s.box(e*(l+.3),(front+c)/2+.8,y,.05,c-front-1.4,.05,rail)}
 for(let i=0;i<=12;i++)s.box(-l-.3+i*(2*l+.6)/12,c+.2,4.05,.06,.06,.95,rail)
 s.lathe(15,-2,[[14,.5],[16,.5],[16,1.1],[17,1.1],[17,0]],0xa9adab,8)
 return s
}

// ---- The summer cinema opposite the Bratsky garden. Its concave front closed the bay
// between the governor's house and the next one, the «Atrium» of today repeats the curve.
// https://pastvu.com/p/962754, 929989 (1958), 215404.
const oval=[463,-23.5],arc=.835
function october(){
 const s=new Solid(...oval),R=22.5,B=25.5,h=4.4,wall=0xd9bd93,n=6,gate=.155,step=(arc-gate)/n,at=(r,t,y)=>[r*cos(t),y,r*sin(t)]
 for(const e of [-1,1]){
  for(let i=0;i<n;i++){
   const a=e*(gate+i*step),b=e*(gate+(i+1)*step),m=(a+b)/2
   for(const [r,y,q,Y,k] of [[R,0,R,h,wall],[B,0,B,h,wall],[R-.35,h,B,h,white],[R-.35,h-.55,R-.35,h,white],[R,h-.55,R-.35,h-.55,white],[R-.08,0,R-.08,.5,0xb7a88f]])s.quad(at(r,a,y),at(r,b,y),at(q,b,Y),at(q,a,Y),k)
   s.pane((R*cos(step/2)-.02)*cos(m),(R*cos(step/2)-.02)*sin(m),.5,m+PI,1.45,2.7,'r',.18,i===2?0x6b5a47:0x7c8a86,white)
  }
  for(let i=0;i<=n;i++){
   const t=e*(gate+i*step+(i?0:.02)),[u,,v]=at(R-.05,t,0),o=.012
   s.quad(at(R-.16,t-o,0),at(R-.16,t+o,0),at(R-.16,t+o,h-.55),at(R-.16,t-o,h-.55),white);s.lathe(u,v,[[h,.25],[h+.25,.12],[h+.45,.32],[h+.75,.36]],white,6)
  }
  s.quad(at(R,e*arc,0),at(B,e*arc,0),at(B,e*arc,h),at(R,e*arc,h),wall)
 }
 // The gate with its half round top.
 const u=R-.8,c=u+2.2
 for(const e of [-1,1]){s.box(c,e*2.6,0,4.4,1.8,6.4,wall);for(const o of [-.6,.6])s.box(u-.1,e*2.6+o,.4,.3,.45,5.4,white)}
 s.box(c,0,3.9,4.2,3.6,2.5,wall);s.box(c+.9,0,0,.2,3.6,3.9,dark);s.box(c,0,6,5,7.6,.55,white);s.box(u-.05,0,3.7,.12,3,2.1,0x4b5a6b)
 const k=12,p=(i,r,x)=>[x,6.55+r*sin(i*PI/k),r*cos(i*PI/k)]
 for(let i=0;i<k;i++){
  for(const x of [u+.2,u+4]){s.tri([x,6.55,0],p(i,2.5,x),p(i+1,2.5,x),wall);s.quad(p(i,2.1,x-.05),p(i+1,2.1,x-.05),p(i+1,2.7,x-.05),p(i,2.7,x-.05),white)}
  s.quad(p(i,2.7,u+.15),p(i+1,2.7,u+.15),p(i+1,2.7,u+4),p(i,2.7,u+4),tin)
 }
 s.pane(u+.12,0,6.75,west,1.3,1.7,'g',.12,red,white)
 for(const [i,l] of [...'ОКТЯБРЬ'].entries()){const t=PI-(i+.9)*PI/7.8;sign(s,l,u+.2,3.1*cos(t)-.22,0,1,6.75+3*sin(t),.95,red)}
 for(const [i,l] of [...'КИНО'].entries())for(const e of [-1,1]){const t=e<0?-.62+i*.13:.23+i*.13,[x,,z]=at(R,t,0);sign(s,l,x,z,-sin(t),cos(t),h+.1,.9,white)}
 yard(s,28,59,-19,19)
 return s
}
// Seats and screen behind the front are unknown: a paved yard and its fence.
function yard(s,u,U,a,b){
 s.box((u+U)/2,(a+b)/2,0,U-u,b-a,.06,0xb9ad98)
 for(const v of [a,b])s.box((u+U)/2,v,0,U-u,.3,3.2,cream);s.box(U,(a+b)/2,0,.3,b-a,3.2,cream)
}
// «Космос» of 1967, https://pastvu.com/p/1345153 (1968), 1376925 (1976), 670304 (1982).
function kosmos(){
 const s=new Solid(484,-22),n=9,w=4.75,W=n*w/2,bow=v=>1.1*(v/W)**2,wall=0xf1e9d8,sky=0x9ab8c0
 const p=(v,y,u=0)=>[bow(v)+u,y,v],strip=(a,b,u,y,U,Y,k)=>s.quad(p(a,y,u),p(b,y,u),p(b,Y,U),p(a,Y,U),k)
 for(let i=0;i<n;i++){
  const a=-W+i*w,b=a+w
  strip(a,b,-1,8.7,-1,10.1,wall);strip(a,b,-1,8.7,11,8.7,wall);strip(a,b,-1,10.1,11,10.1,tin);strip(a,b,11,0,11,10.1,wall)
  strip(a,b,0,4.6,0,4.85,wall);strip(a,b,0,4.6,11,4.6,0xcfc4ae)
  strip(a,b,.6,4.85,.6,8.7,i>6?0x7d3a36:sky);for(let j=1;j<9;j++)strip(a+j*w/9-.09,a+j*w/9+.09,.1,4.85,.1,8.7,wall)
  strip(a,b,3.2,0,3.2,4.6,0x51626a);for(const t of [0,1/3,2/3])strip(a+t*w-.05,a+t*w+.05,3.15,0,3.15,4.6,white)
 }
 for(let i=0;i<=n;i++){const v=-W+i*w,q=v*1.035;for(const e of [-.27,.27])s.quad(p(v+e,0,-.35),p(v+e,0,.6),p(q+e,8.7,.6),p(q+e,8.7,-.65),wall);s.quad(p(v-.27,0,-.35),p(v+.27,0,-.35),p(q+.27,8.7,-.65),p(q-.27,8.7,-.65),wall)}
 for(const e of [-1,1]){
  s.quad(p(e*W,0,0),p(e*W,0,11),p(e*W,8.7,11),p(e*W,8.7,0),wall);s.quad(p(e*W,8.7,-1),p(e*W,8.7,11),p(e*W,10.1,11),p(e*W,10.1,-1),wall)
  // The stairs to the upper tier behind the glass line.
  s.quad([1.9,.1,e*(W-9)],[1.9,1,e*(W-9)],[2.4,5,e*W],[2.4,3.6,e*W],white)
 }
 s.box(3,0,0,.5,3.4,2.7,white);s.box(2.7,0,0,.1,2.8,2.4,dark)
 // The name on a frame over the roof.
 const y=11.4,u=-.2
 for(let i=0;i<=n;i++)s.box(bow(-W+i*w)*.8+u,(-W+i*w)*.97,10.1,.1,.1,y-10.1,white);s.box(u+.2,0,y-.12,.12,2*W*.97,.12,white)
 for(const [i,l] of [...'КОСМОС'].entries()){const v=-13.6+i*4.6;sign(s,l,u,v,0,1,y+.15,1.75,white);if(i<5)s.quad([u,y+.2,v+1.1],[u,y+.38,v+1.1],[u,y+1.75,v+4.5],[u,y+1.57,v+4.5],white)}
 sign(s,'КИНО',u,-20.3,0,1,y+.2,.9,white);sign(s,'ТЕАТР',u,15.3,0,1,y+.2,.9,white)
 // A low wall of rough stone with flower beds, the gate in the middle.
 for(const [a,b] of [[-17.5,-6.5],[0,17]]){const m=(a+b)/2;s.box(-3.4,m,0,.5,b-a,.75,0xb3a48b);s.box(-3.4,m,.75,1,b-a,.4,white,0x6f8d4b)}
 for(let i=0;i<8;i++)s.box(-3.4,-6.2+i*.8,0,.06,.06,1.2,white);s.box(-3.4,-3.3,1.1,.06,6,.06,white)
 yard(s,11,38,-W+.2,W-.2)
 return s
}
const curve=Array.from({length:9},(_,i)=>(i/4-1)*arc).flatMap(t=>[oval[0]+22.1*cos(t),oval[1]+22.1*sin(t)])
const togda='https://bloknot-astrakhan.ru/news/astrakhan-togda-i-seychas-letniy-kinoteatr-modern-1552254'
const list=[
 {key:-410021,from:1958,to:1967,x:485,z:-23.5,h:6,a:[...curve,522,-4.5,522,-42.5],make:october,source:togda,look:['962754','929989','215404'].map(n=>pastvu+n),guess:'the first year: open since 1924, called «Октябрь» from 1951, but this front is on photographs of 1958 at the earliest; the yard behind, the colours, all sizes'},
 {key:-410022,from:1967,to:2004,x:490,z:-22,h:10,a:[483.5,-43.5,522,-43.5,522,-.5,483.5,-.5],make:kosmos,source:'https://andreas-praefcke.de/carthalia/russia/rus_astrakhan_kosmos.htm',look:['1345153','1376925','670304'].map(n=>pastvu+n),guess:'the last year: taken down "in the first half of the 2000s"; the sides and the yard, place within some 5 m, all sizes'}
]
export const cinemasAt=year=>list.filter(b=>year>=b.from&&year<b.to)
export const cinemaLots=year=>cinemasAt(year).map(({key,a,h})=>({key,a:a.map(n=>round(n*10)/10),h,kind:'lost',style:'cinema20'}))
