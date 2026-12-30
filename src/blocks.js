// Background massing only. A year identifies the first map slice, not a
// construction date. Never add these sites to the register of monuments.
// The masks follow Ilyin's 1871 plan, the 1903 guide, the 1925 district
// plan and period photos. The small frontage on Volzhskaya and the rows
// along Pleshcheeva follow PastVu 226638, 226639, 1909192 and 907815.
// The Tatishcheva and Yablochkova groups use 1425879 and 2650962.
// Savushkina group and depot context follow PastVu 1425886, 212934,
// 213007 and 212839. Modern yard wings and house positions are proxies.
// IDs 156, 805 and 3446 are anchored to 1790559, 1147154 and 212934.
// Streets, squares, canals, rail clearances and the union of dated sites
// have already been subtracted. Reuse OSM rings instead of serializing copies.
import blocks from './blocks.json'

// A site dated by a plan or a photograph waits for that slice.
export const sitedFrom=new Map(blocks.sites.flatMap(([start,,keys])=>keys.map(k=>[k,start])))
// Rows and blocks recognised on photographs, one by one. The rest of the sites fill
// the built-up areas of the plans and say nothing about a single house.
const rows1979=[125,192,2274,2291,2298,2305,2326,2349],rows1918=[1445,23222,29476]
const pictured=new Set([...rows1979,...rows1918,156,805,3446,...blocks.sites.flatMap(([start,style,keys])=>start<1975&&(style==='slab'||style==='brick')?keys:[])])
export const onPhoto=key=>pictured.has(key)
// The style of an assumed house on a site of the plans of 1817-1925.
const planned=new Map(blocks.sites.flatMap(([start,style,keys])=>start<=1925?keys.map(k=>[k,style]):[]))
export const planMass=(key,D)=>planned.has(key)?context(key,D.b[key][2],planned.get(key),D.b[key][0]):null

const levels={timber:3.66,town:6.92,brick:10.14,slab:15.6}
function context(key,a,style,h){
 const seed=Math.imul(key^0x75a3,0x9e3779b1)>>>0
 const base=key===3446?30.8:key===-200000?4.42:style==='slab'&&h>=13&&h<=18?h:levels[style]
 return {key,a,h:base+((seed>>>15)%17-8)*.043,kind:'context',style}
}
export function blocksAt(year,D,roads,known){
 if(year<1817||year>=2011)return []
 const out=[],used=new Set(known.map(b=>b.key))
 // Oblique rows visible on USGS 1979-09-15. Actual window and entrance
 // arrangements are undetermined. Keep the footprints for the later city.
 if(year>=1979)for(let key of rows1979){
  if(!used.has(key)){out.push(context(key,D.b[key][2],'slab',16.1));used.add(key)}
 }
 if(year>=1918)for(let key of rows1918){
  if(!used.has(key)){out.push(context(key,D.b[key][2],'town',6.9));used.add(key)}
 }
 for(const [start,style,indices] of blocks.sites){
  if(start>year)break
  for(const key of indices){
   const site=D.b[key]
   if(site&&!site[1]&&!used.has(key))out.push(context(key,site[2],style,site[0]))
  }
 }
 for(let i=0;i<blocks.lots.length;i++){
  const row=blocks.lots[i]
  if(row[0]<=year)out.push(context(-200000-i,row.slice(2),row[1]))
 }
 return out
}

// Side streets in the occupied postwar blocks. The index refers to the
// present-day axis only. Historical surface and width are not surveyed.
export function streetsAt(year,D){
 if(year<1958||year>=1975)return []
 const out=[]
 for(const [start,width,indices] of blocks.roads){
  if(start>year)break
  for(const i of indices)out.push([width,0,D.r[i][2],'unclassified','',-1000-i])
 }
 return out
}
