import {nikLots} from './nikolskayaLots'
import {blocksAt,streetsAt,sitedFrom,onPhoto,planMass} from './blocks'
import {frontViews} from './stops'
import {isOpen,temples} from './dated'
// Reuse one immutable outline per site in every time slice and on both maps.
// An index is meaningful only against the pinned OSM dataset. check.mjs checks its fingerprint.
import A from './atlas.json'
import {lanes,oldLots} from './fortifications'
import {planYear,planRoads,planLots,churchLots,between,after1960,inTown,onSide,notOld} from './whitetown'
import {oldTownLots} from './oldTown'
import {kriushaAt,paved,absent} from './kriusha'
import {outskirtRoads,outskirtHouses,spaced} from './outskirts'
import {roads42,houses42,planned42} from './city1942'
import {satelliteYear,free,placeOpen,yieldTo,occupied,firstBuilt} from './satellite'
import {lostLots} from './leisure'
import {goneLots} from './gone'
import {groundOf} from './monuments20'
import {stationLots} from './landmarks20'
import {cinemaLots} from './soviet20'
import {childhoodLots,laterHouse} from './childhood'
import {postwar,roads58,shellLots} from './city1958'
import {squareHouse} from './oblupinskaya'
import {yearOf,heightOf,stageAt,rooflessAt,correctedLives,homes,recordByIndex} from './register'
export const catalogue=A.houses
export {recordByIndex}
export const modernSource=i=>A.lists[i]
export const footprint=(D,i)=>A.corrected[i]||D.b[i][2]
export const yards=i=>A.holes[i]||[]
const skip=new Set(A.skip)
export const GATE=[200,36], CATHEDRAL=[159,67], LIBRARY=[335,-19], THEATRE=[4,-366]
const stone=0x988779,plank=0xac8055,earth=0xc0a176
export const surfaceColours={asphalt:0x66666a,concrete:0x9d998f,gravel:0xbba888,earth,sand:0xd5b588,stone,wood:plank,tiles:0xc6aea0,unclassified:0xb39b80,plain:0x9c9082}
const contemporary={ground:'earth',unpaved:'earth',earth:'earth',sand:'sand',gravel:'gravel',compacted:'earth',paving_stones:'tiles',paving_tile:'tiles',unhewn_cobblestone:'stone',concrete:'concrete',asphalt:'asphalt',wood:'wood'}
// Maps establish corridors. A street colour with unknown material is intentionally neutral.
export function roadsAt(y,D){
 if(y>=1975)return D.r.map(([w,b,p],i)=>{
  const name=corridors(y).find(c=>A.railsOn[c].includes(i))||''
  if(i===1727)w=13
  if(i===1727||i===1008||i===1740)return [w,b,p,'asphalt',name,i]
  if(name==='tatishcheva'&&y<2007)w=Math.min(w,8)
  return [w,b,p,y>=2011?contemporary[A.surfaces[i]]||'plain':y>=2005&&name.startsWith('volga')?'earth':'plain',name,i]
 }).filter(r=>isOpen(y,r[5]))
 if(y<1817){
  let r=lanes(y,D).map(([w,b,a])=>[w,b,a,y===1722?'sand':'earth'])
  if(y>=1805)r.push([5,true,[916,-391,906,-331],'wood','Сапожниковский мост'])
  return planRoads(r,y,true)
 }
 const routes=streetsAt(y,D)
 for(let [i,[label,...p]] of A.roads.entries()){
  const isBridge=label.endsWith('мост'),avenue=label.includes('набережная')
  if(y<1871&&A.early.length&&!A.early.includes(i)&&!avenue&&![0,4,31].includes(i))continue
  if(y<1852&&i>=34&&i<=40)continue
  let surface=label==='Никольская'?(y<=1880?'earth':y>=1910&&y<=1925?'stone':'unclassified'):'unclassified'
  if(label==='Сапожниковский мост')surface=y>=1896&&y<=1909?'stone':y===1817?'wood':surface
  if(y>=1852&&y<=1864&&label==='Варвациевская набережная')surface='wood'
  const width=surface==='wood'&&avenue?3.7:isBridge?6:avenue?6:i===4?7.5:i===22?9:[0,1,3,34].includes(i)?10:7
  routes.push([width,+isBridge,p,surface,label,i])
 }
 if(y>=1893){
  routes.push([6,0,[928,-392,953,-381,1151,-336,1214,-332,1262,-317,1458,-242,1621,-165],'unclassified','Красная набережная'])
  routes.push([5,0,[1170,-335,1136,-476],'unclassified','Марфинская'])
 }
 const quarter=kriushaAt(y,D)
 if(y===1925){
  const streets=[...quarter,...routes.filter(r=>r[5]===24)]
  const spans=[[-617,593],[364,-578],[491,531],[1698,721],[1440,-186],[1788,32]]
  for(let p of A.tram25)for(let i=2;i<p.length;i+=2){
   const [x,z,X,Z]=p.slice(i-2,i+2)
   if(paved(streets,[x,z,X,Z]))continue
   const b=spans.some(([u,v])=>Math.hypot((x+X)/2-u,(z+Z)/2-v)<32)
   routes.push([7,+b,[x,z,X,Z],'unclassified',''])
  }
 }
 // The street to the market and its crossing have different characters.
 if(y>=1896){
  routes.push([8,0,[1123,128,1343,166,1654,242,1746,321,1856,275,1874,268],'unclassified','Большие Исады'])
  routes.push([7,1,[1874,268,1925,249],'unclassified','Красный мост'])
 }
 // The photo and the 1896 guide locate the asphalt at the school entrance.
 if(y>=1896&&y<=1900){
  routes.push([2.4,0,[681,84,712,87],'asphalt','Реальное училище'])
 }
 routes.push(...quarter,...roads42(y,D),...roads58(y,D),...outskirtRoads(y,D))
 return planRoads(routes,y,false)
}
export function corridors(y){
 if(y>=1975&&y<2005)return ['center','volga','tatishcheva','pobedy']
 if(y===2005||y===2006)return ['volga','tatishcheva','pobedy']
 if(y===2007)return ['volgaSouth','pobedy'] // The dated scene is in April.
 return []
}
export const anchors=key=>A.poles[key]
export const late=key=>A.late[key]
export const doubleTrack=k=>k==='pobedy'||k==='volga'||k==='volgaSouth'
export const onRails=(y,i)=>corridors(y).some(c=>A.railsOn[c].includes(i))
// A corner of a street rounded for the rails, r metres before and after it.
function bend([a,b],[x,z],[c,d],r){
 const cut=(u,v)=>{const l=Math.hypot(u-x,v-z);return [x+(u-x)*r/l,z+(v-z)*r/l]},p=cut(a,b),q=cut(c,d),out=[]
 for(let i=0;i<=8;i++){const t=i/8,k=1-t;out.push(k*k*p[0]+2*k*t*x+t*t*q[0],k*k*p[1]+2*k*t*z+t*t*q[1])}
 return out
}
export function tracksAt(y){
 if(y>=1975)return corridors(y).map(key=>A.late[key])
 if(y===1900)return [[-322,319,-156,309,146,293,157,257,207,205,215,124,225,41,251,-146]]
 if(y>=1903&&y<=1912){
  // The coloured line on Moskvich's centre plans runs down Prodolnaya,
  // then turns into Nikolskaya. No through line past the bank on the south.
  const [main,east,north]=A.tram
  const junction=main.findIndex((x,i)=>!(i%2)&&x===141&&main[i+1]===-223)
  const toBridge=main.slice(junction+2)
  // Tangencies inferred from the track axes and Sharber's broadside view.
  // The atlas only gives the street, not the radius of this curve.
  const along=[-378,76,-234,-128]
  const c=Math.cos(.631),s=Math.sin(.631)
  for(let i=0;i<13;i++){
   const a=i*Math.PI/24,u=-63-16*Math.cos(a),v=16-16*Math.sin(a)
   along.push(-3+c*u-s*v,-324+s*u+c*v)
  }
  along.push(-3,-324,61,-276)
  for(let i=0;i<=16;i++){
   const a=i*Math.PI/32,u=159.4+16*Math.sin(a),v=-14.25+16*Math.cos(a)
   along.push(-3+c*u-s*v,-324+s*u+c*v)
  }
  // Approach along the open square, without crossing the five-bay shop.
  const toKosa=main.slice(0,junction)
  const add=(u,v)=>toKosa.push(-3+c*u-s*v,-324+s*u+c*v)
  add(226,-3.3);add(211,.45);add(197,1.58)
  for(let i=0;i<16;i++){
   const a=i*Math.PI/32
   add(191.4-16*Math.sin(a),-14.25+16*Math.cos(a))
  }
  toKosa.push(...along.slice(-2))
  const link=[-3,-324,167,-587,238,-542,337,-520]
  // The centre plans end at 876, -208. The street and the bridge are traced on the plan of 1925,
  // the way from there to the depot on Rudnev's plan of 1901.
  const market=[...east,1011,-172,1153,-128,...bend([1153,-128],[1388,-65],[1425,-145],18),1425,-145,...A.tram25[3].slice(6,14),1563,-497,...bend([1563,-497],[1566,-505],[1581,-505],7),1607,-497,1784,-427,2048,-349,2293,-280,2394,-270]
  return [toKosa,market,north,[...along,...toBridge],link]
 }
 // In 1932 the rails left today's Kirova street, the second line of the plan of 1925.
 if(y===1925||planned42(y)&&y<1932)return A.tram25
 if(planned42(y))return A.tram25.filter((_,i)=>i!==1)
 return []
}
export function canalAt(y){
 return y<1744?'lowland':y===1744?'cut':y<1810?'blocked':y<1817?'works':y<1838?'quay':y<=1864?'walk':y<=1925?'bank':'modern'
}
export const heritageId=i=>'h'+i
export function phase(i,year){
 if(i===3890)return year<1900?'':year<1912?'shops':'bank'
 if(i===3178)return year<1806?'':year<1864?'court':'rebuilt'
 if(i===3576)return year<1909?'':year<1972?'station':'terminal'
 return ''
}
function lot(key,a,h,kind,style=''){
 return {key,a,h,kind,style}
}
// Assumed rows that a photograph of 1950 from the windows of school № 46 shows empty: the
// slope under the kremlin wall and the garden before the school, which stands since 1938.
// https://pastvu.com/p/357371. When the slope was cleared is not known.
export const clearedFront=(i,year)=>i>=595&&i<=601&&year>=1950||i>=602&&i<=605&&year>=1938
function overlaps(x,z,r){
 return x>=r[0]&&x<=r[2]&&z>=r[1]&&z<=r[3]
}
// Only the centre of the station is an anchor. The long modern wings are later.
const stationCore=[2135,-1201,2145,-1204,2153,-1171,2143,-1168]
export const channelPath=[-609,602,-408,722,-111,646,178,565,735,502,1335,437,1547,606,1766,783]
export function buildingsAt(year,D,roads=roadsAt(year,D)){
 let out=[],blocking=[],special=year<1817
 for(let [i,[,,a]] of D.b.entries()){
  if(skip.has(i))continue
  const ref=recordByIndex.get(i),{by,value}=yearOf(i,D),yr=always.has(by)&&value,stage=stageAt(i,year,D)
  if(stage==='demolished')continue
  if(stage==='construction'){out.push(lot(i,footprint(D,i),2.1,'site'));continue}
  if(by==='photo'){
   const [first,height]=frontViews.get(i)
   if(year>=first)out.push(lot(i,footprint(D,i),height,'front','photo'))
   continue
  }
  if(yr?stage==='absent':year<2011)continue
  const style=rooflessAt(i,year)?'ruin':phase(i,year)
  let height=i===3890?(year<1912?9:12.2):i===3576?10.4:i===3178?7.4:heightOf(i,D)
  if(i===2685&&year<=1925)height=16.1
  if(style==='court')height=4.3
  out.push(lot(i,style==='station'?stationCore:footprint(D,i),height,ref||by==='monument'?'heritage':homes.has(i)?'home':temples.has(i)?'temple':'building',style))
  if(special){
   let xs=a.filter((v,j)=>j%2===0),zs=a.filter((v,j)=>j%2===1)
   blocking.push([Math.min(...xs)-9,Math.min(...zs)-8,Math.max(...xs)+9,Math.max(...zs)+8])
  }
 }
 if(special){
  if(!planYear(year))for(let [x,z,n] of oldLots(year,roads)){
   if([[653,-35],[304,-24],[665,9]].some(([u,v])=>Math.abs(x-u)<40&&Math.abs(z-v)<35)||blocking.some(r=>overlaps(x,z,r)))continue
   let w=5+Math.sin(n)*1.34,d=4.22+Math.cos(n)*.724
   out.push(lot(-100000-n,[x-w,z-d,x+w,z-d,x+w,z+d,x-w,z+d],3.87,'timber'))
  }
 }else if(year<2011){
  const active=new Set(roads.map(a=>a[5]))
  for(let [i,[corridor,a]] of A.fronts.entries()){
   if((i===197||i===198)&&year>=1893)continue
   if(clearedFront(i,year))continue
   if(!active.has(corridor)||year<1852&&a[1]<-155)continue
   out.push(lot(-i-1,a,year<=1858?4.07:6.45,'front'))
  }
 }
 for(const site of blocksAt(year,D,roads,out)){
  if(absent(site.key,year))continue
  if(year>=1893&&(site.key===-200735||site.key===-200736))continue
  out.push(site)
 }
 // The assumed houses of the old plans know nothing of the protected ones and of the churches,
 // nor of the houses of the White Town that a correction dates.
 out=yieldTo(out,out.filter(b=>b.kind==='heritage'||b.kind==='temple'||b.kind==='building'&&fixedIn(b,year,D)))
 nikLots(out,year,D)
 // A corrected house is not there before its year. On the old plans an earlier one is.
 const life=new Map(correctedLives.map(i=>[i,stageAt(i,year,D)]).filter(([i,s])=>s==='demolished'||s==='absent'&&yearOf(i,D).by==='correction'))
 if(life.size)out=out.flatMap(b=>!life.has(b.key)?b:life.get(b.key)==='absent'&&planMass(b.key,D)||[])
 const planned=planned42(year)||year<1975
 const lost=[...squareHouse(year).map(i=>lot(i,footprint(D,i),heightOf(i,D),'dated')),...lostLots(year),...goneLots(year),...stationLots(year),...cinemaLots(year),...childhoodLots(year)],rising=shellLots(year,D)
 if(planned)out=planLots(outskirtHouses(houses42(out,year,D),year,D),year,()=>planned42(year)?[...groundOf(year),...lost,...rising,...postwar(year)?withYears([],year,D):[]]:[])
 // The register has dated houses for the whole city from the 1950s on.
 if(year>=1975||postwar(year))out=withYears(out,year,D)
 // planLots has already put the lost churches in.
 if(!planned){const shrines=churchLots(year);out=[...yieldTo(out,shrines),...shrines]}
 if(between(year)){
  const {real,sites}=townAfter1960(year,D,new Set(out.map(b=>b.key)))
  out=[...yieldTo(out,real),...real]
  // The rows of a year are laid once, the search takes most of the time.
  if(!town.rows[year])town.rows[year]=after1960(out,year,sites,[...groundOf(year),...lost],roads)
  out.push(...town.rows[year])
 }
 if(year<1925)out=[...out,...spaced(yieldTo(oldTownLots(year,D,roads),out),out)]
 out=yieldTo(out,groundOf(year)).filter(b=>!laterHouse(b.key,year))
 return lost.length+rising.length?[...yieldTo(out,[...lost,...rising]),...lost]:out
}
// A correction with an exact year. The one dated 'before 1884', contour 740, still overlaps
// two assumed houses outside 1961-1984, as it did before.
const fixedIn=(b,year,D)=>{const y=yearOf(b.key,D);return y.by==='correction'&&(between(year)||y.state==='known')&&stageAt(b.key,year,D)==='standing'&&inTown(b.a)}
// The evidence that counts for every year on the scale, see register.js.
const always=new Set(['project','correction','monument','osm'])
// From 1975 on. Our own years, period photographs and plans come first, then the
// years of how-old-is-this.house, then in 1985-2010 the satellite class of the place.
let later,laterIn
function laterList(D){
 if(laterIn!==D){
  laterIn=D;later=[]
  for(let i=0;i<D.b.length;i++){
   if(skip.has(i))continue
   const {by,value}=yearOf(i,D),b=kind=>lot(i,footprint(D,i),heightOf(i,D),kind)
   if(by==='dataset')later.push([value,b('dated')])
   else if(by==='satellite'&&!sitedFrom.has(i)&&placeOpen(i,2010))later.push([0,b('place')])
  }
 }
 return later
}
// The White Town in 1961-1984: the dated houses, before 1975 as well, and the outlines without
// a year that are plausibly old: up to three storeys, from 100 m², on a side closed in 1925 and 1942,
// built up when the satellite series starts. That they are old is an assumption, so is their
// place in 1975. W.late.notOld lists the exceptions. `sites` are the buildings still to come.
let town,townIn
const areaOf=a=>{let s=0;for(let i=0;i<a.length;i+=2){const j=(i+2)%a.length;s+=a[i]*a[j+1]-a[j]*a[i+1]}return Math.abs(s)/2}
function townAfter1960(year,D,there){
 if(townIn!==D){
  townIn=D;town={old:[],sites:[],rows:{}}
  for(const [from,b] of laterList(D))if(inTown(b.a)&&(from||b.h<=11&&areaOf(b.a)>=100&&firstBuilt(b.key)===1985&&onSide(b.a)&&!notOld.has(b.key)))town.old.push([from,b])
  D.b.forEach((_,i)=>{const {state,value}=yearOf(i,D);if(state==='known'&&value>1961&&!skip.has(i)&&inTown(footprint(D,i)))town.sites.push([value,footprint(D,i)])})
 }
 return {
  real:town.old.filter(([from,b])=>!there.has(b.key)&&from<=year&&free(b.key,year)&&stageAt(b.key,year,D)!=='demolished').map(([,b])=>b),
  sites:town.sites.filter(([from])=>from>year).map(([,a])=>a)
 }
}
function withYears(out,year,D){
 laterList(D)
 const kept=[],taken=new Set()
 for(const b of out){
  const y=b.key>=0&&!onPhoto(b.key)&&yearOf(b.key,D),from=y&&y.by==='dataset'&&y.value
  taken.add(b.key)
  if(from>year){
   // The house of today is not there yet. On the old plans an earlier one is.
   const mass=planMass(b.key,D)
   if(mass)kept.push(mass)
  }else if(from&&b.kind==='context')kept.push(lot(b.key,b.a,heightOf(b.key,D),'dated',b.style==='timber'&&heightOf(b.key,D)>8?'':b.style))
  else kept.push(b)
 }
 if(year>=2011)return kept
 const added=[]
 for(const [from,b] of later)if(!taken.has(b.key)&&stageAt(b.key,year,D)!=='demolished'&&(from?from<=year&&free(b.key,year):satelliteYear(year)&&placeOpen(b.key,year)))added.push(b)
 return [...yieldTo(kept,added),...added]
}
// What the interface may say about the house at an address: `year` as in register.js
// and a note. 'mass' is an assumed house where a later one stands today, 'place'
// rests on the satellite class alone. Nothing for our own catalogue and scenes.
export function houseNote(year,D,x,z){
 const b=occupied(buildingsAt(year,D))(x,z)
 if(!b||b.key<0)return null
 const y=yearOf(b.key,D)
 if(['project','scene','photo'].includes(y.by))return null
 const note=y.state==='known'||y.state==='before'?(y.value>year?'mass':y.state==='known'?'dated':'before'):b.kind==='place'?'place':'undated'
 return {key:b.key,h:b.h,year:y,note}
}
