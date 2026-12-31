import shores from './shores.json'
// X east, Z south, metres. See FORTIFICATIONS.md for sources and uncertainties.
// The stone Kremlin, the adjoining posad, the grain yard and the outer rampart
// are independent works. Do not scale one to simulate expansion of another.
export const core=[[-335,209],[-258,95],[4,-63],[222,-136],[200,36],[182,195],[-70,208],[-335,209]]
// Traced from the survey of May 1798, registered on 75 points (research/before-1800).
// 1 = opening,
// 2 = bend without a tower. Which side each gate faced comes from Gmelin and Olearius:
// four to the north, one to the east, two to the south. The survey names them all but the
// bricked-up Kabatskie (belt[1], assumed) and the ruined Reshetochnye (belt[12], the breach).
export const belt=[core[3],[333,-206,1],[432,-234,1],[608,-206,2],[696,-194,1],[857,-146,1],[1033,-115],[1092,-45,2],[1107,62,1],[1112,201],[916,246],[642,270],[474,284,1],[372,294,2],[267,304,1],[191,277],core[5]]
// 1760 separates two render states. It is not a recorded demolition date.
export const fortified=y=>y>=1631&&y<1760
const earthWest=[[-799,702],[-548,988],[-459,1129],[-106,1064],[209,806],[320,850],[647,800],[980,936]]
const earthEast=[[1128,940],[1263,815],[1636,672],[1792,552],[1934,448]]
const yard=[core[6],[-67,242,1],[-65,275],[104,266], [181,268],core[5]]
export const stores=[[-12,220,82,11],[106,217,96,11],[22,251,76,10],[112,245,65,11]]
export const nikAngle=-.431
const split=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
// Supply the same wall runs to the 2D plan and the mesh builder. Openings
// remove actual wall fabric. The original ground plan is not a clipping mask.
export function defensesAt(y){
 const wood=y<1582,full=fortified(y)
 const outer=y>=1722&&y<=1744?[earthWest,earthEast]:[]
 const yardHere=y>=1631&&y<1825
 const enclosure=[],curtain=[],towers=[]
 // Keep the 8 m passages open in the 3D model, the plan and the
 // projected overview. Retain the original ends for the gate meshes.
 const add=(a,b,type,work='town')=>{
  const length=Math.hypot(b[0]-a[0],b[1]-a[1])
  const start=a[2]===1?4:0,end=length-(b[2]===1?4:0)
  enclosure.push({a,b,type,work,start,end,from:split(a,b,start/length),to:split(a,b,end/length)})
 }
 if(full)for(let j=1;j<belt.length;j++)add(belt[j-1],belt[j],'white')
 else if(y>=1760&&y<1826){
  // The junctions still appear on the 1798 and 1810 plans. Vorobyev
  // dates removal of the adjoining southern masonry specifically to 1825.
  if(y<1825){
   add(belt[15],belt[16],'ruin')
   if(y<1817)add(belt[14],belt[15],'ruin')
  }
  add(belt[0],y<1817?belt[1]:split(belt[0],belt[1],.36),'ruin')
  if(y<1801){
   // In 1798 the northern and eastern sides still stand, a palisade replaces most of the south.
   for(let j=2;j<=9;j++)add(belt[j-1],belt[j],'ruin')
   add(belt[11],belt[12],'ruin')
   for(const j of [10,11,13,14])add(belt[j-1],belt[j],'pale')
  }else if(y<1817){
   add(belt[1],belt[2],'ruin')
   add(belt[2],split(belt[2],belt[3],.4),'ruin')
   add(belt[4],belt[5],'ruin')
   add(belt[5],split(belt[5],belt[6],.69),'ruin')
   add(belt[6],belt[7],'ruin')
   // The houses of the plan of 1810 stand on the line of the eastern wall.
  }
 }
 if(yardHere)for(let j=1;j<yard.length;j++){
  const type=y<1760?'yard':j===1||j===5?'ruin':'pale'
  add(yard[j-1],yard[j],type,'yard')
 }
 const gone=y>=1765&&y<1813
 const cuts=[[],[],[],[],[],[],[]]
 // Distances are along the segment, measured from its first point.
 const cut=(j,d,r)=>cuts[j].push([d-r,d+r])
 const len=j=>Math.hypot(core[j+1][0]-core[j][0],core[j+1][1]-core[j][1])
 const gateClear=wood?3.4:y>=1910?17.42:gone?7:4.51
 cut(3,len(3),gateClear);cut(4,0,gateClear)
 if(!wood){
  const half=y>=1738?10.35:5.7
  cut(1,len(1),half);cut(2,0,half)
  if(y>=1790&&y<1813)cut(3,len(3)-32,6)
  if(y>=1765&&y<1813)cut(5,63,8)
  if(y>=1835&&y<1843){cut(6,43,21);cut(5,80,37)}
 }
 for(let j=0;j<7;j++){
  const d=len(j)
  let t=0
  for(const [a,b] of [...cuts[j],[d,d]].sort((a,b)=>a[0]-b[0])){
   if(a>t)curtain.push({a:split(core[j],core[j+1],t/d),b:split(core[j],core[j+1],a/d),j})
   t=Math.max(t,b)
  }
 }
 for(const i of [0,1,2,3,4,5,6]){
  if(i===5&&y>=1828&&y<1843||i===4&&gone)continue
  const type=wood?'timber':i===1?(y>=1958&&y<1966?'base':y>=1896&&y<1958?'watch':y>=1800&&y<1896?'standard':'red'):
    i===3?'artillery':i===2?'nikolsky':i===4?'bell':i===5?'bishop':i===6?'grain':'crimea'
  const size=wood?9:[13,18,y>=1738?21:11,12.7,y>=1910?34.6:13,y>=1843?8.4:14,9.3][i]
  towers.push({i,type,size,p:core[i]})
 }
 return {wood,full,outer,yardHere,enclosure,curtain,towers,artTeeth:y>=1791&&y<1843?0:5}
}
const banks=[[-1350,-260,-280,-980,390,-1030,210,-375,50,-182,-207,-22,-480,170,-900,370],
 [227,514,281,443,368,389,459,391,505,426,505,566,449,627,371,655,275,620],
 [492,463,509,399,622,342,726,357,782,414,790,484,716,531,598,554,501,532]]
// The river by the plans of 1786, 1810, 1820, 1836, the 1870s and 1901. Built by
// research/volga/tools/shores.py, see KOSA.md for what is assumed. No measured plan is older
// than 1786, so it serves the earlier years too. Today's river returns with the sources of 1942.
const rivers=[[1798,'1786'],[1817,'1810'],[1828,'1820'],[1871,'1836'],[1891,'1880'],[1926,'1901']],river=y=>rivers.find(([to])=>y<to)?.[1]
// Today's harbour and ponds between the old banks were open river or sand.
const later=([ring])=>ring.every((v,i)=>i%2?v>-1420&&v<2600:v>-2350&&v<-60)
// Every water of a year. rings: the outline, then the islands in it. over: lies on top of others.
export function watersAt(year,D){
 const own=shores[river(year)],now=D.w.filter(([canal,rings])=>isWater(year,canal,rings)&&!(own&&!canal&&(rings.length>5||year<1828&&later(rings))))
 const over=(year<1744?banks:year<1777?banks.slice(0,1):[]).map(a=>[a])
 return [...now.map(w=>w[1]),...own||[]].map(rings=>({rings,over:false})).concat(over.map(rings=>({rings,over:true})))
}
// Streets aligned with the two axes of the old trade quarter.
export function lanes(y,D){
 if(y>=1817)return D.r
 let roads=[[4,false,[-151,152,-8,140,60,121,121,68,200,36]],[4,false,[77,-15,94,76,93,125,108,193]]]
 if(y>=1582)roads.push([10,false,[225,41,435,62,549,75,672,84,846,102,1000,90,1107,62]],[8,false,[244,-112,225,41,212,162,267,304]])
 if(y>=1636)roads.push([8,false,[246,-60,450,-69,715,-58,942,-30,1107,62]],[8,false,[255,165,475,185,701,171,905,142,1060,110]],[7,false,[432,-234,441,-67,467,68,474,284]],[7,false,[857,-146,872,97,905,142]],[7,false,[696,-194,700,-60,697,60,701,171]],[6,false,[267,304,350,55,333,-206]])
 if(y>=1631)roads.push([6,false,[4,-63,36,-8,94,76]])
 // Outside the walls: from the eastern gate, and from the south-western one to the Volga.
 if(y>=1636)roads.push([7,false,[1107,62,1210,72,1330,92,...y>=1701?[1430,96,1520,104]:[]]],[6,false,[267,304,212,322,60,356,-75,372]])
 return roads
}
// Both run hundreds of thousands of times for a year, hence no destructuring.
export function lineDistance(x,z,points){
 let r=Infinity
 for(let j=1;j<points.length;j++){
  const a=points[j-1],b=points[j],u=a[0],v=a[1],dx=b[0]-u,dz=b[1]-v
  const p=Math.min(1,Math.max(0,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz))),X=x-u-p*dx,Z=z-v-p*dz
  r=Math.min(r,X*X+Z*Z)
 }
 return Math.sqrt(r)
}
export function inside(x,z,path){
 let result=false,q=path[path.length-1]
 for(let i=0;i<path.length;i++){
  const p=path[i],b=p[1],d=q[1]
  if((b>z)!==(d>z)&&x<p[0]+(z-b)*(q[0]-p[0])/(d-b))result=!result
  q=p
 }
 return result
}
export function oldLots(y,roads){
 const paths=roads.map(([,,p])=>p.flatMap((x,i)=>i%2?[]:[[x,p[i+1]]]))
 const lots=[]
 for(let j=0;j<20;j++)for(let i=0;i<48;i++){
  const n=i*263+j*317,x=258+i*18+3*Math.sin(n),z=-196+j*25+Math.cos(n*25)*4
  if(!inside(x,z,belt)||lineDistance(x,z,belt)<20||paths.some(a=>lineDistance(x,z,a)<14))continue
  if(y===1582&&(x>505||z< -70||z>183)||y<1582||Math.sin(n*.059)>(y<1670?.65:.94))continue
  lots.push([x,z,n])
 }
 return lots
}
// Point test for the water drawn in a given year. Edges are kept in 64 m rows,
// so hundreds of points cost less than a millisecond. Build it once per year.
export function waterAt(year,D){
 const shapes=watersAt(year,D).map(w=>w.rings)
 const areas=shapes.map(rings=>{
  const rows=new Map()
  for(const p of rings)for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
   const from=Math.floor(Math.min(p[i+1],p[j+1])/64),to=Math.floor(Math.max(p[i+1],p[j+1])/64)
   for(let k=from;k<=to;k++){if(!rows.has(k))rows.set(k,[]);rows.get(k).push(p[i],p[i+1],p[j],p[j+1])}
  }
  return rows
 })
 return (x,z)=>areas.some(rows=>{
  const e=rows.get(Math.floor(z/64))||[]
  let result=false
  for(let i=0;i<e.length;i+=4)if((e[i+1]>z)!=(e[i+3]>z)&&x<e[i]+(z-e[i+1])*(e[i+2]-e[i])/(e[i+3]-e[i+1]))result=!result
  return result
 })
}
function isWater(year,canal,rings){
 if(canal&&year<1817)return false
 const [x,z]=rings[0]
 if(year<1975&&x>-415&&x<195&&z>220&&z<319&&rings[0].length<40)return false
 // A small basin on the embankment, no source shows it before the city of today.
 if(year<1975&&x>-290&&x<-260&&z>-295&&z<-265&&rings[0].length<40)return false
 return true
}
