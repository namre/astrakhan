// The house register, see README.md.
//   node register/register.mjs                     write the part the application needs
//   node register/register.mjs find Епишина 38     what is known about a house and the point for a correction
import {readFileSync,readdirSync,writeFileSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {gunzipSync,gzipSync} from 'node:zlib'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {latinAddress} from '../locales/addresses.js'
import {englishDate} from '../locales/dates.js'
const at=name=>fileURLToPath(new URL(name,import.meta.url))
const json=name=>JSON.parse(readFileSync(at(name),'utf8'))
export function files(){
 const dir=at('../docs/data/'),parts=readdirSync(dir).filter(f=>/^geo\d+\.bin$/.test(f)).sort((a,b)=>a.slice(3,-4)-b.slice(3,-4))
 return {schema:json('schema.json'),monuments:json('monuments.json'),facts:json('facts.json'),notes:json('monuments-notes.json'),corrections:json('corrections.json'),meta:json('base.json'),tsv:readFileSync(at('base.tsv'),'utf8'),osm:json('osm.json'),atlas:json('../src/atlas.json'),skip:json('../src/atlas.json').skip,
  D:JSON.parse(gunzipSync(Buffer.concat(parts.map(f=>readFileSync(dir+f)))))}
}
// The local grid of the map in degrees, fitted on the outlines of the dataset to 0.3 m.
const lonlat=(x,z)=>[48.031+x/76879.9,46.35-z/111160.1]
export const local=([lon,lat])=>[(lon-48.031)*76879.9,(46.35-lat)*111160.1]
const holds=(a,x,z)=>{
 let inside=false
 for(let i=0,j=a.length-2;i<a.length;j=i,i+=2)if((a[i+1]>z)!==(a[j+1]>z)&&x<(a[j]-a[i])*(z-a[i+1])/(a[j+1]-a[i+1])+a[i])inside=!inside
 return inside
}
const contoursAt=(D,skip,[x,z])=>D.b.flatMap((b,i)=>holds(b[2],x,z)&&!skip.includes(i)?[i]:[])

// A field of the base or of a correction against its definition. Returns the complaint.
const types=['year','integer','text','flag','url','enum']
export function complaint(f,v){
 if(f.type==='year'||f.type==='integer'){
  const n=f.type==='year'&&/^<\d+$/.test(v)?+v.slice(1):v
  return !Number.isInteger(n)?'must be a whole number'+(f.type==='year'?' or "<1917" for a house built before 1917':''):n<(f.min??-Infinity)||n>(f.max??Infinity)?'must be between '+f.min+' and '+f.max:''
 }
 if(f.type==='text')return typeof v==='string'&&v.trim()&&!/[\t\r\n]/.test(v)?'':'must be a line of text'
 if(f.type==='flag')return v===1?'':'must be 1, or null for unknown'
 if(f.type==='url')return typeof v==='string'&&/^https?:\/\/\S+$/.test(v)?'':'must be a link starting with http'
 return Object.hasOwn(f.values,v)?'':'must be one of: '+Object.keys(f.values).join(', ')
}
const both=t=>t&&typeof t.ru==='string'&&typeof t.en==='string'
export function checkSchema({fields}){
 const wrong=[]
 for(const [k,f] of Object.entries(fields)){
  const say=t=>wrong.push('schema.json: field "'+k+'" '+t)
  if(!types.includes(f.type))say('has the type "'+f.type+'", use one of: '+types.join(', '))
  if(f.type==='enum'&&!(f.values&&Object.values(f.values).every(both)))say('needs "values", each with a "ru" and an "en" name')
  for(const x of ['card','link'])if(f[x]&&!both(f[x]))say('needs a "ru" and an "en" name in "'+x+'"')
  if(f.link&&f.type!=='url')say('has a "link", so its type must be "url"')
 }
 return wrong
}
// base.tsv as rows {fid, contours, lon, lat, …fields}, empty cells left out.
export function readBase({schema:{fields},tsv}){
 const [head,...lines]=tsv.trimEnd().split('\n').map(l=>l.split('\t'))
 const number=head.map(k=>['fid','lon','lat'].includes(k)||['year','integer','flag'].includes(fields[k]?.type))
 return lines.map(cells=>Object.fromEntries(cells.flatMap((c,i)=>c===''?[]:[[head[i],number[i]?+c:c]])))
}
const matches=r=>r.contours?.split(' ')||[]
export function checkBase(F){
 const {schema:{fields},meta,tsv,D}=F,wrong=checkSchema(F.schema),again='. Run register/import.py again'
 const pin=createHash('sha256').update(JSON.stringify(D.b.map(b=>b[2]))).digest('hex').slice(0,16)
 if(meta.geometry!==pin||meta.contours!==D.b.length)wrong.push('base.json: the contours of the map have changed'+again)
 if(meta.sha256!==createHash('sha256').update(tsv).digest('hex'))wrong.push('base.tsv: edited by hand. Put the change into corrections.json'+again)
 const head=tsv.slice(0,tsv.indexOf('\n')),want=['fid','contours','lon','lat',...Object.keys(fields).filter(k=>fields[k].column)].join('\t')
 if(head!==want)wrong.push('base.tsv: the columns differ from schema.json'+again)
 const rows=readBase(F),taken=new Map()
 if(rows.length!==meta.records)wrong.push('base.tsv: '+rows.length+' records instead of '+meta.records+again)
 for(const r of rows){
  for(const k in fields)if(r[k]!==undefined){const c=complaint(fields[k],r[k]);if(c)wrong.push('base.tsv: record '+r.fid+', field "'+k+'" '+c)}
  for(const m of matches(r)){
   const i=parseInt(m)
   if(!D.b[i]||!/^\d+[=<]\d+$/.test(m)||taken.has(i))wrong.push('base.tsv: record '+r.fid+', contour "'+m+'" '+(taken.has(i)?'also belongs to '+taken.get(i):'does not exist'))
   taken.set(i,r.fid)
  }
 }
 return wrong
}
// Corrections on their contours: {wrong:[messages], found:Map(contour → record)}.
export function readCorrections({schema:{fields},corrections,D,skip}){
 const wrong=[],found=new Map()
 for(const [n,h] of corrections.houses.entries()){
  const say=t=>wrong.push('corrections.json: record '+(n+1)+' ('+(h.address||'no address')+')'+t)
  for(const k in h)if(!['at','address','set'].includes(k))say(', unknown key "'+k+'". Values belong in "set"')
  if(!h.address)say(', field "address" is missing')
  if(!Object.keys(h.set||{}).length)say(', field "set" is empty')
  for(const [k,v] of Object.entries(h.set||{})){
   const f=fields[k],field=t=>say(', field "'+k+'" '+t)
   if(!f){field('is not in schema.json. Known: '+Object.keys(fields).filter(k=>!fields[k].baseOnly).join(', '));continue}
   if(f.baseOnly)field('only keeps what the dataset says, correct another field')
   if(!v||typeof v!=='object'){field('must be {"value": …, "source": "…"}');continue}
   for(const x in v)if(!['value','source','checked','note'].includes(x))field('has an unknown key "'+x+'"')
   const c=v.value===undefined?'has no "value"':v.value===null?'':complaint(f,v.value)
   if(c)field(c+(v.value===undefined?'':', not '+JSON.stringify(v.value)))
   if(typeof v.source!=='string'||!v.source.trim())field('has no "source"')
   if(!/^\d{4}-\d\d-\d\d$/.test(v.checked)||isNaN(Date.parse(v.checked)))field('needs "checked", the date the source was last opened, as 2026-12-30')
   if(v.note!==undefined&&typeof v.note!=='string')field('has a "note" that is not text')
  }
  const life=k=>h.set?.[k]?.value
  if(life('status')==='construction'&&(life('year')||life('demolished')))say(', field "status" is "construction", so "year" and "demolished" must wait')
  if(life('demolished')&&Number.isInteger(life('year'))&&life('demolished')<life('year'))say(', field "demolished" is earlier than "year"')
  for(const k of ['year','fire'])if(life('roofless')&&Number.isInteger(life(k))&&life('roofless')<life(k))say(', field "roofless" is earlier than "'+k+'"')
  if(life('fire')&&!life('roofless'))say(', field "fire" needs "roofless"')
  if(life('roofless')&&(life('status')==='construction'||life('demolished')&&life('demolished')<=life('roofless')))say(', field "roofless" needs a house that stands')
  if(!Array.isArray(h.at)||h.at.length!==2||!h.at.every(Number.isFinite)){say(', field "at" must be [longitude, latitude]');continue}
  const hit=contoursAt(D,skip,local(h.at))
  if(hit.length!==1){say(', field "at" lies in '+(hit.length?hit.length+' overlapping contours':'no contour of the map')+'. Take the point from: node register/register.mjs find '+(h.address||'ADDRESS'));continue}
  if(found.has(hit[0])){say(', field "at" names the same house as an earlier record. Join them');continue}
  found.set(hit[0],h)
 }
 return {wrong,found}
}
// What the application makes of a year of the dataset. 1917 there stands for "before
// 1917", and most earlier years are only a century. Left out: a decade or a list of
// years after 1917, and the year of an old house on a tall one at the same address.
export function builtIn({year,yearText},height){
 if(!year||year>1917&&!/^\d{4}$/.test(yearText)||height>=17&&year<=1917||height>=25&&year<1960)return undefined
 return year<=1917?'<1917':year
}
// Storeys for the contours whose height on the map is only a placeholder by floor area:
// 4 to 12 m, and no tag in OpenStreetMap that confirms it. The first one that knows them:
// a correction, OpenStreetMap, the dataset. Left out: churches and mosques, records of an
// older house at the address, and storeys the outline cannot carry.
const placeholder=[4,5,6,8,9,10,12],sacred=/церк|собор|мечет|храм|монаст|часовн/i
const area=a=>{let s=0;for(let i=0;i<a.length;i+=2)s+=a[i]*a[(i+3)%a.length]-a[(i+2)%a.length]*a[i+1];return Math.abs(s)/2}
export function storeys(F){
 const {D,osm,atlas}=F,{found}=readCorrections(F),rows=new Map(),names=new Map(atlas.houses.map(a=>[a[0],a[4]])),lost=new Set(osm.missing)
 for(const r of readBase(F))for(const m of matches(r))rows.set(parseInt(m),r)
 return D.b.map(([h,start,a],i)=>{
  const {levels,height,construction,start:since}=osm.contours[i]||{},set=found.get(i)?.set||{},r=rows.get(i)||{}
  if(!placeholder.includes(h)||lost.has(i)||height&&Math.abs(height-h)<=1||levels&&Math.abs(3.3*levels+.9-h)<=3)return ''
  if(sacred.test(names.get(i))||sacred.test(r.name))return ''
  if(set.floors)return set.floors.value??''
  if(construction&&!set.year)return ''
  // A later house than the map has, and no year for it yet: wait for a correction.
  if(since&&!start&&!set.year&&!r.year)return ''
  if(levels>=1)return Math.round(levels)
  const n=r.floors,size=area(a),year=set.year?.value||start
  if(!n||year>2022||start&&r.year&&start-r.year>5)return ''
  // A hall has one tall storey. Many storeys on a small plot or before 1917 are errors.
  if(n===1&&size>=600||n>=4&&size<200||n>=5&&r.year<=1917)return ''
  return n
 })
}
// The part for the application, one cell per contour in every field. `houses` is
// src/houses.json: the years, the corrections with their sources and the names of the
// fields. `more` is docs/data/houses.bin: the fields only a card shows.
export function compile(F){
 const {schema:{fields},meta,D}=F,pick=(k,...x)=>Object.fromEntries(x.map(n=>[n,fields[k][n]]).filter(([,v])=>v))
 const shown=Object.keys(fields).filter(k=>['year','status','demolished','roofless','fire'].includes(k)||fields[k].card||fields[k].link)
 // Names that only say what kind of house it is, or repeat the address.
 const plain=(f,v)=>f.generic?.includes(v)||!!f.genericPattern&&RegExp(f.genericPattern).test(v)
 const table=Object.fromEntries(shown.filter(k=>fields[k].column).map(k=>[k,Array(D.b.length).fill('')]))
 for(const r of readBase(F))for(const m of matches(r)){
  const i=parseInt(m)
  for(const k in table){const v=k==='year'?builtIn(r,D.b[i][0]):r[k];if(v!==undefined&&!plain(fields[k],String(v).toLowerCase()))table[k][i]=v}
 }
 const {wrong,found}=readCorrections(F)
 if(wrong.length)throw Error(wrong.join('\n'))
 const corrected={}
 for(const [i,h] of found){
  const own=Object.entries(h.set).filter(([k])=>shown.includes(k)).map(([k,{value,source,checked}])=>[k,k==='status'?[value,source,checked]:[value,source]])
  if(own.length)corrected[i]=Object.fromEntries(own)
 }
 const cells=Object.fromEntries(Object.entries(table).map(([k,c])=>[k,c.join('\t').trimEnd()])),{year,...more}=cells
 return {more,houses:{source:meta.source,version:meta.version,license:meta.license,geometry:meta.geometry,
  fields:Object.fromEntries(shown.map(k=>[k,pick(k,'type','card','link','values')])),
  base:{year},monuments:F.monuments.houses.map(({contour,year,from})=>from===null?[contour]:from?[contour,year,from]:[contour,year]),cards:F.monuments.houses.filter(h=>h.name).map(h=>h.contour),storeys:storeys(F).join('\t').trimEnd(),corrected}}
}
// What the cards of the protected houses say, in one language, for data/monuments.bin.
// Only a house with a name in monuments.json has a card of its own, the others just stand:
// houses {number in the state register: [contour, x, z, name, date, address, fact, source,
// source of the year, 1 where the register names another house here]}
// facts {number in our catalogue: [fact, source]}
export const number=url=>url.split('/').pop()
export function cards(F,english){
 const byFid=new Map(readBase(F).map(r=>[+r.fid,r])),fact=h=>[(english?h.factEn:h.fact)||'',h.source||'']
 return {houses:Object.fromEntries(F.monuments.houses.filter(h=>h.name).map(h=>{
  const row=[h.contour,...middle(F.D,h.contour).map(v=>+v.toFixed(1)),english?h.nameEn:h.name,h.date?english?englishDate(h.date):h.date:'',english?latinAddress(h.address):h.address,...fact(h),h.yearSource||'',h.misnamed||'']
  while(!row.at(-1))row.pop()
  return [number(byFid.get(h.fid).heritage),row]
 })),facts:Object.fromEntries(F.facts.houses.map(h=>[h.id,fact(h)]))}
}
// A point well inside the contour and, for a correction, in no other one.
function middle(D,i,skip){
 const a=D.b[i][2],xs=a.filter((_,j)=>!(j%2)),zs=a.filter((_,j)=>j%2),x0=Math.min(...xs),z0=Math.min(...zs),w=Math.max(...xs)-x0,d=Math.max(...zs)-z0
 let best,most=-1
 for(let u=1;u<20;u++)for(let v=1;v<20;v++){
  const x=x0+w*u/20,z=z0+d*v/20
  if(!holds(a,x,z))continue
  let near=Infinity
  for(let j=0;j<a.length;j+=2){
   const k=(j+2)%a.length,dx=a[k]-a[j],dz=a[k+1]-a[j+1],t=Math.max(0,Math.min(1,((x-a[j])*dx+(z-a[j+1])*dz)/(dx*dx+dz*dz||1)))
   near=Math.min(near,Math.hypot(a[j]+dx*t-x,a[j+1]+dz*t-z))
  }
  if(near>most&&(!skip||contoursAt(D,skip,[x,z]).length===1)){most=near;best=[x,z]}
 }
 return best
}
function point(D,skip,i){
 const best=middle(D,i,skip)
 return best&&lonlat(...best).map(v=>+v.toFixed(5))
}
export function find(F,words){
 const {D,skip}=F,split=t=>t.toLowerCase().split(/[\s,]+/).filter(Boolean),parts=split(words.join(' ')),{found}=readCorrections(F),rows=new Map()
 for(const r of readBase(F))for(const m of matches(r))rows.set(parseInt(m),r)
 return D.a.flatMap(([q,num,x,z])=>{
  const address=D.q[q]+' '+num,has=split(address)
  if(!parts.every(p=>/^\d/.test(p)?has.includes(p):address.toLowerCase().includes(p)))return []
  return contoursAt(D,skip,[x,z]).slice(0,1).map(i=>({address,at:point(D,skip,i),contour:i,base:rows.get(i)??null,corrections:found.get(i)?.set??null}))
 })
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const F=files(),[command,...words]=process.argv.slice(2)
 if(command==='find'){
  const hits=find(F,words)
  for(const h of hits.slice(0,10))console.log(JSON.stringify(h,null,1))
  if(!hits.length||hits.length>10)console.log(hits.length+' houses found. '+(hits.length?'Add the house number.':'Try only the name of the street and the number.'))
 }else{
  const wrong=[...checkBase(F),...readCorrections(F).wrong]
  if(wrong.length){console.error(wrong.slice(0,20).join('\n'));process.exit(1)}
  const {houses,more}=compile(F)
  writeFileSync(at('../src/houses.json'),JSON.stringify(houses)+'\n')
  const docs=(command||at('../docs'))
  mkdirSync(docs+'/en/data',{recursive:true})
  for(const [file,data] of [['data/houses.bin',more],['data/monuments.bin',cards(F)],['en/data/monuments.bin',cards(F,true)]])writeFileSync(docs+'/'+file,gzipSync(JSON.stringify(data),{level:9}))
 }
}
