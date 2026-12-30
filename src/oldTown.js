// The yards of the kremlin before 1800 and the suburbs outside the walls until the plan of 1925.
// Outlines, years, sources and what is assumed: oldTown.json. A lot stands for a
// yard. Its place inside the outline is always illustrative.
import O from './oldTown.json'
import {core,belt,fortified,defensesAt,inside,lineDistance,waterAt} from './fortifications'
import {covered,planYear} from './whitetown'
const {PI,sin,cos,hypot,atan2,min,max}=Math
export const oldPlan=O
const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]])
const noise=n=>{const s=sin(n*12.9898+4.1)*43758.5453;return s-Math.floor(s)}
const open=year=>d=>year>=d.from&&year<d.to
const rect=([x,z],turn,w,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([s,t])=>{
 const u=s*w/2,v=t*d/2
 return [x+u*cos(turn)-v*sin(turn),z+u*sin(turn)+v*cos(turn)]
})
export const districtsAt=year=>O.districts.filter(open(year))
export const namedAt=year=>O.buildings.filter(open(year))
const named=year=>O.buildings.flatMap((b,i)=>open(year)(b)?[{key:-990001-i,a:rect(b.at,b.turn,...b.size),h:b.h,kind:'old',style:['chapel','raskat'].includes(b.style)?'mass':b.style}]:[])
// The palisade round the Tatar town, drawn by Olearius.
export const palisadeAt=year=>districtsAt(year).filter(d=>d.id==='tatar-town').flatMap(d=>{
 const p=pairs(d.a)
 return p.map((v,i)=>({a:v,b:p[(i+1)%p.length]}))
})
// Churches and the bell gate that stand inside the kremlin whatever the year's yards.
const keep=year=>[year<1710?[138,48,174,82]:[92,38,194,98],...year>=1636?[[26,-40,108,2]]:[],[180,12,214,62]]
const kept=new Map()
// The same year always gives the same list. The caller drops what meets a dated house.
export function oldTownLots(year,D,roads){
 if(year>=1925)return []
 if(kept.has(year))return kept.get(year)
 const houses=named(year),out=[...houses]
 const wet=waterAt(year,D),d=defensesAt(year),lanes=roads.map(r=>{const p=pairs(r[2]),g=r[0]*.31+7,x=p.map(v=>v[0]),z=p.map(v=>v[1]);return [g,p,min(...x)-g,min(...z)-g,max(...x)+g,max(...z)+g]}),plan=planYear(year)
 const walls=[...d.enclosure.map(e=>[e.a,e.b]),...d.outer]
 const stand=houses.map(b=>{const p=pairs(b.a);return [min(...p.map(v=>v[0])),min(...p.map(v=>v[1])),max(...p.map(v=>v[0])),max(...p.map(v=>v[1]))]})
 const cells=new Map(),cell=(x,z)=>Math.floor(x/12)+' '+Math.floor(z/12)
 const taken=(x,z,r)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const [u,v] of cells.get(cell(x+i*12,z+j*12))||[])if(hypot(u-x,v-z)<r)return true}
 for(const [n,t] of O.districts.entries())if(open(year)(t)){
  const p=pairs(t.a),home=t.id.startsWith('kremlin'),yurt=t.style==='yurt'
  let turn=0,long=0
  p.forEach((v,i)=>{const w=p[(i+1)%p.length],l=hypot(w[0]-v[0],w[1]-v[1]);if(l>long){long=l;turn=atan2(w[1]-v[1],w[0]-v[0])}})
  const [ox,oz]=p[0],c=cos(turn),s=sin(turn),local=p.map(([x,z])=>[(x-ox)*c+(z-oz)*s,(z-oz)*c-(x-ox)*s])
  const [u0,u1]=[min(...local.map(v=>v[0])),max(...local.map(v=>v[0]))],[v0,v1]=[min(...local.map(v=>v[1])),max(...local.map(v=>v[1]))]
  let row=0
  // Two rows back to back, then a lane.
  for(let v=v0+7;v<v1;v+=row%2?t.step:t.step*(home?1.2:1.45),row++)for(let u=u0+7,i=0;u<u1;u+=t.step,i++){
   const q=n*100000+row*400+i
   if(i%8===7||noise(q)>t.fill)continue
   const du=t.wild*4*(noise(q+.3)-.5),dv=t.wild*4*(noise(q+.6)-.5)
   const x=ox+(u+du)*c-(v+dv)*s,z=oz+(u+du)*s+(v+dv)*c,at=[x,z]
   const w=yurt?3.4:8+2.4*noise(q+.1),h=yurt?3.4:6+1.4*noise(q+.2),a=yurt
    ?Array.from({length:8},(_,j)=>[x+1.7*cos(j*PI/4),z+1.7*sin(j*PI/4)]).flat()
    :rect(at,turn+t.wild*.22*(noise(q+.4)-.5),w,h)
   const corners=pairs(a)
   if(corners.some(v=>!inside(...v,p))||[at,...corners].some(v=>wet(...v)))continue
   if(home?lineDistance(x,z,core)<13||core.some(v=>hypot(v[0]-x,v[1]-z)<19)||keep(year).some(r=>x>r[0]-5&&x<r[2]+5&&z>r[1]-5&&z<r[3]+5)
    :inside(x,z,core)||lineDistance(x,z,core)<18||(year>=1817||fortified(year))&&inside(x,z,belt))continue
   if(walls.some(w=>lineDistance(x,z,w)<14)||plan&&corners.some(v=>covered(...v)))continue
   if(lanes.some(([r,l,a,b,c,d])=>x>a&&z>b&&x<c&&z<d&&lineDistance(x,z,l)<r)||taken(x,z,yurt?6:10.5))continue
   if(stand.some(r=>x>r[0]-7&&x<r[2]+7&&z>r[1]-7&&z<r[3]+7))continue
   const k=cell(x,z);if(!cells.has(k))cells.set(k,[])
   cells.get(k).push(at)
   out.push({key:-1000000-q,a,h:yurt?1.7:t.style==='adobe'?3:3.6+.6*noise(q+.5),kind:'old',style:t.style})
  }
 }
 kept.set(year,out)
 return out
}
// Volumes with a form of their own. `g` holds the drawing helpers of model.js.
const log=0xa4764c,dark=0x654b36,shingle=0x76513a,gold=0xf0bb45
export function buildOldTown(g,year){
 for(const b of namedAt(year)){
  const [x,z]=b.at,a=b.turn,[w,d]=b.size,p=u=>[x+u*cos(a),z+u*sin(a)]
  if(b.style==='chapel'){
   g.next()
   g.box(x,z,0,w,d,5,log,a);g.box(x,z,5,w+1,d+1,.4,dark,a)
   g.lathe(x,z,5.4,[[0,d*.78],[5,1.2]],shingle,4,PI/4+a)
   g.lathe(x,z,10.4,[[0,.8],[1.4,.8],[1.7,1.15],[2.5,.9],[3.3,.08]],shingle,8)
   g.cross(x,z,13.5,.35)
   if(b.id==='resurrection'){
    const [u,v]=p(w/2+5)
    g.box(u,v,0,4.4,4.4,7,log,a);g.lathe(u,v,7,[[0,4.1],[5.4,.1]],shingle,4,PI/4+a);g.cross(u,v,12.3,.3)
   }
  }
  if(b.style==='raskat'){
   g.next()
   g.lathe(x,z,0,[[0,w*.56],[9,w*.49],[9,w*.57],[9.7,w*.57],[9.7,w*.43],[b.h-1,w*.4],[b.h-1,w*.5],[b.h,w*.5],[b.h,0]],log,8,PI/8)
   for(let i=0;i<8;i++){const q=i*PI/4;g.box(x+w*.43*cos(q),z+w*.43*sin(q),b.h,.35,2,1.1,dark,q)}
  }
 }
 const fence=palisadeAt(year)
 for(const [i,{a,b}] of fence.entries()){
  g.next()
  g.line(...a,...b,0,.3,2.6,dark)
  // Three square log towers stand at the corners of the engraving.
  if(i<3){g.box(...a,0,5,5,7,log);g.box(...a,7,6,6,1.1,dark)}
 }
}
