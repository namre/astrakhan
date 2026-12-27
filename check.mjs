import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
import {eras,stories} from './src/stories.js'
const require=createRequire(import.meta.url)
const json=name=>JSON.parse(fs.readFileSync(name,'utf8'))
const read=name=>fs.readFileSync(name,'utf8')
const chunks=fs.readdirSync('docs/data').filter(x=>/^geo\d+\.bin$/.test(x)).sort((a,b)=>+a.slice(3,-4)-b.slice(3,-4))
const D=JSON.parse(gunzipSync(Buffer.concat(chunks.map(f=>fs.readFileSync('docs/data/'+f)))))
const A=json('src/atlas.json'),events=json('src/chronicle.json'),library=json('catalog.json')
const {buildSync}=require('esbuild')
function load(entry){
 const compiled=buildSync({entryPoints:['src/'+entry+'.js'],bundle:true,write:false,platform:'node',format:'cjs',nodePaths:(process.env.NODE_PATH||'').split(':').filter(Boolean)})
 const m={exports:{}}
 Function('module','exports','require',compiled.outputFiles[0].text)(m,m.exports,require)
 return m.exports
}
const {roadsAt,tracksAt,buildingsAt,footprint,canalAt,phase,anchors,corridors}=load('layers')
const {gauge,contact,tram}=load('transit')
const ids=new Set(library.map(a=>a.id))
assert.equal(ids.size,library.length)
assert.equal(new Set(stories.map(s=>s.id)).size,stories.length)
assert.equal(new Set(events.map(e=>e.id)).size,events.length)
assert.equal(new Set(A.houses.map(a=>a[1])).size,A.houses.length)
assert.equal(new Set(A.houses.map(a=>a[0])).size,A.houses.length)
const script=read('src/theatre.js')
for(let s of stories){
 assert(s.refs.length>0)
 for(const id of [...s.refs,s.pic].filter(Boolean))assert(ids.has(id),id)
 assert(script.includes(' '+s.id+':['),s.id)
}
for(const e of events){
 assert(/^https?:/.test(e.url))
 const s=stories.find(t=>t.id===e.id)
 if(s&&e.xz){assert.deepEqual([s.x,s.z],e.xz);assert.equal(e.year,s.y)}
}
for(const [y,,,id] of eras)assert(stories.some(s=>s.id===id&&(s.y===y||y===2026)))
for(const [i,id,group,year,name,date,address,x,z,stamp] of A.houses){
 assert.deepEqual(D.b[i][2].slice(0,2),stamp,id)
 assert(A.lists[group].startsWith('https://ru.wikivoyage.org/')&&name&&date&&address&&year>1557&&year<=2026,id)
}
const dates=[...new Set([...eras.map(a=>a[0]),...stories.map(s=>s.y),...events.map(a=>a.year),1805,1871,1903,2006])].sort((a,b)=>a-b)
let appearances=0
for(const y of dates){
 const all=buildingsAt(y,D)
 const sites=new Map(all.map(b=>[b.key,b]))
 for(let [i,id,g,from] of A.houses){
  assert.equal(sites.has(i),y>=from,id+' at '+y)
  if(y>=from){assert.equal(sites.get(i).a,footprint(D,i),id);appearances++}
 }
 for(let b of all){
  if(b.key>=0&&y<2011&&b.kind==='building')assert(D.b[b.key][1]>0||b.key===3576)
 }
 for(const key of corridors(y))for(const [x,z,l,r] of anchors(key))assert(Number.isFinite(x+z)&&(l||r))
}
for(let i of [3890,3178])assert(A.houses.some(a=>a[0]===i))
assert.deepEqual([1896,1900,1912,1975,2026].map(y=>phase(3890,y)),['','shops','bank','bank','bank'])
assert.deepEqual([1710,1744,1793,1810,1817,1852,1896,2026].map(canalAt),['lowland','cut','blocked','works','quay','walk','bank','modern'])
assert.deepEqual([1896,1900,1903,1925,1975,2005,2007,2011,2026].map(y=>tracksAt(y).length),[0,1,5,6,4,3,2,0,0])
assert(!corridors(2005).includes('center'))
assert.equal(roadsAt(1805,D).find(r=>r[4]==='Сапожниковский мост')[3],'wood')
assert.equal(roadsAt(1896,D).find(r=>r[4]==='Сапожниковский мост')[3],'stone')
assert(!roadsAt(1852,D).some(r=>r[3]==='asphalt'))
assert(roadsAt(1896,D).some(r=>r[3]==='asphalt'&&r[4]==='Реальное училище'))
assert(!script.includes("'camel'")&&!read('src/streets.js').includes("'camel'"))
assert(read('src/marketScene.js').includes("'camel'"))
for(let y of [1900,1925,1975,1985,2007]){
 const boxes=[],parts=[]
 const k={shade(){},egg(){},rod(){},push(){},pop(){},box(...a){boxes.push(a)},part(...a){parts.push(a)}}
 tram(k,y,0)
 assert(boxes.some(([x,h,z,w,d])=>Math.abs(h+d/2-contact)<1e-5))
 const wheels=parts.filter(([s,x,h,z,w])=>s==='c'&&h===0&&z===0&&Math.abs(w-(y<1952?.74:.71))<.001)
 assert.equal(wheels.length,y<1952?4:8)
 assert.equal(gauge(y),y===1900||y===1925?1:1.524)
}
console.log({dates:dates.length,registered:A.houses.length,appearances,stories:stories.length,events:events.length,sources:ids.size})
