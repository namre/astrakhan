// The city between 1926 and 1960, from the German town plan of September 1942
// (catalogue karta11677). The sheet was laid over today's map by 18 street corners
// and shores, the mean error is 17 m. What is taken from it and what is not:
// roads:  today's axes that run in a street of the plan. Widths and paving are guesses.
// houses: today's small houses inside a hatched block. Their years are unknown or by 1942.
// lots:   the hatching says "built up", not where a house stood. These rows are assumed.
//         In the White Town those that fell on streets and gardens are left out.
// plants: buildings that the plan draws one by one inside its lettered compounds.
// tanks, pits, rail, span, piers: drawn on the plan. Heights are guesses everywhere.
// The plan names sources of 1912-1935 and air photographs, so a detail may be older.
import C from './city1942.json'
import {churchesAt,footprints,misplaced42} from './whitetown'
import {yieldTo} from './satellite'
import {inside,lineDistance} from './fortifications'
const {PI,cos,sin,hypot,atan2,ceil}=Math
export const planned42=year=>year>=1926&&year<1961
export const city42=C
export const LOT=-300000,PLANT=-400000
// The line without the stretches [from, to, from, to...], in metres from its start.
function without(p,cuts){
 const out=[];let at=0,run=[]
 const stop=()=>{if(run.length>2)out.push(run);run=[]}
 for(let i=2;i<p.length;i+=2){
  const [x,z,X,Z]=p.slice(i-2,i+2),L=hypot(X-x,Z-z)||1e-6,on=s=>[x+(X-x)*(s-at)/L,z+(Z-z)*(s-at)/L]
  const marks=[at,...cuts.filter(s=>s>at&&s<at+L),at+L]
  for(let j=1;j<marks.length;j++){
   const [a,b]=[marks[j-1],marks[j]],m=(a+b)/2
   if(cuts.some((s,n)=>n%2===0&&m>s&&m<cuts[n+1])){stop();continue}
   if(!run.length)run.push(...on(a))
   run.push(...on(b))
  }
  at+=L
 }
 stop()
 return out
}
let made
function build(D){
 const roads=[],lots=[],plants=[]
 for(let i=0;i<C.roads.length;i+=4){
  const [j,a,b,w]=C.roads.slice(i,i+4)
  // Pieces under a street that another plan already draws or under a listed house.
  const cuts=C.cuts[i/4]
  for(const p of cuts?without(D.r[j][2].slice(2*a,2*b+2),cuts):[D.r[j][2].slice(2*a,2*b+2)])roads.push([w,0,p,'unclassified','',-30000-i])
 }
 let x=0,z=0,a=0
 for(let i=0;i<C.lots.length;i+=4){
  x+=C.lots[i];z+=C.lots[i+1];a+=C.lots[i+2]
  if(misplaced42(x,z))continue
  const s=C.lots[i+3],l=Math.floor(s/10)/2,d=s%10/2,u=cos(a*PI/180),v=sin(a*PI/180),n=i/4
  const ring=[[-l,-d],[l,-d],[l,d],[-l,d]].flatMap(([p,q])=>[x+p*u-q*v,z+p*v+q*u])
  // One house in seven has a second floor. The share is a guess.
  const tall=(n*2654435761>>>0)%7===0
  lots.push({key:LOT-n,a:ring,h:(tall?6.5:3.5)+(n*40503>>>0)%9*.07,kind:'context',style:tall?'town':'timber'})
 }
 C.plants.forEach(([zone,...ring],n)=>{
  const [p,q,r,s]=ring,side=hypot(r-p,s-q)
  // The kremlin barracks and the station have their own models.
  plants.push({key:PLANT-n,a:ring,h:side>45?9.4:zone==='Ka'||zone==='Kc'?8.2:6.8,kind:'context',style:'brick',zone})
 })
 const houses=C.houses.map(i=>({key:i,a:D.b[i][2],h:D.b[i][0]>=6?6.7:3.7,kind:'context',style:D.b[i][0]>=6?'town':'timber'}))
 return made={D,roads,mass:[...houses,...plants,...lots]}
}
const data=D=>made?.D===D?made:build(D)
// Some of today's streets run over the site of a church pulled down about 1930. While
// it stands, the carriageway stops at its walls.
function around(road,walls){
 const [w,bridge,p,...rest]=road,R=w/2+1,out=[];let run=[]
 const near=walls.filter(({x,z})=>{for(let i=2;i<p.length;i+=2)if(lineDistance(x,z,[[p[i-2],p[i-1]],[p[i],p[i+1]]])<60)return true})
 if(!near.length)return [road]
 const hit=(x,z)=>near.some(({ring})=>inside(x,z,ring)||lineDistance(x,z,ring)<R)
 const stop=()=>{if(run.length>2)out.push([w,bridge,run,...rest]);run=[]}
 for(let i=2;i<p.length;i+=2){
  const [x,z,X,Z]=p.slice(i-2,i+2),n=ceil(hypot(X-x,Z-z))||1
  for(let j=i>2?1:0;j<=n;j++){
   const u=x+(X-x)*j/n,v=z+(Z-z)*j/n
   if(hit(u,v)){stop();continue}
   // The last free metre replaces the one before it on a straight piece.
   if(run.length>2&&j>1)run.splice(-2)
   run.push(u,v)
  }
 }
 stop()
 return out
}
const trimmed=new Map()
export function roads42(year,D){
 if(!planned42(year))return []
 const {roads}=data(D),list=churchesAt(year),id=list.map(c=>c.id).join()
 if(trimmed.D!==D){trimmed.clear();trimmed.D=D}
 if(!trimmed.has(id)){
  const walls=list.flatMap(c=>footprints(c,year)).map(a=>{const ring=[];for(let i=0;i<a.length;i+=2)ring.push([a[i],a[i+1]]);ring.push(ring[0]);return {ring,x:a[0],z:a[1]}})
  trimmed.set(id,roads.flatMap(r=>around(r,walls)))
 }
 return trimmed.get(id)
}
const gone=new Set(C.gone)
export function houses42(known,year,D){
 if(!planned42(year))return known
 const used=new Set(known.map(b=>b.key))
 // The assumed houses give way to the ones that have a date.
 return [...known.filter(b=>b.kind!=='context'||!gone.has(b.key)),...yieldTo(data(D).mass.filter(b=>!used.has(b.key)),known.filter(b=>b.kind!=='context'))]
}
const iron=0x4c4a48,rust=0x7d6a5c,oil=0x24211f,earth=0x9d8661,grey=0xa9a59a,pale=0xc4c0b2,oak=0x6b4b33,deck=0x8f7455
// Two rails on sleepers. One segment of the line is one box, long ones are cut.
function rails(k,path,y=0){
 for(let i=2;i<path.length;i+=2){
  const [x,z,X,Z]=path.slice(i-2,i+2),L=hypot(X-x,Z-z)
  k.push(x,y,z,-atan2(Z-z,X-x))
  if(!y)k.box(L/2,.02,0,L,.12,4.4,0x8b7d6a)
  for(const s of [-.76,.76])k.box(L/2,.2,s,L,.14,.12,iron)
  for(let d=1;d<L;d+=3)k.box(d,.11,0,.5,.12,2.6,oak)
  k.pop()
 }
}
// F on the plan: iron, about 1150 m, twelve piers, the widest opening about 135 m.
// Equal spans, the height and the truss are guesses.
// The Bolda has moved since: on the plan its arms lie 300 m south of today's. The river
// here is today's, so the bridge stands 220 m north of the plan, on today's line.
function boldaBridge(k){
 const [x,z,X,Z]=C.span,L=hypot(X-x,Z-z),n=13,step=L/n,y=7.5
 k.push(x,0,z,-atan2(Z-z,X-x))
 k.box(L/2,y-.6,0,L,.7,5.4,iron)
 for(let i=0;i<=n;i++)k.box(i*step,(y-1)/2-.4,0,4.2,y,7.4,grey)
 for(let i=0;i<n;i++)for(const s of [-2.7,2.7]){
  const a=i*step+1,b=(i+1)*step-1,m=6,q=(b-a)/m
  k.box((a+b)/2,y+7.4,s,b-a-2*q,.42,.32,rust)
  for(let j=0;j<m;j++){
   const up=j%2===0
   k.rod([a+j*q,up?y:y+7.4,s],[a+(j+1)*q,up?y+7.4:y,s],.3,rust,'b')
  }
 }
 // The way down to the plain at both ends, 260 m, on an earth bank.
 for(const [u,s] of [[0,-1],[L,1]]){
  const run=260,h=y-.25,a=atan2(h,run)
  k.push(u,0,0,s<0?PI:0);k.push(0,h,0,0,1,-a)
  k.box(run/2,-2.1,0,run,4.2,6.6,earth)
  for(const v of [-.76,.76])k.box(run/2,.2,v,run,.14,.12,iron)
  k.pop();k.pop()
 }
 k.pop()
 rails(k,C.span,y-.25)
}
// Five piers of the embankment below the kremlin, the last one by the letter V, the
// town ferry. The stages and the steamer are drawn by eye, no picture of 1942 is known.
function ferry(k){
 for(let i=0;i<C.piers.length;i+=2){
  const last=i===C.piers.length-2
  k.push(C.piers[i],0,C.piers[i+1],.67)
  k.box(0,.75,0,last?30:19,1.1,7,oak);k.box(0,1.4,0,last?30:19,.2,7.4,deck)
  k.box(-2,2.8,0,last?14:8,2.6,4.4,pale);k.box(-2,4.3,0,last?15.6:9.6,.3,5.8,rust)
  k.box(0,.95,11,2.8,.25,17,deck)
  k.pop()
 }
 const [x,z]=C.piers.slice(-2)
 k.push(x-52,0,z-61,.67)
 k.box(0,.9,0,25,1.9,6.2,0x3a3f42);k.box(0,1.95,0,25.6,.24,6.6,deck)
 k.box(-1,3.2,0,13,2.4,4.6,pale);k.box(2.4,5.3,0,3.4,1.9,3.2,pale)
 k.part('c',-3.4,6.6,0,1.1,4.4,1.1,iron)
 k.pop()
}
export function works42(k,year){
 if(!planned42(year))return
 for(const [x,z,r] of C.tanks){
  k.part('c',x,4.2,z,2*r-1,8.4,2*r-1,pale);k.part('p',x,8.9,z,2*r-.6,1,2*r-.6,grey)
 }
 for(const [x,z,r] of C.pits){
  const n=ceil(r)
  k.part('c',x,.12,z,2*r-3,.2,2*r-3,oil)
  for(let i=0;i<n;i++){const a=i/n*2*PI;k.box(x+r*cos(a),.8,z+r*sin(a),2*PI*r/n+.8,1.7,3.4,earth,0,PI/2-a)}
 }
 for(const path of C.rail)rails(k,path)
 boldaBridge(k)
 // Trains crossed the Old Bridge from April 1952.
 if(year<1952)ferry(k)
}
