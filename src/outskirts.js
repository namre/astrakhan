// The outskirts of 1880-1925: the right bank, the Tsarev quarter, the slopes south of the
// canal quarter, Selenie, the rows towards the Bolda, the quarter beyond the Kutum.
// The base is Rudnev's survey plan of 1901, where the shading means a built-up block. The
// sheet lies on today's map by 46 street corners: 11-15 m in the city, 27 m on the right
// bank, not measured further out. outskirts.py picks the blocks and makes outskirts.json.
// year:   1880 for a block on the plans of 1867-1885 or 1884, 1896 for one on the plan
//         of 1896, else 1900. It dates the block, never the house.
// axes:   today's streets in the gaps between the blocks. Widths and paving are guesses.
// paths:  the middle of a gap where no street of today runs.
// houses: today's small houses inside a block that the register dates by 1917.
// lots:   the shading does not say where a house stood. These rows are assumed.
import S from './outskirts.json'
import {yieldTo} from './satellite'
const {PI,cos,sin,hypot}=Math
export const OUTER=-500000,ROAD=-40000
export const outskirtYear=year=>year>=1880&&year<1926
export const outerRoad=index=>index<=ROAD
export const outskirts=S
// The part of a line between two distances from its start, in metres.
function part(p,from,to){
 const out=[];let at=0
 for(let i=2;i<p.length;i+=2){
  const [x,z,X,Z]=p.slice(i-2,i+2),L=hypot(X-x,Z-z),on=s=>[x+(X-x)*(s-at)/L,z+(Z-z)*(s-at)/L]
  if(L&&at+L>from&&at<to){
   if(!out.length)out.push(...on(Math.max(from,at)))
   out.push(...on(Math.min(to,at+L)))
  }
  at+=L
 }
 return out
}
let made
function build(D){
 const roads=[],lots=[]
 for(let i=0;i<S.axes.length;i+=6){
  const [from,to,j,a,b,w]=S.axes.slice(i,i+6)
  roads.push([from,to,[w,0,part(D.r[j][2],a,b),'unclassified','',ROAD-i/6]])
 }
 S.paths.forEach(([from,to,...p],i)=>{
  for(let j=2;j<p.length;j++)p[j]+=p[j-2]
  roads.push([from,to,[6,0,p,'unclassified','',ROAD-5000-i]])
 })
 let n=0
 for(const [from,trade,rows] of S.lots){
  let x=0,z=0,a=0
  for(let i=0;i<rows.length;i+=4,n++){
   x+=rows[i];z+=rows[i+1];a+=rows[i+2]
   const l=Math.floor(rows[i+3]/100)/4,d=rows[i+3]%100/4,u=cos(a*PI/180),v=sin(a*PI/180)
   // One house in six has a second floor, none in the smiths' and coopers' rows. A guess.
   const tall=!trade&&(n*2654435761>>>0)%6===0
   lots.push([from,{key:OUTER-n,a:[[-l,-d],[l,-d],[l,d],[-l,d]].flatMap(([p,q])=>[x+p*u-q*v,z+p*v+q*u]),h:(tall?6.4:3.4)+(n*40503>>>0)%9*.07,kind:'context',style:tall?'town':'timber',outer:1}])
  }
 }
 const houses=S.houses.flatMap(([from,...keys])=>keys.map(i=>[from,{key:i,a:D.b[i][2],h:D.b[i][0]>=6?6.7:3.7,kind:'context',style:D.b[i][0]>=6?'town':'timber',outer:1}]))
 return made={D,roads,houses,lots}
}
const data=D=>made?.D===D?made:build(D)
export function outskirtRoads(year,D){
 return outskirtYear(year)?data(D).roads.filter(([from,to])=>from<=year&&year<=to).map(r=>r[2]):[]
}
// The assumed houses give way to everything that other plans and years put there.
export function outskirtHouses(known,year,D){
 if(!outskirtYear(year))return known
 const {houses,lots}=data(D),used=new Set(known.map(b=>b.key)),of=rows=>rows.filter(r=>r[0]<=year).map(r=>r[1])
 return [...known,...of(houses).filter(b=>!used.has(b.key)),...yieldTo(of(lots),known)]
}
// The yards of the plans of 1820 and 1836 fill the gaps, but do not crowd the rows of 1901.
export function spaced(yards,known){
 const at=b=>{let x=0,z=0;for(let i=0;i<b.a.length;i+=2){x+=b.a[i];z+=b.a[i+1]}return [2*x/b.a.length,2*z/b.a.length]}
 const rows=known.filter(b=>b.outer).map(at)
 return rows.length?yards.filter(b=>{const [x,z]=at(b);return !rows.some(r=>Math.abs(r[0]-x)<15&&hypot(r[0]-x,r[1]-z)<15)}):yards
}
// Our guess stands on the outline of a house of today. For the card of that house.
export const guessed=(key,year)=>outskirtYear(year)&&S.houses.some(([from,...keys])=>from<=year&&keys.includes(key))
