// What is known about a house, field by field, each with its source. The only place
// that sets the order of evidence. register/ holds the data, README.md explains it.
import H from './houses.json'
import A from './atlas.json'
import {temples} from './dated'
import {nikSites} from './nikolskayaLots'
import {frontViews} from './stops'
import {firstBuilt,TOWER} from './satellite'
// Documented address dates. Preserve the same OSM footprint after each debut.
// Khlebnikov family (Poliakov building), Janumov estate and Babushkina 62.
export const homes=new Map([[3618,1909],[16536,1885],[3673,1919]])
export const recordByIndex=new Map(A.houses.map(a=>[a[0],a]))
// Protected houses that our catalogue does not have, see register/monuments.json.
// contour → [the year, the first year in which nothing of the old city is in its way].
// Without a year of its own a monument stands by the evidence below, like any house.
export const monuments=H.monuments.map(m=>m[0])
// Those of them that have a card.
export const carded=H.cards
const listed=new Map(H.monuments.filter(m=>m[1]).map(([i,year,from=year])=>[i,[year,from]]))
const base=Object.fromEntries(Object.entries(H.base).map(([k,t])=>[k,t.split('\t')]))
// The fields that only a card shows come later, from data/houses.bin.
export const addFields=more=>{for(const k in more)base[k]=more[k].split('\t')}
// Metres for n storeys, the rule the map itself follows where OpenStreetMap has them.
export const tall=n=>Math.round(3.3*n+.9)
const storeys=H.storeys.split('\t'),scene=(i,D)=>(along??=new Set(nikSites(2026,D).map(b=>b.key))).has(i)
// Houses built by hand, see model.js and cityLife.js.
const byHand=new Set([2685,3178,3576,3890,15396])
// The height of the house of today, in every year in which it stands. Earlier houses
// on the spot have their own in blocks.js, stops.js and nikolskayaLots.js.
export const heightOf=(i,D)=>temples.get(i)?.h||(storeys[i]&&!byHand.has(i)&&!temples.has(i)&&!frontViews.has(i)&&!scene(i,D)?tall(storeys[i]):D.b[i][0])
const ownYear=i=>i===3576?1909:homes.get(i)||temples.get(i)?.from||recordByIndex.get(i)?.[3]
// A year is a number, or "<1917" for a house built before 1917.
const dated=(v,by,source)=>String(v)[0]==='<'?{state:'before',value:+v.slice(1),by,source}:{state:'known',value:+v,by,source}
const corrected=(i,k)=>H.corrected[i]?.[k]
// Order of evidence for the year, the first one that says something wins:
// 1. project    our catalogue, temples and address dates, for every year on the scale
// 2. correction register/corrections.json, likewise. A null there drops 3, 4 and 7
// 3. monument   register/monuments.json, likewise. Not on 5 and 6, made by hand
// 4. osm        start_date in OpenStreetMap, likewise
// 5. scene      Nikolskaya street, drawn by dated scenes, no single year
// 6. photo      houses seen on a dated photograph, no year either
// 7. dataset    how-old-is-this.house, used from 1975 on
// 8. satellite  the place was built up by then, used in 1985-2010
// States: known, before (this year), construction (since the source was checked),
// scene, place (not the house), unknown.
// In one view a photograph or an old plan may still outweigh 7, see layers.js.
let along
function findYear(i,D){
 const own=ownYear(i);if(own)return {state:'known',value:own,by:'project'}
 const [fix,source]=corrected(i,'year')||[],[status,site,checked]=corrected(i,'status')||[]
 if(status==='construction')return {state:'construction',value:+checked.slice(0,4),by:'correction',source:site}
 if(fix)return dated(fix,'correction',source)
 const listing=listed.get(i)
 if(fix!==null&&listing&&!scene(i,D)&&!frontViews.has(i))return {state:'known',value:listing[0],by:'monument'}
 if(fix!==null&&D.b[i][1])return {state:'known',value:D.b[i][1],by:'osm',source:'https://www.openstreetmap.org/copyright'}
 if(scene(i,D))return {state:'scene',by:'scene'}
 if(frontViews.has(i))return {state:'scene',by:'photo'}
 if(fix!==null&&base.year[i])return dated(base.year[i],'dataset',H.source)
 const place=firstBuilt(i)
 return place<Infinity&&heightOf(i,D)<TOWER?{state:'place',value:place,by:'satellite',source:'https://geoservice.dlr.de/web/datasets/wsf_evo'}:{state:'unknown'}
}
let years,yearsIn
export function yearOf(i,D){
 if(yearsIn!==D){yearsIn=D;years=[]}
 return years[i]??=findYear(i,D)
}
// The life of a house, the only place that decides what a year shows.
//   absent        the year is before it was built, or before a site was seen, or a
//                 street, a bank or a scene of that year needs the place of a monument
//   construction  a building site
//   standing
//   demolished    from the year in which it was gone
//   undated       photographs, plans and the satellite class decide, see layers.js
export function stageAt(i,year,D){
 const {state,value,by}=yearOf(i,D),end=corrected(i,'demolished')?.[0]
 if(end&&year>=end)return 'demolished'
 if(!value||state==='place')return 'undated'
 if(by==='monument'&&year<listed.get(i)[1])return 'absent'
 return year<value?'absent':state==='construction'?state:'standing'
}
// A house that stands without its roof from this year on. It keeps its place and its card.
export const rooflessAt=(i,year)=>year>=corrected(i,'roofless')?.[0]
// Contours whose life our corrections change.
export const correctedLives=Object.keys(H.corrected).filter(i=>['year','status','demolished'].some(k=>H.corrected[i][k]?.[0])).map(Number)
// Every field: {year:{state,value,by,source}, floors:{state,value,by,source}, …}
export function house(i,D){
 const all={year:yearOf(i,D)},{state,value:from,by}=all.year
 // The dataset knows the houses of early 2022, not a later one in their place.
 const apart=by==='correction'&&(state==='construction'||from>2022)
 for(const k in H.fields)if(k!=='year'){
  const type=H.fields[k].type,[value,source]=corrected(i,k)||[!apart&&base[k]?.[i]||null,H.source]
  all[k]=value===null?{state:'unknown'}:{state:'known',value:type==='integer'?+value:value,by:corrected(i,k)?'correction':'dataset',source}
 }
 return all
}
// Names of the fields for the card, in both languages.
export const fields=H.fields,source=H.source
