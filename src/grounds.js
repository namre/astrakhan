// Squares and water of the present city: the mound with the ponds round the opera
// house. Plan from OpenStreetMap (ODbL): stairs, fountains and the paths that frame
// the ponds. Heights, slopes, colours and every tree are by eye from photographs.
import {Solid,operaFrame,sizes} from './temples'
import {stadium,earlyStadium,oldLake,lakeSwans} from './landmarks20'
import {childhoodGrounds} from './childhood'
const {PI,sin,cos,max,hypot}=Math
const grass=0x8ea850,paving=0xcdbfa6,stone=0xb9a88c,water=0x4f9fae,foam=0xe9f3f2,rim=0xe3dccb,willow=0x9db455,iron=0x2c3235
// The mound is a flat top with a slope to each side, in the frame of the house:
// u to the south stairs, v to the west. The slopes to the park stop at the fence.
const rise=-sizes[3093].ground,from=2011
const crown={n:-142,s:79,e:-50,w:52},foot={n:-178,s:103,e:-64,w:60}
const [ox,oz,oa]=operaFrame,frame=(x,z)=>[(x-ox)*cos(oa)+(z-oz)*sin(oa),(z-oz)*cos(oa)-(x-ox)*sin(oa)]
// Height of the ground above the level city, 0 elsewhere.
export function hillAt(year,x,z){
 if(year<from)return 0
 const [u,v]=frame(x,z),out=max((crown.n-u)/(crown.n-foot.n),(u-crown.s)/(foot.s-crown.s),(crown.e-v)/(crown.e-foot.e),(v-crown.w)/(foot.w-crown.w),0)
 return out<1?rise*(1-out):0
}
function basin(s,u,v,r,q,y,jet){
 const at=(k,i,h)=>[u+r*k*cos(i*PI/9),h,v+q*k*sin(i*PI/9)]
 for(let i=0;i<18;i++){
  s.tri([u,y+.22,v],at(.95,i,y+.22),at(.95,i+1,y+.22),water)
  s.quad(at(.95,i,y+.5),at(.95,i+1,y+.5),at(1,i+1,y+.5),at(1,i,y+.5),rim)
  s.quad(at(1,i,y),at(1,i+1,y),at(1,i+1,y+.5),at(1,i,y+.5),rim)
 }
 for(const [a,b,w,h] of jet){
  s.lathe(a,b,[[y+.2,w],[y+.55,w],[y+.55,w-.4]],rim,12)
  s.lathe(a,b,[[y+.5,.7],[y+h*.7,.5],[y+h,0]],foam,5)
 }
}
export function flight(s,a,b,y,Y,v,w,n){
 // Broad steps from u=a at the height y to u=b at Y, with a parapet on both sides.
 for(let i=0;i<n;i++){
  const p=a+(b-a)*i/n,q=a+(b-a)*(i+1)/n,h=y+(Y-y)*(i+1)/n
  s.quad([p,y+(Y-y)*i/n,v-w/2],[p,y+(Y-y)*i/n,v+w/2],[p,h,v+w/2],[p,h,v-w/2],stone)
  s.quad([p,h,v-w/2],[p,h,v+w/2],[q,h,v+w/2],[q,h,v-w/2],paving)
 }
 for(const o of [-w/2-.5,w/2+.5]){
  const f=(u,h,d)=>[u,h,v+o+d]
  s.quad(f(a,y+1,-.5),f(b,Y+1,-.5),f(b,Y+1,.5),f(a,y+1,.5),rim)
  for(const d of [-.5,.5])s.quad(f(a,y,d),f(b,Y,d),f(b,Y+1,d),f(a,y+1,d),stone)
  s.quad(f(a,0,-.5),f(a,0,.5),f(a,y+1,.5),f(a,y+1,-.5),stone)
 }
}
export function shrub(s,u,v,y,h,k=willow){s.lathe(u,v,[[y,.12],[y+h*.3,.12]],0x6a5136,4);s.lathe(u,v,[[y+h*.22,h*.2],[y+h*.55,h*.42],[y+h,0]],k,6,u)}
export function lamp(s,u,v,y,h=4){s.lathe(u,v,[[y,.13],[y+h-.4,.07]],iron,4);s.lathe(u,v,[[y+h-.45,.1],[y+h-.15,.32],[y+h+.2,0]],0xf7f3e4,6)}
function operaSquare(){
 const s=new Solid(ox,oz,oa),c=crown,f=foot,top=[[c.n,c.e],[c.s,c.e],[c.s,c.w],[c.n,c.w]],low=[[f.n,f.e],[f.s,f.e],[f.s,f.w],[f.n,f.w]]
 const y=rise
 for(let i=0;i<4;i++){const j=(i+1)%4;s.quad([low[i][0],0,low[i][1]],[low[j][0],0,low[j][1]],[top[j][0],y,top[j][1]],[top[i][0],y,top[i][1]],grass)}
 s.quad(...top.map(([u,v])=>[u,y,v]),paving)
 // Lawns on the crown, clear of the house and of the walk round the ponds.
 for(const [a,b,p,q] of [[c.n,-128,14,c.w],[c.n,-128,c.e,-16],[4,c.s-2,34,c.w],[34,c.s-2,18,34],[4,c.s-2,c.e,-35],[42,c.s-2,-35,-19]])
  s.quad([a,y+.05,p],[b,y+.05,p],[b,y+.05,q],[a,y+.05,q],grass)
 basin(s,-105,28,14,17,y,[[-100.4,29.2,4.6,6]]);basin(s,-104.5,-30,14,17,y,[[-99.5,-33.5,4.6,6]])
 basin(s,-132.7,-2.6,4.4,4.4,y,[[-132.7,-2.6,1.2,4]])
 flight(s,f.n,c.n,0,y,5.1,4,14);flight(s,f.n,c.n,0,y,-8.2,4,14);flight(s,f.s,c.s,0,y,1,13,18)
 const slope=(u,v)=>hillAt(from,ox+u*cos(oa)-v*sin(oa),oz+u*sin(oa)+v*cos(oa))
 for(let i=0;i<13;i++){
  const u=-128+i*17
  for(const [v,k] of [[55,1],[-55,2]])shrub(s,u+3*sin(i*7+k),v+2*sin(i*3+k),slope(u,v)-.3,5+1.4*sin(i*5+k))
 }
 for(const v of [-22,-14,16,24])for(const u of [84,91])shrub(s,u,v,slope(u,v)-.3,4+sin(u+v))
 for(const v of [-9.5,11.5])for(const u of [82,100])lamp(s,u,v,slope(u,v))
 for(let u=-138;u<=-82;u+=14)for(const v of [9.6,-12])lamp(s,u,v,y)
 return s
}
// The Volga embankment opened on 1 May 2009, from the Commercial bridge to the south.
// Edge from OpenStreetMap: [x, z, width kept free of streets and houses, at most 15 m].
// Granite wall, railing, walk, lawn with benches and lamps are named by the sources
// of research/after-1991, the spacing, the profile and the trees are not.
export const quayLine=[[92,-650,15],[67,-627,15],[41,-605,15],[16,-583,15],[-2,-576,15],[-12,-563,14],[-43,-528,12],[-74,-500,12],[-105,-471,11.5],[-137,-443,11.5],[-162,-422,15],[-195,-395,15],[-227,-369,15],[-260,-343,15],[-292,-317,15],[-325,-291,15],[-358,-265,15],[-390,-238,15],[-423,-212,15],[-456,-186,15],[-491,-163,15],[-527,-140,15],[-563,-117,15],[-599,-94,15],[-634,-70,15],[-663,-51,15],[-691,-32,15],[-720,-13,15],[-749,6,15],[-776,21,15],[-804,36,15],[-831,52,15],[-861,65,15],[-900,82,15],[-923,93,15],[-956,118,15],[-989,143,15],[-1021,168,15],[-1054,194,15],[-1087,219,15],[-1119,244,15],[-1152,269,15]]
const granite=0xb98a7d,plinth=0xa9685c,bronze=0x3f4440,bench=0x8a6a48,lawn=0x7fa04a
const inward=quayLine.map((p,i)=>{const a=quayLine[Math.max(0,i-1)],b=quayLine[Math.min(quayLine.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return [(b[1]-a[1])/l,(a[0]-b[0])/l]})
// The scene of Kosa has its own railing, lamps and gardens here in the present year.
const staged=(i,year)=>year===2026&&i>=7&&i<12
function promenade(first,last,year){
 const [ax,az]=quayLine[first],s=new Solid(ax,az),P=(i,d,h)=>{const [x,z]=quayLine[i],[u,v]=inward[i];return [x-ax+u*d,h,z-az+v*d]}
 for(let i=first;i<last;i++){
  if(staged(i,year))continue
  const j=i+1,w=quayLine[i][2],W=quayLine[j][2],band=(d,e,D,E,h,k)=>s.quad(P(i,d,h),P(j,D,h),P(j,E,h),P(i,e,h),k)
  band(0,w,0,W,.012,paving);band(6,9.5,6,9.5,.03,lawn)
  // The wall drops into the river in front of the walk.
  s.quad(P(i,-.25,-.1),P(j,-.25,-.1),P(j,-.25,.5),P(i,-.25,.5),granite);band(-.25,.35,-.25,.35,.5,granite)
  s.quad(P(i,.35,0),P(j,.35,0),P(j,.35,.5),P(i,.35,.5),granite)
  for(const h of [.75,1.08])s.quad(P(i,.05,h),P(j,.05,h),P(j,.05,h+.06),P(i,.05,h+.06),iron)
  const [x,,z]=P(i,0,0),[X,,Z]=P(j,0,0),l=hypot(X-x,Z-z),n=Math.round(l/11)||1,at=(t,d)=>[x+(X-x)*t+inward[i][0]*d,z+(Z-z)*t+inward[i][1]*d]
  for(let q=0;q<n;q++){
   s.box(...at(q/n,.05),0,.55,.55,1.3,granite)
   if(q%2===0){const [a,b]=at((q+.5)/n,5.7);lamp(s,a,b,0,4.6)}
   else{
    const [a,b]=at((q+.5)/n,5.4),c=(X-x)/l*.95,e=(Z-z)/l*.95,f=inward[i][0]*.3,g=inward[i][1]*.3
    s.quad([a-c-f,.48,b-e-g],[a+c-f,.48,b+e-g],[a+c+f,.48,b+e+g],[a-c+f,.48,b-e+g],bench)
    s.quad([a-c+f,.48,b-e+g],[a+c+f,.48,b+e+g],[a+c+f,.95,b+e+g],[a-c+f,.95,b-e+g],bench)
   }
  }
 }
 return s
}
function fountain(x,z,r,big){
 const s=new Solid(x,z)
 basin(s,0,0,r,r,0,[[0,0,r*.28,big?9:4]])
 if(big)for(let i=0;i<8;i++)s.lathe(r*.62*cos(i*PI/4),r*.62*sin(i*PI/4),[[.3,.22],[2.6,.16],[3.4,0]],foam,4)
 return s
}
// Nine metres with the pedestal: a compass of stone with an anchor on each point.
function peter(){
 const s=new Solid(-1152,318,.87),ring=(r,h,k,n=20)=>s.lathe(0,0,[[h,r],[h,0]],k,n)
 ring(21,.02,paving,24);ring(16,.03,0xa88374,24);ring(13,.04,paving,24)
 for(const [w,h] of [[10,.3],[8.6,.6],[7.2,.9]])s.box(0,0,h-.3,w,w,.3,plinth)
 s.lathe(0,0,[[.9,1.9],[1.4,1.8],[4,1.35]],plinth,4,PI/4);s.lathe(0,0,[[4,1.5],[4.5,1.5],[4.9,1.05],[4.9,0]],bronze,4,PI/4)
 // The tsar steps towards the river in a cocked hat and a cloak, one hand on a cane.
 for(const v of [-.24,.24])s.lathe(v>0?-.28:.18,v,[[4.9,.2],[5.9,.21],[6.4,.27]],bronze,6)
 s.lathe(-.05,0,[[5.9,.62],[6.7,.44],[7.5,.52],[7.9,.36],[8.05,.14],[8.3,.24],[8.6,.2],[8.62,.46],[8.8,.42],[9,.0]],bronze,8)
 s.quad([-.35,7.7,-.5],[-.35,7.7,.5],[-.95,5.6,.75],[-.95,5.6,-.75],bronze)
 s.box(.62,.75,4.9,.07,.07,1.75,bronze);s.quad([0,7.6,.42],[0,7.3,.48],[.62,6.5,.8],[.62,6.75,.75],bronze)
 for(let i=0;i<4;i++){
  const a=i*PI/2+PI/4,p=(r,t)=>[r*cos(a)-t*sin(a),r*sin(a)+t*cos(a)]
  const bar=(r,t,R,T,h,H,w=.13)=>{const [x,z]=p(r,t),[X,Z]=p(R,T);s.quad([x,h-w,z],[X,H-w,Z],[X,H+w,Z],[x,h+w,z],iron);s.quad([x-w*sin(a),h,z+w*cos(a)],[X-w*sin(a),H,Z+w*cos(a)],[X+w*sin(a),H,Z-w*cos(a)],[x+w*sin(a),h,z-w*cos(a)],iron)}
  bar(7.6,0,11.4,0,1.5,.35);bar(11.4,0,10.7,1.5,.35,1);bar(11.4,0,10.7,-1.5,.35,1);bar(8,-.8,8,.8,1.35,1.35)
 }
 for(let i=0;i<8;i++)lamp(s,18*cos(i*PI/4+.4),18*sin(i*PI/4+.4),0,5.5)
 return s
}
// The lady with the little dog, where Nikolskaya street meets the walk.
function lady(){
 const s=new Solid(-148,-427,-.75)
 s.box(0,0,0,2.4,1.4,.25,granite)
 s.lathe(0,0,[[.25,.34],[1.15,.17],[1.45,.21],[1.62,.07],[1.7,.12],[1.86,.11],[1.88,.3],[1.96,0]],bronze,7)
 s.box(.72,.1,.4,.42,.16,.18,bronze);s.box(.96,.1,.52,.16,.14,.17,bronze);for(const u of [.57,.87])s.box(u,.1,.25,.06,.12,.17,bronze)
 return s
}
// Swan lake. Shore from OpenStreetMap. The granite edge, the tiles and the white
// rotunda on a pontoon belong to 2020; before it another white rotunda stood in the
// middle from 2007, its form was not found and is borrowed. The place of the house on
// the water, the lamps, benches and swans are by eye. In winter the real one is taken away.
export const lakeShore=[[-674,470],[-654,485],[-649,486],[-640,487],[-622,498],[-621,504],[-600,516],[-591,516],[-573,498],[-540,445],[-500,387],[-500,382],[-571,346],[-578,349],[-676,464]]
const lakeHouse=[-597,428]
export function swan(s,x,z,a){
 // Body, tail, neck and head.
 const c=cos(a),e=sin(a),f=(u,h,v=0)=>[x+u*c-v*e,h,z+u*e+v*c],w=0xfbfaf6
 for(const v of [-1,1]){s.tri(f(.45,.12),f(0,.42),f(.05,.05,.27*v),w);s.tri(f(0,.42),f(-.62,.4),f(.05,.05,.27*v),w)}
 s.quad(f(.4,.15),f(.5,.15),f(.62,.85),f(.52,.88),w);s.tri(f(.5,.92),f(.62,.76),f(.8,.76),w);s.tri(f(.72,.79),f(.74,.74),f(.88,.73),0xd98532)
}
function lake(year){
 const [ox,oz]=lakeHouse,s=new Solid(ox,oz),late=year>=2020,n=lakeShore.length
 const out=lakeShore.map(([x,z],i)=>{
  const [a,b]=lakeShore[(i+n-1)%n],[c,d]=lakeShore[(i+1)%n],l=hypot(c-a,d-b)
  return [(b-d)/l,(c-a)/l]
 })
 const P=(i,k,h)=>[lakeShore[i][0]-ox+out[i][0]*k,h,lakeShore[i][1]-oz+out[i][1]*k]
 const edge=late?0xb9aea4:0xc3c0b4,walk=late?0xcfc0ab:0xb7b1a3
 for(let i=0;i<n;i++){
  const j=(i+1)%n,band=(a,b,h,H,k)=>s.quad(P(i,a,h),P(j,a,h),P(j,b,H),P(i,b,H),k)
  band(0,0,-.1,.42,edge);band(0,.7,.42,.42,edge);band(.7,.7,.42,.02,edge);band(.7,3.6,.03,.03,walk);band(3.6,5.2,.025,.025,lawn)
  const [x,,z]=P(i,0,0),[X,,Z]=P(j,0,0),l=hypot(X-x,Z-z),m=Math.floor(l/15),u=(X-x)/l,v=(Z-z)/l
  for(let q=0;q<m;q++){
   const t=(q+.5)/m,at=k=>[x+(X-x)*t+v*k,z+(Z-z)*t-u*k],[a,b]=at(0),e=out[i][0]*v-out[i][1]*u>0?1:-1
   const [lx,lz]=at(3.4*e);lamp(s,lx,lz,0,3.4)
   const [bx,bz]=[lx+u*3,lz+v*3];s.quad([bx-u,.48,bz-v],[bx+u,.48,bz+v],[bx+u-v*.5*e,.48,bz+v+u*.5*e],[bx-u-v*.5*e,.48,bz-v+u*.5*e],bench)
  }
 }
 if(year<2018||late){
  const white=0xf6f5ef
  s.lathe(0,0,[[0,3.1],[.35,3.1],[.35,0]],0xe4dfd2,16);s.lathe(0,0,[[.35,1.9],[.55,1.9],[.55,0]],white,16)
  for(let i=0;i<8;i++)s.lathe(1.25*cos(i*PI/4),1.25*sin(i*PI/4),[[.55,.12],[3.05,.1]],white,6)
  s.lathe(0,0,[[3.05,0],[3.05,1.5],[3.3,1.5],[3.3,1.25],[3.9,1.05],[4.4,.65],[4.7,0]],white,12)
 }
 for(const [x,z,a] of [[6,3,.4],[8.5,5.2,.9],[-9,8,2.6],[14,-9,4],[-22,17,1.2],[31,-26,5.4]])swan(s,x,z,a)
 return s
}
// Lenin square. The monument has stood since 1958: 17 m, of which the figure is 9 m.
// Its place and the bowls are from OpenStreetMap. That Lenin faces away from the
// Kremlin, the pose and the shape of the columns are by eye.
function lenin(){
 const s=new Solid(-64.2,250.5,PI/2+.065),red=0x8d5b50
 s.box(0,0,0,13,16,.35,0xc9c2b6);s.box(0,0,.35,9.6,9.6,.5,plinth);s.box(0,0,.85,5.4,5.4,.9,red);s.box(0,0,1.75,3.9,3.9,5.8,red);s.box(0,0,7.55,4.3,4.3,.45,red)
 for(const v of [-.42,.42])s.lathe(0,v,[[8,.42],[8.35,.36],[11.2,.46],[12,.5]],bronze,7)
 s.lathe(0,0,[[10.7,1.3],[12.4,1.05],[14.2,1.2],[15,1],[15.25,.42],[15.5,.4],[15.8,.62],[16.4,.66],[16.85,.4],[17,0]],bronze,9)
 s.quad([.5,10.6,-1.3],[-.6,10.6,-1.35],[-.5,14.4,-1.2],[.4,14.4,-1.15],bronze)
 for(const v of [-1,1]){const p=[[0,14.7,1.05*v],[.35,12.6,1.5*v],[v>0?1.35:.7,v>0?12.9:11,1.15*v]];for(let i=0;i<2;i++){const [a,b]=[p[i],p[i+1]];for(const [x,z] of [[.27,0],[0,.27]])s.quad([a[0]-x,a[1],a[2]-z],[a[0]+x,a[1],a[2]+z],[b[0]+x*.8,b[1],b[2]+z*.8],[b[0]-x*.8,b[1],b[2]-z*.8],bronze)}}
 return s
}
export const bowls=[[41.7,244.9],[93.9,241.9],[-162.8,257.8],[-223.3,262],[-284.1,266.1]]
function bowl([x,z]){
 const s=new Solid(x,z),pearl=0xe9e6dd
 basin(s,0,0,5,5,0,[[0,0,1,2.4]]);s.lathe(0,0,[[.5,.7],[1.4,.45],[1.6,1.7],[1.9,1.9]],pearl,12)
 for(let i=0;i<4;i++){const a=i*PI/2+.4,u=3.1*cos(a),v=3.1*sin(a);s.lathe(u,v,[[.2,.3],[.7,.24],[1.2,.3],[1.45,.1],[1.7,.17],[1.85,0]],bronze,5)}
 return s
}
// The two big bowls at the ends of the line, each with a colonnade and a woman with a jug.
function river(x,z,r,back){
 const s=new Solid(x,z),pearl=0xe9e6dd
 basin(s,0,0,r,r,0,[[2*cos(back+PI),2*sin(back+PI),1.4,3.4]])
 const at=(i,q)=>{const a=back+(i-3.5)*.3;return [q*cos(a),q*sin(a)]}
 for(let i=0;i<8;i++){
  const [u,v]=at(i,r+1.6);s.lathe(u,v,[[0,.5],[.4,.5],[.4,.34],[4.6,.28],[4.7,.46],[5,.46]],pearl,8)
  if(i<7){const [a,b,c,d]=[at(i,r+1.1),at(i+1,r+1.1),at(i+1,r+2.1),at(i,r+2.1)];for(const [p,q] of [[a,b],[c,d]])s.quad([p[0],5,p[1]],[q[0],5,q[1]],[q[0],5.7,q[1]],[p[0],5.7,p[1]],pearl);for(const h of [5,5.7])s.quad(...[a,b,c,d].map(([u,v])=>[u,h,v]),pearl)}
 }
 s.box(0,0,.2,1.5,1.5,1.3,pearl)
 s.lathe(0,0,[[1.5,.55],[2.7,.34],[3.3,.42],[3.6,.14],[3.8,.24],[4.05,0]],bronze,8);s.lathe(.5,.1,[[2.7,.1],[2.95,.27],[3.3,.12],[3.4,.18]],bronze,6)
 return s
}
// Two square bowls at the corners of the paving in front of the monument.
function corners(){
 const s=new Solid(-59.5,279,-.065)
 for(const u of [-39.3,39.8]){
  s.box(u,0,0,13.8,13.8,.5,rim,water)
  for(const v of [-6.6,6.6]){s.box(u,v,.5,13.8,.6,.16,rim);s.box(u+v,0,.5,.6,13.8,.16,rim)}
  for(const a of [-3.6,0,3.6])for(const b of [-3.6,0,3.6])s.lathe(u+a,b,[[.5,.24],[a||b?2:3.4,.0]],foam,4)
 }
 return s
}
export const grounds=[
 {id:'opera',from,x:ox,z:oz,make:operaSquare},
 ...[[0,14],[14,28],[28,41]].map(([a,b])=>({id:'quay'+a,from:2009,x:quayLine[a+b>>1][0],z:quayLine[a+b>>1][1],reach:320,make:year=>promenade(a,b,year)})),
 {id:'petrovsky',from:2009,x:-273.5,z:-280,make:()=>fountain(-273.5,-280,11.4,true)},
 {id:'waltz',from:2009,x:164,z:-664,make:()=>fountain(164,-664,5)},
 {id:'lake',from:2007,x:lakeHouse[0],z:lakeHouse[1],make:lake},
 {id:'lake58',from:1958,to:2007,x:lakeHouse[0],z:lakeHouse[1],make:year=>oldLake(year,lakeShore,lakeHouse,lamp)},
 {id:'swans58',from:1958,to:2007,x:lakeHouse[0],z:lakeHouse[1],make:()=>lakeSwans(lakeHouse,swan)},
 {id:'stadium55',from:stadium.from,to:stadium.to,x:stadium.x,z:stadium.z,reach:320,make:earlyStadium},
 ...childhoodGrounds,
 {id:'lenin',from:1958,x:-64.2,z:250.5,make:lenin},
 {id:'corners',from:2008,x:-59.5,z:279,make:corners},
 {id:'volga',from:2008,x:-369.9,z:271.4,make:()=>river(-369.9,271.4,7,PI)},
 {id:'neva',from:2008,x:170.9,z:236.7,make:()=>river(170.9,236.7,6.7,0)},
 ...bowls.map((p,i)=>({id:'bowl'+i,from:2008,x:p[0],z:p[1],make:()=>bowl(p)})),
 {id:'peter',from:2007,x:-1152,z:318,make:peter},
 // Its year was not found: shown with the embankment it stands on.
 {id:'lady',from:2009,x:-148,z:-427,make:lady}
]
export function groundsAt(year){return grounds.filter(g=>year>=g.from&&!(year>=g.to)).map(({id,x,z,reach,make})=>({id,x,z,reach,make:()=>make(year).mesh()}))}
