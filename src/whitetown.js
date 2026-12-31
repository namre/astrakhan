// Quarters built from old plans, 1777–1870: the White Town between the kremlin and the
// canal, and the suburbs south of the canal (Mahalla, Kriusha, Bezrodnaya). Also the
// lost churches of the White Town. One engine, one table of blocks and streets for each
// area: whitetown.json and suburbs.json name the plans they were traced from. The division of a frontage into houses, all heights, roofs and
// colours, the gates of the courts and the kind of fence are illustrative.
import W from './whitetown.json'
import S from './suburbs.json'
import V from './survey1798.json'
import {inside,lineDistance} from './fortifications'
import {kriusha,shrines} from './kriusha'
import {lost,lostShrines} from './lostShrines'
import {rebuilt,rebuiltForms} from './rebuilt'
import {parishes,forms as parishForms} from './parishes'
import {meet as touching} from './satellite'
const {PI,sin,cos,hypot,atan2,max,min,round}=Math
export const plan=W,suburbs=S,survey=V
// Two masses of the plan have since got their real shape.
const masses=W.masses.filter(m=>!lost.instead.includes(m.id))
const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]])
const noise=n=>{const s=sin(n*12.9898+4.1)*43758.5453;return s-Math.floor(s)}
// Which plan rules a year in which area: [from, before, state].
// White Town: the grid was approved in 1801 and is drawn as existing on the plan published
// in 1809. 1817 rests on the plan of 1820. By 1838 the trading rows stood on the square,
// which the plan of 1844 shows.
// 1793 takes the survey of May 1798, so it is an upper limit. The years before it keep to
// the engraving of about 1770 (state 1777).
// Suburbs: 1793 is conditional, by the survey of May 1798. The grid is older than that.
// From 1871 the frontages of atlas.json and blocks.json take over in both, before 1777
// oldLots() fills the White Town and nothing is known here of the suburbs.
// 1884, 1901, 1925: in the White Town the sheet of that year only says which block sides
// are closed and which ground is open. filling() puts houses in the gaps between the rows
// of atlas.json, the streets are not ours. 1871 rests on the manuscript plan of 1867-1885,
// which has the same blocks. By 1896 only one block had changed, so 1884 serves up to 1899. 1914 is a conditional limit.
// 1942: a side is filled when it was closed in 1925 and the German plan hatches its block.
// It serves as long as city1942.js lays that plan under the city.
// 1975: no sheet of the centre is known for 1961-1984. The sides are those of 1942, but only
// evidence fills them, see after1960(). From 1985 the satellite class decides.
const LATE=1871
const pick=(states,y)=>states.find(([from,before])=>y>=from&&y<before)?.[2]||0
export const states={
 white:[[1777,1793,1777],[1793,1801,1798],[1801,1814,1810],[1814,1838,1817],[1838,1871,1844],[1871,1900,1884],[1900,1914,1901],[1914,1926,1925],[1926,1961,1942],[1961,1985,1975]],
 suburbs:[[1777,1801,1793],[1801,1814,1810],[1814,1838,1817],[1838,1871,1844]]
}
export const planYear=(y,id='white')=>pick(states[id],y)
export const between=y=>planYear(y)===1975
// Rows of a table as they were in that state: `in1844` replaces what had changed.
const rowsIn=(rows,state)=>rows.filter(b=>b.years.includes(state)).map(b=>({...b,...b['in'+state]}))
const massesIn=(state,year)=>masses.filter(m=>m.years.includes(state)&&!(year>=m.to))
const zone=(...paths)=>{
 const parts=paths.map(a=>{const p=pairs(a);return {p,b:box(p)}})
 return {paths:parts.map(q=>q.p),has:(x,z)=>parts.some(({p,b})=>x>=b[0]&&x<=b[2]&&z>=b[1]&&z<=b[3]&&inside(x,z,p))}
}
const box=p=>[min(...p.map(v=>v[0])),min(...p.map(v=>v[1])),max(...p.map(v=>v[0])),max(...p.map(v=>v[1]))]
// `key` is the first number of its houses, they count down from there.
const areas=[
 {id:'white',data:{blocks:[...W.blocks,...V.blocks],streets:[...W.streets,...V.streets]},key:-800000,zone:zone(W.area,...['b27','b28'].map(id=>W.blocks.find(b=>b.id===id).a))},
 {id:'suburbs',data:S,key:-810000,zone:zone(...S.area)}
]
export const covered=areas[0].zone.has,suburban=areas[1].zone.has

const cross=(a,b,c,d)=>{
 const s=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
 return s(a,b,c)*s(a,b,d)<0&&s(c,d,a)*s(c,d,b)<0
}
// The same box for a flat outline or path, kept with it: the lists of a year compare
// every road with every church and yard, and nearly all of them lie far apart.
const boxes=new WeakMap()
function boxOf(a){
 let b=boxes.get(a)
 if(!b){
  b=[Infinity,Infinity,-Infinity,-Infinity]
  for(let i=0;i<a.length;i+=2){const x=a[i],z=a[i+1];if(x<b[0])b[0]=x;if(z<b[1])b[1]=z;if(x>b[2])b[2]=x;if(z>b[3])b[3]=z}
  boxes.set(a,b)
 }
 return b
}
const apart=(a,b)=>a[2]<b[0]||b[2]<a[0]||a[3]<b[1]||b[3]<a[1]
export function clash(a,b){
 // Most pairs are far apart and end at this line.
 if(a[0]-b[0]>200||b[0]-a[0]>200||a[1]-b[1]>200||b[1]-a[1]>200)return false
 if(apart(boxOf(a),boxOf(b)))return false
 const p=pairs(a),q=pairs(b)
 return p.some(v=>inside(...v,q))||q.some(v=>inside(...v,p))||p.some((v,i)=>q.some((w,j)=>cross(v,p[(i+1)%p.length],w,q[(j+1)%q.length])))
}
const shrink=(a,k=.86)=>{
 const p=pairs(a),x=p.reduce((s,v)=>s+v[0],0)/p.length,z=p.reduce((s,v)=>s+v[1],0)/p.length
 return p.flatMap(([u,v])=>[x+(u-x)*k,z+(v-z)*k])
}

// ---- Churches: footprints by year
const place=(c,u,v)=>[c.at[0]+u*cos(c.turn)-v*sin(c.turn),c.at[1]+u*sin(c.turn)+v*cos(c.turn)]
const churches=[...W.churches,...kriusha.churches,...parishes,...lost.churches,...rebuilt]
export const churchesAt=year=>churches.filter(c=>year>=c.from&&year<c.to)
export const partsAt=(c,year)=>c.rects.filter(r=>!(year<r[5]))
export const footprints=(c,year)=>partsAt(c,year).map(([,u,v,w,d])=>[[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([s,t])=>place(c,u+s*w/2,v+t*d/2)))
export const churchLots=memo(year=>churchesAt(year).flatMap((c,i)=>footprints(c,year).map((a,j)=>({key:-790000-i*20-j,a,h:9,kind:'church',style:c.id,...(c.place?{site:c.site||'site-'+c.id,top:c.rects[j][0]==='tower'||c.rects[j][0]==='minaret'?c.height*.85:c.height*.45}:{})}))))
function memo(f){const kept=new Map();return (...a)=>{const k=a.map(v=>v.id||v).join();if(!kept.has(k))kept.set(k,f(...a));return kept.get(k)}}

// ---- Houses along a traced line
const at=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
function meet(p,d,q,e){
 const k=d[0]*e[1]-d[1]*e[0]
 const t=((q[0]-p[0])*e[1]-(q[1]-p[1])*e[0])/k
 return [p[0]+d[0]*t,p[1]+d[1]*t]
}
// Outer and inner line of the ranges on the chosen edges. A corner belongs to one
// range, slight bends are mitred, a re-entrant corner stays open.
function ranges(a,edges,depth){
 let p=pairs(a)
 const n=p.length,sum=p.reduce((s,v,i)=>{const w=p[(i+1)%n];return s+v[0]*w[1]-w[0]*v[1]},0),turn=sum>0?1:-1
 const e=p.map((v,i)=>{
  const w=p[(i+1)%n],l=hypot(w[0]-v[0],w[1]-v[1]),d=[(w[0]-v[0])/l,(w[1]-v[1])/l],m=[-d[1]*turn,d[0]*turn]
  return {d,l,m,q:[v[0]+m[0]*depth,v[1]+m[1]*depth]}
 })
 return edges.map(i=>{
  const u=e[(i+n-1)%n],v=e[i],w=e[(i+1)%n],P=p[i],Q=p[(i+1)%n]
  const angle=(f,g)=>atan2(f.d[0]*g.d[1]-f.d[1]*g.d[0],f.d[0]*g.d[0]+f.d[1]*g.d[1])*turn
  const before=angle(u,v),after=angle(v,w)
  let from=P,start=v.q,to=Q,end=[Q[0]+v.m[0]*depth,Q[1]+v.m[1]*depth]
  if(Math.abs(before)<.8)start=meet(u.q,u.d,v.q,v.d)
  else if(before>0)start=meet(P,u.d,v.q,v.d)
  if(Math.abs(after)<.8)end=meet(v.q,v.d,w.q,w.d)
  else if(after>0&&edges.includes((i+1)%n)){to=meet(P,v.d,w.q,w.d);end=meet(v.q,v.d,w.q,w.d)}
  else if(after>0)end=meet(v.q,v.d,Q,w.d)
  return {i,from,to,start,end}
 })
}
// One quadrilateral cut into houses across its longer side.
function row(a,size,seed,uneven=.36){
 let [p,q,r,s]=pairs(a)
 if(hypot(p[0]-q[0],p[1]-q[1])<hypot(q[0]-r[0],q[1]-r[1]))[p,q,r,s]=[q,r,s,p]
 const l=(hypot(p[0]-q[0],p[1]-q[1])+hypot(r[0]-s[0],r[1]-s[1]))/2,n=max(1,round(l/size)),cuts=[0]
 for(let i=1;i<n;i++)cuts.push((i+uneven*(noise(seed+i)-.5))/n)
 cuts.push(1)
 return cuts.slice(1).map((t,i)=>[...at(p,q,cuts[i]),...at(p,q,t),...at(s,r,t),...at(s,r,cuts[i])])
}
const side=a=>{const p=pairs(a);return p.map((v,i)=>{const w=p[(i+1)%p.length];return hypot(w[0]-v[0],w[1]-v[1])})}
// Width of a house on the street, and how much neighbours differ. Illustrative.
const lot=state=>state<1844?[14,.36]:[18,.8]
// Suburban yards by the density of the block: width of a yard, part of it taken by the
// house. The rest of the street line is a plank fence. `edge` is for large blocks that
// were empty inside. All of it is illustrative, the plans show whole blocks.
const yards={closed:[37,.52],loose:[47,.33],edge:[50,.31]}
const built=memo((area,state)=>{
 const out=[],gates=[],fences=[],{blocks}=area.data
 let key=area.key,yard=1
 const [width,uneven]=lot(state)
 const add=(a,style,h,seed=key)=>out.push({key:key--,a,h:h??(noise(seed)<.45?7.1:4.1)+.5*noise(seed*3),kind:'plan',style})
 const line=(a,size,style,h)=>row(a,size,key).forEach(q=>add(q,style,h))
 const court=(a,edges,open=[],depth=8.5)=>{
  for(const {i,from,to,start,end} of ranges(a,edges,depth)){
   const gate=open.find(g=>g[0]===i),L=hypot(to[0]-from[0],to[1]-from[1])
   const cut=(s,t)=>[...at(from,to,s),...at(from,to,t),...at(start,end,t),...at(start,end,s)]
   // Short pieces, so a surviving dated wing replaces only its own stretch.
   const run=(s,t)=>line(cut(s,t),12,'range',5.4)
   if(!gate){run(0,1);continue}
   const w=2.6/L,t=gate[1]
   run(0,t-w);run(t+w,1)
   const o=at(from,to,t),n=at(start,end,t)
   gates.push({x:(o[0]+n[0])/2,z:(o[1]+n[1])/2,a:atan2(n[1]-o[1],n[0]-o[0]),depth})
  }
 }
 const whole=(b,parts=b.parts,size=13)=>{
  for(const {a,wood,range} of parts||[]){
   const s=side(a),style=wood?'timber':'town',narrow=min(...s)
   if(range||b.kind==='court'||b.kind==='convent'||b.kind==='monastery')line(a,16,'range',5)
   else if(s.length===4&&(narrow<=23||s.filter(v=>v<=23).length===2))line(a,size,style,b.h)
   else if(s.length===3)add(a,style,4)
   else ranges(a,s.map((v,i)=>i),9).forEach(r=>line([...r.from,...r.to,...r.end,...r.start],size,style))
  }
 }
 // Timber houses in fenced yards. Some stand with the gable to the street and go deeper.
 const homestead=b=>{
  const first=out.length,p=pairs(b.a),[size,share]=yards[b.lots]
  whole(b,b.parts,26)
  // The wings of a stone house on a bent outline meet in the corner: the first one keeps it.
  for(let i=out.length-1;i>first;i--){const a=shrink(out[i].a);if(out.slice(first,i).some(d=>clash(a,d.a)))out.splice(i,1)}
  for(const r of ranges(b.a,b.front,11))for(const q of row([...r.from,...r.to,...r.end,...r.start],size,key,.5)){
   const [A,B,C,E]=pairs(q),L=hypot(B[0]-A[0],B[1]-A[1]),seed=yard++*9,n=i=>noise(seed+i)
   const gable=n(1)<.3,w=min(.94,max(gable?6.5:8.5,L*share*(gable?.62:.85+.4*n(2)))/L),from=n(3)<.5?.03:.97-w,deep=gable?1:.62+.24*n(4),back=n(5)<.25?.07:0
   const cut=(s,t,u,v)=>{const e=(s,u)=>at(at(A,B,s),at(E,C,s),u);return [...e(s,u),...e(t,u),...e(t,v),...e(s,v)]}
   const house=cut(from,from+w,back,min(1,back+deep)),core=shrink(house)
   // Every 14th yard has only its fence.
   if(n(6)>.07&&!out.some(d=>clash(core,d.a))&&pairs(core).every(v=>inside(...v,p))){
    add(house,'timber',n(7)<.12?6.1+.5*n(8):3.3+1.1*n(8))
    if(from<.5)fences.push([at(A,B,from+w),B]);else fences.push([A,at(A,B,from)])
   }else fences.push([A,B])
  }
 }
 for(const b of rowsIn(blocks,state)){
  if(b.lots){homestead(b);continue}
  // Buildings drawn on a plan first, the rest of the frontage goes between them.
  const first=out.length
  whole(b)
  if(!b.front)continue
  if(b.kind==='court'){court(b.a,b.front,b.gates,b.depth);continue}
  const drawn=out.slice(first)
  for(const r of ranges(b.a,b.front,10.5))for(const q of row([...r.from,...r.to,...r.end,...r.start],width,key,uneven)){
   const a=shrink(q),free=!drawn.some(d=>clash(a,d.a))
   if(free)add(q,'town')
  }
 }
 if(area.id==='white'&&state===1777){
  court(W.court1777.a,[0,1,2,3,4],W.court1777.gates,7)
  // The legend of 1777 does not give the material. Timber is the assumption, except
  // for the two houses it calls stone.
  for(const e of W.early)for(const a of e.a)line(a,30,e.stone?'town':'timber')
 }
 if(area.id==='white'&&state===1798)add(V.weigh.a,'range',V.weigh.h)
 return {out,gates,fences}
})
const ruled=year=>areas.map(area=>({area,state:planYear(year,area.id)})).filter(r=>r.state&&r.state<LATE)
export const gatesAt=year=>ruled(year).flatMap(({area,state})=>built(area,state).gates)

// ---- 1871-1960: houses in the gaps of the later rows
// The sheets show whole blocks. That a closed side was built all along is an inference,
// the houses themselves, 11 m deep, about 22 m wide and mostly of two floors like the rows
// of atlas.json, are illustrative. `known` always wins, and so does open ground.
const wider=(a,by)=>{const p=pairs(a),x=p.reduce((s,v)=>s+v[0],0)/p.length,z=p.reduce((s,v)=>s+v[1],0)/p.length;return p.flatMap(([u,v])=>{const k=1+by/hypot(u-x,v-z);return [x+(u-x)*k,z+(v-z)*k]})}
const middle=a=>{const p=pairs(a);return [p.reduce((s,v)=>s+v[0],0)/p.length,p.reduce((s,v)=>s+v[1],0)/p.length]}
// Their keys, apart from all others. They depend on the neighbours of the year.
const FILL=areas[0].key-1000
export const filler=key=>key<=FILL&&key>areas[1].key
// Does an outline reach into an upright rectangle, or hold it whole?
function enters(q,l,r,b,t){
 for(let i=0,j=q.length-1;i<q.length;j=i++){
  const x=q[j][0],z=q[j][1],dx=q[i][0]-x,dz=q[i][1]-z
  let from=0,to=1
  for(const [p,m] of [[-dx,x-l],[dx,r-x],[-dz,z-b],[dz,t-z]]){
   if(p===0){if(m<=0){from=2;break}}else if(p<0)from=max(from,m/p);else to=min(to,m/p)
  }
  if(from<to)return true
 }
 return inside((l+r)/2,(b+t)/2,q)
}
const grounds=state=>rowsIn(W.late.open,state).map(o=>o.a)
// With `only` a house needs one of those outlines on its stretch of the side.
function filling(state,known,shrines,kept,only){
 const blocks=rowsIn(W.late.blocks,state),town=boxOf(blocks.flatMap(b=>b.a)),out=[]
 // An assumed house that will give way to a later one does not count as standing.
 const close=list=>list.filter(b=>!apart(boxOf(b.a),town)),here=new Set(known.map(b=>b.key)),later=close(kept).filter(b=>!here.has(b.key))
 const taken=[...close(known).filter(b=>b.key>=0||!later.some(s=>touching(b.a,s.a))),...later].map(b=>b.a)
 for(const a of [...grounds(state),...shrines.map(b=>wider(b.a,5))])if(!apart(boxOf(a),town))taken.push(a)
 blocks.forEach((b,n)=>{
  const p=pairs(b.a),own=boxOf(b.a),near=taken.filter(a=>!apart(boxOf(a),own))
  b.front.forEach(i=>{
   const u=p[i],v=p[(i+1)%p.length],L=hypot(v[0]-u[0],v[1]-u[1]),d=[(v[0]-u[0])/L,(v[1]-u[1])/L]
   // The outlines run clockwise as seen on the plan, the yard lies to the right.
   const box=(s,t,deep)=>[[s,.2],[t,.2],[t,deep],[s,deep]].flatMap(([a,c])=>[u[0]+d[0]*a-d[1]*c,u[1]+d[1]*a+d[0]*c])
   // The lots near the side in its own measure: metres along it and into the yard.
   const reach=a=>{
    const q=pairs(a).map(([x,z])=>[(x-u[0])*d[0]+(z-u[1])*d[1],(z-u[1])*d[0]-(x-u[0])*d[1]]),t=q.map(v=>v[0]),c=q.map(v=>v[1])
    return {q,from:min(...t),to:max(...t),near:min(...c),far:max(...c)}
   }
   const row=near.map(reach).filter(r=>r.from<=L&&r.to>=0&&r.near<=11&&r.far>=0)
   const met=(s,deep)=>row.some(r=>r.from<=s+1&&r.to>=s&&r.near<=deep&&enters(r.q,s,s+1,.2,deep))
   // The depth that is free at each metre. A shallow house fits wherever a deeper one does.
   const room=Array.from({length:Math.floor(L)},(_,s)=>!met(s,11)?11:met(s,6.4)?0:met(s,8)?6.4:8)
   if(only){
    const there=only.map(reach).filter(r=>r.from<=L&&r.to>=0&&r.near<=14&&r.far>=-8)
    room.forEach((_,s)=>{if(!there.some(r=>r.from<=s+1&&r.to>=s&&enters(r.q,s,s+1,-8,14)))room[s]=0})
   }
   let key=FILL-(n*12+i)*20
   // Where a shed of the yard stands close behind, the house is shallower.
   for(const deep of [11,8,6.4]){
    const runs=[];let from=null
    for(let s=0;s<=L;s++){
     const free=s+1<=L&&room[s]>=deep
     if(free&&from==null)from=s
     if(!free&&from!=null){if(s-from>=10)runs.push([from,s]);from=null}
    }
    for(const [s,t] of runs){
     room.fill(0,s,t)
     const count=max(1,round((t-s)/22)),w=(t-s)/count
     for(let j=0;j<count;j++){
      const a=box(s+j*w+.8,s+(j+1)*w-.8,deep),seed=key
      out.push({key:key--,a,h:(noise(seed)<.2?4.1:6.2)+.5*noise(seed*3),kind:'front',style:''})
      near.push(a);taken.push(a)
     }
    }
   }
  })
 })
 return out
}

// The assumed houses of the plan of 1942 were set where a scan of it is dark, and in the
// White Town the letters of the street names and the paths of the gardens had passed for
// hatching. Here the table decides: none in a square or a street, none at a closed side,
// where the row of filling() stands.
let map42
export function misplaced42(x,z){
 map42??={open:grounds(1942).map(a=>[pairs(a),boxOf(a)]),blocks:rowsIn(W.late.blocks,1942).map(b=>[b,pairs(b.a),boxOf(b.a)])}
 if(map42.open.some(([p,b])=>x>b[0]&&x<b[2]&&z>b[1]&&z<b[3]&&inside(x,z,p)))return true
 return map42.blocks.some(([b,p,e])=>{
  if(x<e[0]-9||x>e[2]+9||z<e[1]-9||z>e[3]+9)return false
  const off=p.map((v,i)=>lineDistance(x,z,[v,p[(i+1)%p.length]]))
  return inside(x,z,p)?off.some((d,i)=>d<13&&b.front.includes(i)):min(...off)<9
 })
}
// The churches of 1925 pulled down since. Their ground stays empty.
const ruins=memo(year=>{
 const town=boxOf(W.late.blocks.flatMap(b=>b.a)),now=new Set(churchesAt(year).map(c=>c.id))
 return churchLots(1925).filter(b=>!now.has(b.style)&&!apart(boxOf(b.a),town))
})

// The shared list for both maps. Generic massing gives way to the traced plan and,
// in every year, to a church. Dated contours stay, a traced house gives way to them.
const generic=b=>['front','context','timber'].includes(b.kind)
const fitted=new Map()
// `kept` is ground that others take after this list: monuments, later houses. It is asked for once a year.
export function planLots(known,year,kept=()=>[]){
 // The same year always gives the same list: compare the outlines once.
 if(!fitted.has(year)){
  const plans=ruled(year),shrines=churchLots(year),old=planYear(year)===1942?ruins(year):[]
  const gone=new Set(known.filter(b=>generic(b)&&(plans.some(r=>pairs(b.a).some(v=>r.area.zone.has(...v)))||shrines.some(s=>clash(b.a,s.a))||b.key<0&&old.some(s=>clash(b.a,s.a)))).map(b=>b.key))
  const state=planYear(year),late=state>LATE&&!between(year)
  if(late){
   // Assumed houses leave the squares and gardens of the sheet.
   const open=grounds(state).map(pairs)
   for(const b of known)if(b.key<0&&generic(b)){const m=middle(b.a);if(open.some(o=>inside(...m,o)))gone.add(b.key)}
  }
  const solid=known.filter(b=>!gone.has(b.key))
  const masses=massesIn(planYear(year),year).map((m,i)=>({key:-780000-i,a:m.a,h:m.h,kind:'plan',style:'mass'}))
  // Rows share party walls with dated houses, the suburban yards keep clear of them.
  const added=[...plans.flatMap(r=>built(r.area,r.state).out),...masses].filter(b=>{const a=b.key>areas[1].key?shrink(b.a):b.a;return !solid.some(s=>clash(a,s.a))&&!shrines.some(s=>clash(b.a,s.a))})
  if(late)added.push(...filling(state,solid,[...shrines,...old],kept()))
  fitted.set(year,{gone,added:[...added,...shrines]})
 }
 const {gone,added}=fitted.get(year)
 return added.length?[...known.filter(b=>!gone.has(b.key)),...added]:known
}

// ---- 1961-1984
// The register dates houses, photographs show some, and today's outlines without a year may
// be old, layers.js picks both. `out` has them already. An assumed row
// goes on only where evidence holds the ground: a later building with a year of its own still
// to come (`sites`), or a photograph of the old houses (W.late.until). Ground that is open today stays empty.
let sides
const sidesOf=()=>sides??=rowsIn(W.late.blocks,1942).map(b=>({p:pairs(b.a),e:boxOf(b.a),front:b.front}))
export const inTown=a=>{const m=middle(a);return sidesOf().some(({p})=>inside(...m,p))}
// Does an outline stand on a side that was closed in 1925 and in 1942?
export const onSide=a=>sidesOf().some(({p,e,front})=>!apart(boxOf(a),[e[0]-8,e[1]-8,e[2]+8,e[3]+8])&&front.some(i=>pairs(a).some(v=>lineDistance(...v,[p[i],p[(i+1)%p.length]])<8)))
export const notOld=new Map(W.late.notOld)
export function after1960(out,year,sites,kept,roads){
 const held=[...sites,...W.late.until.filter(u=>year<u.to).map(u=>u.a)]
 // The street net of 1975 is a newer one than that of the plan.
 const lines=roads.map(r=>[r[0]*.5+.5,pairs(r[2]),boxOf(r[2])])
 const clear=b=>{const q=pairs(b.a),e=boxOf(b.a);return !lines.some(([half,p,f])=>!apart(f,[e[0]-half,e[1]-half,e[2]+half,e[3]+half])&&q.some((v,i)=>[0,.25,.5,.75].some(t=>{const w=q[(i+1)%q.length];return lineDistance(v[0]+(w[0]-v[0])*t,v[1]+(w[1]-v[1])*t,p)<half})))}
 return filling(1942,out,[...churchLots(year),...ruins(year)],kept,held).filter(clear)
}

// ---- Streets
// Drop the stretches of a path that lie inside a polygon.
function outside(path,poly){
 const p=pairs(path),pieces=[[]]
 let changed=false
 p.forEach((v,i)=>{
  if(i){
   const u=p[i-1],cuts=[0,1]
   poly.forEach((a,j)=>{const b=poly[(j+1)%poly.length];if(cross(u,v,a,b)){
    const m=meet(u,[v[0]-u[0],v[1]-u[1]],a,[b[0]-a[0],b[1]-a[1]])
    cuts.push(hypot(m[0]-u[0],m[1]-u[1])/hypot(v[0]-u[0],v[1]-u[1]))
   }})
   cuts.sort((a,b)=>a-b)
   for(let j=1;j<cuts.length;j++){
    const last=pieces.at(-1),s=at(u,v,cuts[j-1]),t=at(u,v,cuts[j])
    if(inside(...at(s,t,.5),poly)){changed=true;if(last.length)pieces.push([]);continue}
    if(!last.length)last.push(...s)
    last.push(...t)
   }
  }
 })
 return changed?pieces.filter(a=>a.length>3):null
}
const yard=(c,g)=>{
 const r=c.rects.filter(r=>r[0]!=='tower'),u=[min(...r.map(r=>r[1]-r[3]/2))-g,max(...r.map(r=>r[1]+r[3]/2))+g],v=[min(...r.map(r=>r[2]-r[4]/2))-g,max(...r.map(r=>r[2]+r[4]/2))+g]
 return [[u[0],v[0]],[u[1],v[0]],[u[1],v[1]],[u[0],v[1]]].map(q=>place(c,...q))
}
const cut=(routes,poly)=>{
 const edge=boxOf(poly.flat())
 return routes.flatMap(r=>{const parts=apart(boxOf(r[2]),edge)?null:outside(r[2],poly);return parts?parts.map(a=>[r[0],r[1],a,...r.slice(3)]):[r]})
}
// Around every church, as far as the width of each road asks.
const spare=(roads,churches,margin)=>churches.reduce((list,c)=>{
 const yards=new Map(),around=w=>yards.get(w)||yards.set(w,yard(c,margin(w))).get(w)
 return list.flatMap(q=>cut([q],around(q[0])))
},roads)
export function planRoads(routes,year,lanes){
 const plans=ruled(year)
 // A carriageway passes a standing church, not through it.
 if(!plans.length)return year<1975?spare(routes,churchesAt(year).filter(c=>c.id!=='belfry'),w=>w*(year<1817?.31:.5)+1.5):routes
 // Before 1793 the streets of the White Town are only a projected outline on the engraving
 // of about 1770, and none is certain yet. 1793 has those of the survey of 1798. The first lanes of the list lie in the kremlin and
 // along its eastern wall. South of the canal the same grid was already built.
 const zones=plans.map(r=>r.area.zone)
 if(lanes)routes=routes.filter(r=>!pairs(r[2]).some(v=>zones.some(z=>z.has(...v))))
 else routes=zones.flatMap(z=>z.paths).reduce(cut,routes)
 const streets=plans.flatMap(({area,state})=>rowsIn(area.data.streets,state)),k=lanes?.97:.6
 const beside=churchesAt(year).filter(c=>kriusha.churches.includes(c))
 // The way through the gardens of Kriusha ended up under St Elijah of 1834: it stops at the yard.
 const out=spare(streets.map(s=>[s.w*k,0,s.a,'unclassified',s.name]),beside,w=>w*.5+1.5)
 if(W.plaza.years.includes(planYear(year))){
  const {at:[x,z],r}=W.plaza
  // A ring round the church, in short overlapping strips so that no seams show.
  for(let i=0;i<24;i++){
   const a=i*PI/12,q=t=>[x+(r-10)*cos(a)-t*sin(a),z+(r-10)*sin(a)+t*cos(a)]
   out.push([(r-22)*k,0,[...q(-6),...q(6)],'unclassified',''])
  }
 }
 // Where a street of the city map meets the plan with a small offset, join the ends.
 if(!lanes)for(const r of routes){
  const p=pairs(r[2])
  for(const v of [p[0],p.at(-1)])for(const s of streets)for(const w of [pairs(s.a)[0],pairs(s.a).at(-1)]){
   const l=hypot(v[0]-w[0],v[1]-w[1])
   if(l>.5&&l<24&&s.name===r[4])out.push([s.w*k,0,[...v,...w],'unclassified',s.name])
  }
 }
 return [...routes,...out]
}

// ---- Fences and the monastery wall
// By the legend a black line is an existing edge. Where no building is traced behind
// it, a plank fence closes the block. That it was a fence is an assumption.
const fences=new Map()
export function fencesAt(year,lots){
 const plans=ruled(year)
 if(!plans.length)return []
 if(fences.has(year))return fences.get(year)
 const out=[]
 for(const {area,state} of plans){
  if(area.id==='white')closing(state,lots,out)
  // Yards that lost their place to a dated house or a church lose the fence as well.
  const own=new Set(built(area,state).out.map(b=>b.key)),solid=lots.filter(b=>!own.has(b.key)).map(b=>pairs(b.a)).filter(p=>area.zone.has(...p[0]))
  for(const [a,b] of built(area,state).fences){
   if(hypot(a[0]-b[0],a[1]-b[1])<1.5||solid.some(p=>inside(...a,p)||inside(...b,p)||inside(...at(a,b,.5),p)||p.some((v,i)=>cross(a,b,v,p[(i+1)%p.length]))))continue
   out.push({type:'fence',a,b})
  }
 }
 fences.set(year,out)
 return out
}
function closing(state,lots,out){
 const solid=lots.map(b=>pairs(b.a)).filter(p=>covered(...p[0])).map(p=>({p,b:box(p)}))
 for(const b of rowsIn(W.blocks,state))if((b.black||b.gate)&&(!b.front||b.in1844)){
  const p=pairs(b.a),type=b.kind==='monastery'?'wall':b.kind==='convent'?'wall':'fence'
  for(const i of b.black)if(!b.front?.includes(i)){
   const u=p[i],v=p[(i+1)%p.length],L=hypot(v[0]-u[0],v[1]-u[1]),n=round(L/2),m=[-(v[1]-u[1])/L,(v[0]-u[0])/L]
   let from=null
   for(let j=0;j<=n;j++){
    const c=at(u,v,(j+.5)/n)
    const free=j<n&&!solid.some(({p,b})=>c[0]>b[0]-3&&c[0]<b[2]+3&&c[1]>b[1]-3&&c[1]<b[3]+3&&[-2,0,2].some(t=>inside(c[0]+m[0]*t,c[1]+m[1]*t,p)))
     &&!(b.gate&&hypot(c[0]-(b.gate[0]+b.gate[2])/2,c[1]-(b.gate[1]+b.gate[3])/2)<2.6)
     // One gate for each side of a fenced block.
     &&!(type==='fence'&&n>8&&Math.abs(j-round(n*.4))<1)
    if(free&&from==null)from=j
    if(!free&&from!=null){if(j-from>1)out.push({type,a:at(u,v,from/n),b:at(u,v,j/n)});from=null}
   }
  }
 }
}

// ---- Volumes. `g` holds the drawing helpers of model.js, see sketch() there.
const white=0xf3ecdc,trim=0xfffaf0,shade=0xd8c6a8,glass=0x2c4450,slate=0x596862,dark=0x3d4a4b,iron=0x6d4a35,gold=0xf0bb45,brick=0xa9614a
export function buildTown(g,year,lots){
 for(const c of churchesAt(year)){
  g.next()
  const f=frame(g,c)
  forms[c.id](f,c,year,new Map(partsAt(c,year).map(([n,...r])=>[n,r])))
 }
 if(!ruled(year).length)return
 for(const {type,a:[x,z],b:[X,Z]} of fencesAt(year,lots)){
  g.next()
  if(type==='wall'){g.line(x,z,X,Z,0,1,3.7,white);g.line(x,z,X,Z,3.7,1.4,.35,shade)}
  else g.line(x,z,X,Z,0,.16,2.1,0x8c6a4b)
 }
 for(const {x,z,a,depth} of gatesAt(year)){
  g.next()
  g.vault(x,z,a,0,3.2,2.3,5.4,depth)
  for(const s of [-1,1])g.box(x-sin(a)*s*2.1,z+cos(a)*s*2.1,0,depth,1.02,5.4,white,a)
  g.box(x,z,5.4,depth+.4,5.6,.4,iron,a)
 }
 // Churches on the plan whose form is unknown: blank walls, a low roof, a cross.
 for(const m of massesIn(planYear(year),year)){
  g.next()
  const p=pairs(m.a),x=p.reduce((s,v)=>s+v[0]/4,0),z=p.reduce((s,v)=>s+v[1]/4,0),up=(v,y,k=1)=>[x+(v[0]-x)*k,y,z+(v[1]-z)*k]
  p.forEach((v,i)=>{
   const w=p[(i+1)%4]
   g.quad(up(v,0),up(w,0),up(w,m.h),up(v,m.h),white)
   g.quad(up(v,m.h,1.03),up(w,m.h,1.03),up(w,m.h+2,.3),up(v,m.h+2,.3),slate)
  })
  g.quad(...p.map(v=>up(v,m.h+2,.3)),slate)
  if(m.cross)g.cross(x,z,m.h+1.9,.8)
 }
 g.next()
 const t=W.tower,[x,z]=t.at,h=t.height
 g.lathe(x,z,0,[[0,3.9],[5.2,3.6],[5.2,4],[5.6,4],[5.6,3.2],[9,3.1],[9,3.6],[9.4,3.6],[h-2.6,.5]],white,8,PI/8)
 for(let i=0;i<8;i++)g.arch(x+2.92*cos(i*PI/4),z+2.92*sin(i*PI/4),6.4,.8,1.9,i*PI/4,glass)
 onion(g,x,z,h-2.7,.8,h,slate)
}
function onion(g,x,z,y,r,top,k){
 g.lathe(x,z,y,[[0,r*.55],[.2*r,r*.86],[.6*r,r],[.95*r,r*.86],[1.35*r,r*.42],[1.9*r,.06]],k,10)
 // The cross reaches the height given in the table.
 const s=(top-y-1.75*r)/4
 if(s>.05)g.cross(x,z,y+1.75*r,s)
}
// Local axes of a church: u to the east along the nave, v to the south.
function frame(g,c){
 const p=(u,v)=>place(c,u,v),a=c.turn
 const at=(u,v,y)=>{const [x,z]=p(u,v);return [x,y,z]}
 const f={g,p,a,
  box:(u,v,y,w,d,h,k)=>g.box(...p(u,v),y,w,d,h,k,a),
  // Body with plinth and cornice.
  body(u,v,y,w,d,h,k=white,t=trim){f.box(u,v,y,w,d,h,k);if(!y)f.box(u,v,0,w+.4,d+.4,.7,shade);f.box(u,v,y+h-.5,w+.6,d+.6,.5,t)},
  hip(u,v,y,w,d,h,k,rest=.12){
   const q=[[-1,-1],[1,-1],[1,1],[-1,1]],o=q.map(([s,t])=>at(u+s*w/2,v+t*d/2,y)),i=q.map(([s,t])=>at(u+s*w/2*rest,v+t*d/2*rest,y+h))
   o.forEach((a,j)=>g.quad(a,o[(j+1)%4],i[(j+1)%4],i[j],k));g.quad(...i,k)
  },
  gable(u,v,y,w,d,h,k){
   for(const s of [-1,1])g.quad(at(u-w/2,v+s*d/2,y),at(u+w/2,v+s*d/2,y),at(u+w/2,v,y+h),at(u-w/2,v,y+h),k)
   for(const s of [-1,1])g.tri(at(u+s*w/2,v-d/2,y),at(u+s*w/2,v+d/2,y),at(u+s*w/2,v,y+h),white)
  },
  // Arched window on a wall whose normal is the local direction q.
  window(u,v,y,w,h,q,k=glass,t=trim){
   if(t)g.arch(...p(u+.05*cos(q),v+.05*sin(q)),y-.25,w+.6,h+.55,a+q,t)
   g.arch(...p(u+.1*cos(q),v+.1*sin(q)),y,w,h,a+q,k)
  },
  // n openings on each long side of a body.
  sides(u,v,y,w,d,n,s,h,k=glass,t=trim){for(let i=0;i<n;i++)for(const e of [-1,1])f.window(u+((i+.5)/n-.5)*w,v+e*d/2,y,s,h,e*PI/2,k,t)},
  lathe:(u,v,y,path,k,n=8,turn=PI/8,squeeze)=>g.lathe(...p(u,v),y,path,k,n,a+turn,squeeze),
  drum(u,v,y,r,h,n,k=white,t=trim){
   f.lathe(u,v,y,[[0,r],[h-.5,r],[h-.5,r+.35],[h,r+.35],[h,0]],k,n,PI/n)
   for(let i=0;i<n;i++){const q=i*2*PI/n,e=r*cos(PI/n);f.window(u+e*cos(q),v+e*sin(q),y+h*.16,r*.32,h*.6,q,glass,t)}
  },
  apse(u,v,r,h,k=white){f.lathe(u,v,0,[[0,r],[h,r],[h,r+.25],[h+.3,r+.25],[h+r*.55,.1]],k,12,0)},
  onion:(u,v,y,r,top,k=slate)=>onion(g,...p(u,v),y,r,top,k)
 }
 return f
}
// Shapes follow photographs of about 1890–1918, sizes were read by eye, ±15–25 %.
const forms={
 ...shrines,...parishForms,...lostShrines,...rebuiltForms,
 // Tall cube, low roof, octagonal drum, three apses, long refectory, two turrets.
 nativity(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('cube')
  f.body(u,0,0,w,d,25);f.box(u,0,12.2,w+.3,d+.3,.4,trim)
  f.hip(u,0,25,w+.8,d+.8,2.6,slate,.45)
  for(let q=0;q<4;q++)for(const t of [-5.2,0,5.2]){
   const n=q*PI/2,s=w/2,x=u+s*cos(n)-t*sin(n),z=s*sin(n)+t*cos(n)
   f.window(x,z,15,2,6.4,n)
   if(q)f.window(x,z,4,1.7,4.6,n)
   // Shell frieze under the eaves.
   f.window(x,z,23,3.6,1.8,n,shade,null)
  }
  f.drum(u,0,27,4.1,6.2,8)
  f.lathe(u,0,33.2,[[0,4.5],[1.1,4],[2,2.8],[2.5,1],[3.3,.8]],slate)
  f.onion(u,0,36.3,1.05,H)
  const [a]=r.get('apse')
  for(const v of [-5.2,0,5.2]){f.apse(a-1.6,v,2.9,12.5);f.window(a+1.3,v,6,1.3,3.6,0)}
  f.onion(a-.7,0,14.2,.75,17.6)
  const [b,,l,e]=r.get('refectory')
  f.body(b,0,0,l,e,10.5);f.hip(b,0,10.5,l+.6,e+.6,2.8,slate,.35)
  f.sides(b,0,2,l,e,4,1.5,2.6);f.sides(b,0,6.2,l,e,4,1.5,3)
  for(const v of [-4.6,4.6]){f.drum(b-5,v,10.5,1.5,4.2,8);f.onion(b-5,v,14.7,1.35,19)}
  const [q,,m,o]=r.get('porch')
  f.body(q,0,0,m,o,8);f.gable(q,0,8,m,o,2,slate);f.window(q-m/2,0,.3,2.2,3.8,PI);f.window(q-m/2,0,5,2.6,2.2,PI)
 },
 // Two-tier drum with six high windows below and ovals above, a hexagonal belfry.
 exaltation(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('cube')
  f.body(u,0,0,w,d,17);f.hip(u,0,17,w+.7,d+.7,1.8,dark,.62)
  f.sides(u,0,2.4,w,d,3,1.5,4);f.sides(u,0,9,w,d,3,1.6,5.4)
  f.drum(u,0,18.4,4.9,6,6);f.drum(u,0,24.4,4.2,3.2,4)
  f.lathe(u,0,27.6,[[0,4.6],[1.7,1.2],[2.6,.85]],dark)
  f.onion(u,0,30,1.25,H,dark)
  const [a]=r.get('apse');f.apse(a-1.5,0,3.9,9,white)
  const [b,,l,e]=r.get('link')
  f.body(b,0,0,l,e,7.5);f.gable(b,0,7.5,l,e+.6,2.4,dark);f.sides(b,0,2,l,e,2,1.3,3.4)
  const [t]=r.get('tower')
  let y=0
  for(const [R,h] of [[5,11.5],[4.4,8.7],[3.8,6.6]]){
   f.lathe(t,0,y,[[0,R],[h-.7,R],[h-.7,R+.5],[h,R+.5],[h,0]],white,6,PI/6)
   for(let i=0;i<6;i++){const q=i*PI/3,s=R*.866;f.window(t+s*cos(q),s*sin(q),y+(y?1:.4),R*.5,h*.68,q,y?dark:glass)}
   y+=h
  }
  f.lathe(t,0,y,[[0,4.2],[.9,4.4],[2,3.4],[3,1.5],[3.6,1.1],[4.3,1.3],[4.9,.4]],dark,12)
  f.g.cross(...f.p(t,0),y+4.7,(H-y-4.7)/4)
  for(const n of ['south','north'])if(r.has(n)){
   const [a,v,l,e]=r.get(n);f.body(a,v,0,l,e,6);f.hip(a,v,6,l+.4,e+.4,1.4,dark,.4);for(const t of [-3,0,3])f.window(a+t,v+Math.sign(v)*e/2,1.8,1.3,2.9,Math.sign(v)*PI/2)
  }
 },
 // Stepped pyramid over the cube, small drum, bell-shaped cupola and a ball.
 smolenskaya(f,c,year,r){
  const H=c.height,bell=(u,y,s,top)=>{
   f.lathe(u,0,y,[[0,1.75*s],[.3*s,1.8*s],[1*s,1.35*s],[1.9*s,.8*s],[2.7*s,.6*s],[3.1*s,.12*s]],dark,12)
   f.lathe(u,0,y+2.9*s,[[0,.1],[.35*s,.42*s],[.7*s,.1]],gold,8)
   f.g.cross(...f.p(u,0),y+3.5*s,(top-y-3.5*s)/4)
  }
  const [u,,w,d]=r.get('cube')
  f.body(u,0,0,w,d,7.4)
  for(let i=0;i<4;i++){const s=8.6-1.75*i;f.box(u,0,7.4+i*1.1,s,s,1.1,i%2?trim:white);f.box(u,0,8.3+i*1.1,s+.35,s+.35,.2,dark)}
  f.sides(u,0,3.4,w,d,2,1.3,2.7);f.window(u+w/2,3.1,3.4,1.1,2.6,0)
  f.drum(u,0,11.8,1.35,2.2,6);bell(u,14,1,H)
  const [a]=r.get('apse');for(const v of [-2.8,0,2.8])f.apse(a-.7,v,1.55,3.8)
  const [b,,l,e]=r.get('refectory')
  f.body(b,0,0,l,e,5);f.gable(b,0,5,l,e+.5,2,dark);f.window(b-l/2,0,.3,1.7,3,PI)
  if(!r.has('north'))f.sides(b,0,1.6,l,e,3,1.2,2.2)
  for(const n of ['north','south'])if(r.has(n)){
   const [a,v,l,e]=r.get(n);f.body(a,v,0,l,e,4.6);f.hip(a,v,4.6,l+.4,e+.4,1,dark,.5);for(const t of [-4.2,0,4.2])f.window(a+t,v+Math.sign(v)*e/2,1.5,1.2,2.2,Math.sign(v)*PI/2)
  }
  if(r.has('tower')){
   const [t,,l]=r.get('tower')
   f.body(t,0,0,l,l,5.2);f.body(t,0,5.2,l*.78,l*.78,4.6)
   for(let q=0;q<4;q++){const n=q*PI/2;f.window(t+l/2*cos(n),l/2*sin(n),.4,2,3.4,n);f.window(t+l*.39*cos(n),l*.39*sin(n),5.8,1.8,3,n,dark)}
   bell(t,9.8,1.15,15.5)
  }
 },
 // Two-light brick cube and a big faceted drum. After the fire of 1918 bare brick,
 // roofs gone, only the ribs of the cupola left.
 entry(f,c,year,r){
  const burnt=year>=c.burnt,k=burnt?brick:white,top=burnt?0x4a332b:slate,H=c.height
  const [u,,w,d]=r.get('cube')
  // Without a roof the walls end in a dark hollow.
  const open=(u,v,w,d,h)=>{f.body(u,v,0,w,d,h,k,burnt?0xc4a78c:trim);if(burnt)f.box(u,v,h-.1,w-1.2,d-1.2,.16,0x2f2623)}
  open(u,0,w,d,10.2);if(!burnt)f.hip(u,0,10.2,w+.6,d+.6,1.2,top,.7)
  f.sides(u,0,1.6,w,d,2,1.5,3);f.sides(u,0,6,w,d,2,1.5,3)
  f.drum(u,0,10.2,3.8,4.6,8,k)
  if(!burnt)f.lathe(u,0,14.8,[[0,4.3],[1.2,1.5]],top)
  // Openwork cupola: eight ribs.
  for(let i=0;i<8;i++){
   const q=i*PI/4
   for(const [y,R,h,s] of [[15.9,1.35,1,.2],[16.8,1,.9,.2]])f.box(u+R*cos(q),R*sin(q),y,.2,s,h,iron)
  }
  if(burnt)for(let i=0;i<8;i++){const q=i*PI/4;f.box(u+2.5*cos(q),2.5*sin(q),14.8,.22,.22,1.2,iron)}
  f.onion(u,0,17.6,.85,H,burnt?iron:slate)
  const [a]=r.get('apse');f.apse(a-1.8,0,3.8,7,k)
  const [b,,l,e]=r.get('refectory')
  open(b,0,l,e,6.4);if(!burnt)f.hip(b,0,6.4,l+.5,e+.5,1.9,top,.4)
  f.sides(b,0,1.6,l,e,3,1.5,3.2);f.window(b-l/2,0,.3,2.2,4,PI)
  if(!burnt){f.lathe(b+4,4,6.4,[[0,.8],[2.2,.8]],white,8);f.onion(b+4,4,8.6,.8,12)}
  const [q,v,m,o]=r.get('south');open(q,v,m,o,4.6);if(!burnt)f.hip(q,v,4.6,m+.4,o+.4,1,top,.4)
  if(r.has('tower')){
   const [t,s,m]=r.get('tower')
   f.body(t,s,0,m,m,8.6,k);f.body(t,s,8.6,5.4,5.4,6,k)
   for(let j=0;j<4;j++){const n=j*PI/2;f.window(t+m/2*cos(n),s+m/2*sin(n),.4,2.4,5,n);f.window(t+2.7*cos(n),s+2.7*sin(n),9.4,2.2,4,n,dark)}
   f.lathe(t,s,14.6,[[0,3.9],[1,2],[1.6,.8],[6,.1]],top,8)
   f.g.cross(...f.p(t,s),20.4,.5)
  }
 },
 // Cube over an arched gate, paired half-columns, wide dome with a glazed lantern.
 gate(f,c){
  const H=c.height,[w,arch]=[12,4.4],pier=(w-arch)/2
  for(const s of [-1,1])f.box(0,s*(arch+pier)/2,0,w,pier,7,white)
  f.g.vault(...f.p(0,0),f.a,0,arch,2.9,7,w)
  f.body(0,0,7,w,w,8);f.box(0,0,6.8,w+.5,w+.5,.4,trim)
  for(let q=0;q<4;q++){
   const n=q*PI/2,e=(t,o=0)=>[(w/2+o)*cos(n)-t*sin(n),(w/2+o)*sin(n)+t*cos(n)]
   for(const t of [-2.6,2.6]){
    f.window(...e(t),8,1.5,3.3,n)
    // Octagonal window above.
    const [x,z]=f.p(...e(t,.1)),y=13,R=.75,v=i=>[x-R*cos(i*PI/4+.39)*sin(f.a+n),y+R*sin(i*PI/4+.39),z+R*cos(i*PI/4+.39)*cos(f.a+n)]
    for(let i=0;i<8;i++)f.g.tri([x,y,z],v(i),v(i+1),glass)
   }
   for(const t of [-5.5,-4.6,4.6,5.5])f.lathe(...e(t,.1),.7,[[0,.34],[13.4,.3]],trim,6)
  }
  f.lathe(0,0,15,[[0,5.6],[.8,5.6],[2.4,5.3],[4,4.3],[5.2,2.8],[5.7,1.5]],slate,16)
  f.drum(0,0,20.6,1.35,3.4,8);f.lathe(0,0,24,[[0,1.7],[.9,1.2],[1.4,.3]],slate)
  f.g.cross(...f.p(0,0),25.2,(H-25.2)/4)
 },
 // Three faceted tiers on a gate block. Only the total height is documented.
 belfry(f,c){
  const H=c.height,w=14,arch=4.6,pier=(w-arch)/2
  for(const s of [-1,1])f.box(0,s*(arch+pier)/2,0,w,pier,8,white)
  f.g.vault(...f.p(0,0),f.a,0,arch,4,8,w)
  f.body(0,0,8,w,w,4)
  for(let q=0;q<4;q++)for(const t of [-4.6,4.6]){const n=q*PI/2;f.window(w/2*cos(n)-t*sin(n),w/2*sin(n)+t*cos(n),2,1.6,4.6,n)}
  let y=12
  for(const [r,h] of [[6.2,13.5],[5.1,12],[4,10]]){
   f.lathe(0,0,y,[[0,r+.4],[.8,r+.4],[.8,r],[h-1,r],[h-1,r+.7],[h,r+.7],[h,0]],white)
   for(let i=0;i<8;i++){
    const q=i*PI/4,e=r*cos(PI/8);f.window(e*cos(q),e*sin(q),y+1.6,r*.42,h*.62,q,dark)
    f.lathe(r*cos(q+PI/8),r*sin(q+PI/8),y+.8,[[0,.3],[h-1.8,.26]],trim,6)
   }
   y+=h
  }
  f.lathe(0,0,y,[[0,4.5],[1.2,4.3],[2.6,3.2],[3.4,1.5],[4.4,1.2]],slate,12)
  f.onion(0,0,y+4.2,1.7,H,gold)
 }
}
