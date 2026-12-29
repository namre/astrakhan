// Stationing along Nikolskaya, from the crossing with Fioletova towards the Kremlin.
// Reuse the pinned OSM rings for all surviving buildings. Keys are local indices.
import A from './atlas.json'
export const axis=-.631
const c=Math.cos(axis),s=Math.sin(axis)
function parcel(u,U,v,V){
 return outline([u,v,U,v,U,V,u,V])
}
function outline(uv){
 return uv.map((n,i,a)=>i%2?-324-s*a[i-1]+c*n:-3+c*n+s*a[i+1])
}
// [earliest scene, last scene, key, facade height, displaced context masses]
// The south shop on the Esplanade and the narrow earlier plots are interpretations.
const plots=[
 // Small street ranges either side of the three older, approximate Kosa plots.
 // The ends stay clear of both crossings. Buildings here before the banks
 // are typological, see NIK_WEST.md. No modern outline is pulled backwards.
 [1896,1896,-700001,4.59,[],parcel(-68,-52.3,9.3,22.7)],
 [1896,1896,-700002,7.44,[],parcel(-26.1,-8.3,9.7,23.2)],
 [1896,1896,-700003,7.08,[],parcel(-106.8,-86.4,-22.3,-9.6)],
 [1896,1896,-700004,4.35,[],parcel(-147.7,-135.6,-22.5,-8.6)],
 [1896,1896,-700005,4.39,[],parcel(-107.9,-89.2,8.1,21.5)],
 [1896,1896,-700006,7.82,[],parcel(-155.4,-136.9,8.4,22.3)],
 [1852,1899,-600002,4.4,[],parcel(87,130,-20,-9)],
 [1852,1908,-600005,4.6,[],parcel(-67,-27,-20,-9)],
 [1852,1895,-600003,4.1,[],parcel(142,162,-18,-9)],
 [1852,1895,-600004,4.1,[],parcel(13,25,9,18)],
 [1852,1895,-600006,4.2,[],parcel(-101,-88,9,18)],
 [1852,1895,-600007,4.2,[],parcel(57,69,-18,-9)],
 // The left corner is chamfered on the print and on Sharber’s card.
 [1896,1925,-600001,11.8,[-595,-594],outline([165.35,9.12,194.57,9.12,197.27,11.82,197.27,42.52,165.35,42.52])],
 [1896,1925,-600008,4.35,[-424],parcel(194,205.48,-38.5,-25.23)],
 // Between Staro-Agaryanskaya and Artilleriyskaya. The shop and the
 // seven-window school behind it are visible together from the tower.
 [1896,1925,-600009,7.9,[-5],outline([194,-8.60,194,-25.16,200,-25.16,205.5,-25.16,205.5,-9.7,204.4,-8.60])],
 [1896,Infinity,29685,12.4,[3161]],
 [1896,Infinity,29687,6.6,[-621]],
 [1896,Infinity,29688,6.6,[]],
 [1896,Infinity,29689,4,[]],
 [1896,Infinity,29690,5,[]],
 [1896,Infinity,3151,9.3,[-623,-652,-653,-716,-200912]],
 [1896,Infinity,3153,9.1,[-622,-200598]],
 [1896,Infinity,15265,8.6,[-710,-711,-200910,-200920]],
 [1903,Infinity,3248,14,[-624,-695,-643,-644,-200408,-200409,-200609]],
 [1910,Infinity,1848,14,[-626,-696]],
 [1910,Infinity,1858,8,[]],
 [1910,Infinity,15284,5,[-625,-686]],
 [1910,Infinity,15285,9,[]]
]
export function nikSites(year,D){
 if(year<1852)return []
 const sites=[]
 for(const [from,to,key,h,replace,custom] of plots){
  if(year<from||year>to)continue
  sites.push({key,a:custom||D.b[key][2],h:key===15284&&year===1912?9:h,replace})
 }
 // These already belong to the city. Preserve their existing dates and geometry.
 for(const [key,from,h] of [[3247,1900,year===1912?9.42:6],[3891,1909,14],[29604,1852,year<2011?7.221:6]]){
  if(year>=from)sites.push({key,a:A.corrected[key]||D.b[key][2],h,existing:key!==3247||year!==1912,replace:[]})
 }
 for(const i of [621,622,623,624,625,626]){
  if(year<(i<=623?1896:i===624?1903:1910))sites.push({key:-i,a:A.fronts[i-1][1],h:year<=1858?4.07:6.45,existing:true})
 }
 return sites
}
export function nikLots(out,year,D){
 const sites=nikSites(year,D).filter(b=>!b.existing)
 if(!sites.length)return
 const displaced=new Set(sites.flatMap(b=>b.replace))
 // The view from the tower shows open ground in front of both shopfronts.
 if(year>=1896&&year<=1925)for(const key of [-2,-3,-4])displaced.add(key)
 const added=new Map(sites.map(b=>[b.key,b]))
 let next=0
 for(const b of out){
  if(displaced.has(b.key))continue
  if(added.has(b.key)){
   b.h=added.get(b.key).h
   added.delete(b.key)
  }
  out[next++]=b
 }
 out.length=next
 for(const {a,key,h} of added.values())out.push({a,key,h,kind:'context',style:'town'})
 return out
}
