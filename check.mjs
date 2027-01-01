import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {eras,stories,still} from './src/stories.js'
import {spawn} from 'node:child_process'
// Four parts run at the same time, each in its own process: `node check.mjs 2` runs one.
// A block names its part, long ones apart. Code outside the blocks runs in every part.
const parts=4,only=+process.argv[2]
if(!process.argv[2]){
 const codes=await Promise.all(Array.from({length:parts},(_,n)=>new Promise(done=>spawn(process.execPath,[process.argv[1],n+1],{stdio:'inherit'}).on('close',code=>{if(code!==0)console.error('Part '+(n+1)+' failed');done(code)}))))
 process.exit(codes.every(c=>c===0)?0:1)
}
assert(only>=1&&only<=parts&&Number.isInteger(only),'parts are 1 to '+parts)
const part=n=>{assert(n>=1&&n<=parts);return n===only}
const require=createRequire(import.meta.url)
const json=name=>JSON.parse(fs.readFileSync(name,'utf8'))
const read=name=>fs.readFileSync(name,'utf8')
const chunks=fs.readdirSync('docs/data').filter(x=>/^geo\d+\.bin$/.test(x)).sort((a,b)=>+a.slice(3,-4)-b.slice(3,-4))
const D=JSON.parse(gunzipSync(Buffer.concat(chunks.map(f=>fs.readFileSync('docs/data/'+f)))))
const A=json('src/atlas.json'),events=json('src/chronicle.json'),library=json('catalog.json')
if(part(1)){
 const {readFinds}=await import('./research/check.mjs'),{errors}=readFinds()
 assert.deepEqual(errors,[],'research')
}
const {buildSync}=require('esbuild')
function load(entry,houses){
 const compiled=buildSync({entryPoints:['src/'+entry+'.js'],bundle:true,external:houses?['./houses.json']:[],write:false,platform:'node',format:'cjs',nodePaths:(process.env.NODE_PATH||'').split(':').filter(Boolean)})
 const m={exports:{}}
 Function('module','exports','require',compiled.outputFiles[0].text)(m,m.exports,name=>name==='./houses.json'?houses:require(name))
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
 assert(still.has(s.id)&&s.id!=='nansen'||script.includes(' '+s.id+':['),s.id)
}
// A story, a scene line and a card speak about the city. What the model guesses goes to README.md.
for(const t of [...stories.flatMap(s=>[s.title,s.text]),...events.flatMap(e=>[e.title,e.summary]),...json('src/monuments20.json').map(m=>m.fact),...json('register/facts.json').houses.map(h=>h.fact),
 ...[...read('src/placeHistory.js').matchAll(/ (?:text|before|after):'([^']*)'/g)].map(m=>m[1])])assert(t&&!/в модели|условн|обратите внимание|без крыши|точность около/i.test(t),t)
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
const {yearOf}=load('register')
for(const y of dates){
 const all=buildingsAt(y,D)
 const sites=new Map(all.map(b=>[b.key,b]))
 for(let [i,id,g,from] of A.houses){
  assert.equal(sites.has(i),y>=from,id+' at '+y)
  if(y>=from){assert.equal(sites.get(i).a,footprint(D,i),id);appearances++}
 }
 for(let b of all){
  if(b.key>=0&&y<2011&&b.kind==='building')assert(D.b[b.key][1]>0||b.key===3576||yearOf(b.key,D).by==='correction',b.key+' in '+y)
 }
 for(const key of corridors(y))for(const [x,z,l,r] of anchors(key))assert(Number.isFinite(x+z)&&(l||r))
}
for(let i of [3890,3178])assert(A.houses.some(a=>a[0]===i))
// Names and years corrected on 2026-12-30: contour, first year, name. The sources are in
// register/facts.json and corrections.json. The neighbours had these names by mistake.
for(const [i,year,name] of [[3178,1806,'индийского'],[15407,1795,'Московский торговый дом'],[745,1884,'Усейнова'],[721,1850,'Татарское подворье'],[1741,1825,'Армянское подворье'],[1740,1863,'Персидское подворье'],[3374,1907,'казачьего войска'],[2533,1902,'Губина'],[1835,1896,'Солиных'],[23171,1850,'пожарная часть'],[24068,1911,'Водонапорная станция']]){
 const row=A.houses.find(a=>a[0]===i);assert(row?.[3]===year&&row[4].includes(name),name)
}
// The house of 1806 is not in the view of 1793: the old court of the plan stands there.
assert.deepEqual([1793,1805,1806,1864].map(y=>phase(3178,y)),['','','court','rebuilt'])
assert(!buildingsAt(1793,D).some(b=>b.key===3178))
assert.deepEqual([1896,1900,1912,1975,2026].map(y=>phase(3890,y)),['','shops','bank','bank','bank'])
assert.deepEqual([1710,1744,1793,1810,1817,1852,1896,2026].map(canalAt),['lowland','cut','blocked','works','quay','walk','bank','modern'])
// The tram of 1903-1912 crosses the Vozdvizhensky Bridge and stays clear of the houses.
for(const y of [1903,1909,1912]){
 const [,line]=tracksAt(y),near=(x,z)=>{let d=1e9;for(let i=2;i<line.length;i+=2){const [a,b,c,e]=line.slice(i-2,i+2),t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(e-b))/((c-a)**2+(e-b)**2)));d=Math.min(d,Math.hypot(x-a-t*(c-a),z-b-t*(e-b)))}return d}
 assert(near(1441,-189)<1,'no tram on the bridge '+y)
 assert(near(2394,-270)<1,'the tram stops short of the depot '+y)
 for(const b of buildingsAt(y,D))for(let i=0;i<b.a.length;i+=2)assert(near(b.a[i],b.a[i+1])>1.6,y+' tram through house '+b.key)
}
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
if(part(4))console.log({dates:dates.length,registered:A.houses.length,appearances,stories:stories.length,events:events.length,sources:ids.size})

// Every gallery entry uses a real line in metres, not a local animation loop.
const {fleet,byCar,network,lineFor,train,layTrack}=load('railway')
const {kinds}=load('rolling')
assert.deepEqual(new Set(fleet.map(r=>r.id)),new Set(Object.keys(kinds)))
assert.equal(fleet.length,10)
assert.equal(fleet.filter(r=>kinds[r.id][4]).length,3)
assert.equal(byCar('608k').path,byCar('608km').path)
assert.equal(byCar('608k').anchors,byCar('608km').anchors)
assert.equal(byCar('ural').route,'')
assert.equal(byCar('ktm2').route,'')
assert.equal(network(2026).length,0)
assert.equal(network(1896).length,0)
assert.equal(network(2003)[1].row.staticOnly,true)
const placements=new Set()
let samples=0
for(const car of fleet){
 const line=lineFor(car)
 assert.equal(line.loop,car.route==='А')
 assert(car.start>line.margin&&line.length-car.start>line.margin)
 const photo=line.along(car.start)
 assert(Math.hypot(photo.x-car.focus[0],photo.z-car.focus[1])<10,car.id)
 assert(car.text&&car.photo&&car.sources.length>=2)
 for(const url of [...car.sources,car.photo])assert(/^https?:/.test(url))
 const [length,,rail,,gap]=kinds[car.id]
 assert.equal(rail,car.year<1959?1:1.524)
 assert.equal(network(car.year,car)[0].row.id,car.id)
 assert.equal(car.anchors.length%3,0)
 for(let i=0;i<car.anchors.length;i+=3){
  const [m,l,r]=car.anchors.slice(i,i+3)
  assert(m>=0&&m<line.length*10&&(!i||m>car.anchors[i-3]))
  for(const off of [l,r])assert(!off||off>=(car.double?35:23))
 }
 placements.add(car.wire)
 for(const [a,b,type] of car.sections){assert(a>=0&&a<b&&b<=line.length+.51);placements.add(type)}
 if(line.loop)assert.deepEqual(line.along(0),line.along(line.length))
 let last
 for(let d=line.loop?0:line.margin;d<line.length-(line.loop?0:length/2+.65);d+=.5){
  const {motor:m,trailer:r}=line.pose(d)
  for(const v of [m,r].filter(Boolean))assert([v.x,v.y,v.z,v.a,v.pitch,...v.turn].every(Number.isFinite))
  if(last){
   assert(Math.hypot(m.x-last.x,m.z-last.z)<.61,car.id+' '+d)
   assert(Math.cos(m.a-last.a)>Math.cos(.05),car.id+' heading at '+d)
  }
  const rel=car.year<1930?-2.72:car.id==='xm'?-1.484:gap?-.486:4.044
  const p=line.along(d+rel,car.double?1.564:0)
  assert(Math.abs((p.x-m.x)*Math.sin(m.a)+(p.z-m.z)*Math.cos(m.a))<.31,'wire '+car.id)
  if([[-617,593],[364,-578],[1698,721],[1903,257],[2238,-991]].some(([x,z])=>Math.hypot(m.x-x,m.z-z)<18))assert(m.y>.18,car.id+' bridge')
  if(gap)assert(Math.abs(Math.hypot(m.x-r.x,m.z-r.z)-gap)<.05)
  else assert.equal(r,null)
  last=m;samples++
 }
 let stack=0,pickups=0,placementsCount=0
 const check=(...a)=>{assert(a.flat().every(s=>typeof s!=='number'||Number.isFinite(s)));placementsCount++}
 const probe={push(...a){stack++;check(...a)},pop(){assert(--stack>=0)},part:check,rod:check,egg:check,shade:check,
  box(x,y,z,w,h,...a){check(x,y,z,w,h,...a);if(Math.abs(y+h/2-contact)<1e-6)pickups++}}
 train(probe,line,car.start,1,true)
 assert.equal(stack,0);assert.equal(pickups,1,car.id)
 assert(placementsCount>110)
 layTrack(()=>probe,line,check,buildingsAt(car.year,D))
 assert.equal(stack,0)
}
assert.equal(placements.size,6)
if(part(4))console.log({trams:fleet.length,poses:samples,suspensionTypes:placements.size})

// Validate the same paths used by the on-screen stop buttons and camera.
const {timetable}=load('journey')
const {places,groups,followPlace}=load('cityLife')
const {riversideRoute}=load('raf')
const {platformBounds,stopsFor}=load('platforms')
assert.equal(new Set(places.map(r=>r.id)).size,places.length)
for(const r of places){
 assert(r.text&&r.title&&r.source.startsWith('https://'),r.id)
 if(r.story)assert(stories.some(s=>s.id===r.story))
 if(r.archive)assert(ids.has(r.archive))
 assert([r.h,r.d,r.yaw,r.angle,r.year,r.x,r.z].every(Number.isFinite))
 const off=followPlace(r.id,0)
 if(off)assert(Math.hypot(off.x,off.z)<.01)
}
const route=riversideRoute(D)
assert.deepEqual([...new Set(route.parts.map(p=>p.i))],[1727,1008,1740])
assert(route.length>1500&&route.length<1900)
for(let t=0;t<route.duration;t+=.25){
 const p=route.current(t),q=route.current(t+.25)
 assert(Math.hypot(q.x-p.x,q.z-p.z)<3.1)
}
let haltCount=0,requestCount=0,landmarks=0
for(const row of fleet){
 const line=lineFor(row),card=timetable(line)
 const {duration,stops,sample,start,timeAt}=card
 assert(Number.isFinite(duration)&&duration>0)
 assert(Math.abs(start+sample(timeAt(row.start))-row.start)<.01)
 for(const p of stops){
  const at=timeAt(p.d)
  assert(p.name&&p.source&&at>=0&&at<=duration)
  assert(Math.abs(sample(at)-p.f)<.001,p.name)
  if(p.request)requestCount++
  else if(p.landmark)landmarks++
  else{haltCount++;assert(Math.abs(sample(at+3)-p.f)<.003)}
 }
 assert.equal(stopsFor(line).length,stops.length)
 assert.equal(stops.length===0,row.id==='ural')
 for(const b of platformBounds(line))assert([b.x,b.z,b.h,b.w,b.a,b.depth].every(Number.isFinite))
 for(let i=0;i<duration;i+=.57)assert(sample(i+.57)>=sample(i)-.00001)
}
const contexts={}
for(const y of [1896,1900,1918,1958,1965,1967,1970,1975,1985,1991,2003,2026]){
 let all=buildingsAt(y,D),seen=new Set()
 for(const b of all){
  assert(!seen.has(b.key),'repeat geometry '+b.key+' in '+y)
  seen.add(b.key)
  if(b.kind==='context'&&b.key>=0)assert.equal(b.a,D.b[b.key][2])
 }
 if(y>=1918)assert(seen.has(23221))
 if(y>=1896)assert(seen.has(1821))
 contexts[y]=all.filter(b=>b.kind==='context').length
}
// From 1975 on most assumed houses have given way to houses with a year.
assert(contexts[1970]>5000&&contexts[1975]>3500&&contexts[1985]>3500)
assert.equal(contexts[2026],0)
if(part(4))console.log({places:places.length,groups:groups.length,haltCount,requestCount,landmarks,raf:Math.round(route.length-36),contexts})

const {portraits,atYear,historicFigure,likenesses}=load('portraits')
const {people,guides,walks,buildingsByPerson}=load('cityLife')
assert.equal(walks.length,3)
for(const walk of walks){
 assert.equal(new Set(walk.ids).size,3)
 for(const id of walk.ids)assert(people.some(r=>r.id===id&&r.role),id)
}
assert.equal(people.filter(p=>!p.guide).length,14)
assert.equal(Object.keys(guides).length,20)
assert.equal(Object.keys(likenesses).length,49)
assert.equal(Object.keys(portraits).length,20)
for(const [id,key] of Object.entries(buildingsByPerson)){
 const r=people.find(p=>p.id===id)
 const a=A.houses.find(row=>row[0]===key)
 // Pallas was in the court that stood here before the house of 1806.
 assert(a&&(r.year>=a[3]||id==='pallas')&&Math.hypot(r.x-a[7],r.z-a[8])<40,id)
}
for(const [id,g] of Object.entries(guides)){
 assert(g.text&&g.title)
 assert.deepEqual(g.ids.slice().sort(),people.filter(p=>p.guide===id).map(r=>r.id).sort())
}
assert.equal(people.length,70)
assert.equal(people.filter(r=>r.site==='home').length,3)
assert.equal(new Set(people.filter(r=>r.site==='home').map(r=>[r.year,r.x,r.z].join())).size,1)
assert.equal(people.filter(r=>r.outside).length,2)
assert.deepEqual(atYear[1918].map(p=>p.id).sort(),['dogadin','velimir','vera','vladimir'])
assert.equal(Object.values(atYear).flat().length,Object.keys(portraits).length)
assert(!atYear[2026])
const sounds=new Set()
for(const r of people){
 const p=portraits[r.id],img=likenesses[r.id]
 if(r.guide)assert(guides[r.guide].ids.includes(r.id))
 for(const id of r.related)assert(people.some(t=>t.id===id&&id!==r.id),id)
 assert(!r.panorama||!p)
 if(img){
  const photo=fs.readFileSync('docs/people/'+r.id+'.jpg')
  assert(photo.readUInt16BE()===0xffd8&&photo.length>3000&&img.file&&img.credit,r.id)
 }
 if(p){
  assert(atYear[r.year].some(q=>q.id===r.id))
  assert([p.x,p.z,p.yaw,p.y??0].every(Number.isFinite))
  // Keep the sitter within the area framed by the overview, including large sites.
  const distance=Math.hypot(p.x-r.x,p.z-r.z)
  assert(distance<Math.min(50,r.d*.55),r.id)
  assert(distance<30||r.site==='theatre'||r.site==='temple',r.id)
 }
 if(r.voice)for(const lang of ['ru','en']){
  const clip=r.voice[lang]
  assert(r.voice.title&&r.voice.about&&/^https?:/.test(clip.source),r.id)
  assert(fs.statSync('docs/voices/'+clip.file+'.mp3').size>300000,r.id)
 }
 if(r.recreated){
  // Воссозданный голос читает только дословный текст и всегда назван воссозданным.
  const {title,about,text,file,source}=r.recreated
  assert(title&&text&&/^https?:/.test(source)&&about.startsWith('Это не запись'),r.id)
  assert(r.voice,r.id)
  assert(fs.statSync('docs/voices/'+file+'.mp3').size>300000,r.id)
 }
 const mp3=fs.readFileSync('docs/people/'+(r.guide||r.id)+'.mp3')
 assert(mp3.length>120000&&(mp3.toString('ascii',0,3)==='ID3'||mp3[0]===255),r.id)
 sounds.add(mp3.toString('base64'))
}
for(const [year,sitters] of Object.entries(atYear)){
 let depth=0,parts=0
 const part=(...args)=>{assert(args.flat().every(a=>typeof a==='string'||Number.isFinite(a)));parts++}
 const kit={push(...args){part(...args);depth++},pop(){assert(--depth>=0)},part,egg:part,box:part,rod:part,shade:part}
 historicFigure(kit,+year)
 assert.equal(depth,0)
 assert(parts>40*sitters.length)
}
assert.equal(sounds.size,34)
assert(!read('src/app.js').includes('speechSynthesis'))
// Blur behind the buttons is redone for every frame of the city and holds a phone back.
assert(!/backdrop-filter\s*:/.test(read('src/style.css')))
for(const [key,first] of [[3618,1909],[16536,1885],[3673,1919]]){
 for(const y of [first,1924,1985,2026]){
  const home=buildingsAt(y,D).filter(b=>b.key===key)
  assert.equal(home.length,1)
  assert.equal(home[0].a,footprint(D,key))
 }
}
if(part(4))console.log({people:people.length,figures:Object.keys(portraits).length,images:Object.keys(likenesses).length,audio:sounds.size})

// Dated churches, mosques and bridges appear in their first year, not before.
if(part(1)){
 const {temples,bridges}=load('dated'),{inside,waterAt,watersAt,lineDistance}=load('fortifications'),{scatter}=load('model')
 const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]])
 // Shared area in square metres, sampled at half a metre.
 const common=(a,b)=>{
  const [p,q]=[a,b].map(pairs),xs=p.map(v=>v[0]),zs=p.map(v=>v[1])
  let n=0
  for(let x=Math.min(...xs)+.25;x<Math.max(...xs);x+=.5)for(let z=Math.min(...zs)+.25;z<Math.max(...zs);z+=.5)if(inside(x,z,p)&&inside(x,z,q))n+=.25
  return n
 }
 const expected={4031:1902,1460:1907,1775:1845,1776:1845,524:1826,23931:1885,523:1810,525:1816,528:1898,3559:1900,526:1909,522:1909,4598:1892,4251:1860,3093:2011,24068:1911,4413:1958,4634:1826,3083:1960,12:1971,23171:1850,3525:1900,727:1903,1615:1907,27927:1778,1813:1725,1480:1937,156:1963,17167:1969}
 assert.deepEqual(Object.fromEntries([...temples].map(([i,t])=>[i,t.from])),expected)
 const {files,readBase,local}=await import('./register/register.mjs')
 // The map has no address inside some contours, the register does.
 const points=[...D.n,...D.a.map(([q,n,x,z])=>[D.q[q]+' '+n,x,z]),...readBase(files()).filter(r=>r.address).map(r=>[r.address.replace('Астрахань, ','').replaceAll(', ',' '),...local([r.lon,r.lat])])]
 for(const [i,{from,at,source}] of temples){
  const key='contour '+i,row=A.houses.find(a=>a[0]===i),a=footprint(D,i)
  assert(source.startsWith('https://')&&(!row||row[3]===from),key)
  // A neighbour must not take the place of the building named by the source.
  // The waterworks has no label on the map, its record in the register stands there.
  if(i===24068)assert(!at&&inside(-1980.6,-263.4,pairs(a))&&inside(-1986,-287,pairs(a)),key)
  else assert(points.some(([n,x,z])=>n===at&&inside(x,z,pairs(a))),key+' without '+at)
  assert(!buildingsAt(from-1,D).some(b=>b.key===i),key+' before '+from)
  for(const y of new Set([from,...dates.filter(y=>y>from&&y<2011)])){
   const all=buildingsAt(y,D)
   assert.equal(all.find(b=>b.key===i)?.a,a,key+' in '+y)
   for(const b of all)if(!temples.has(b.key)&&Math.hypot(b.a[0]-a[0],b.a[1]-a[1])<150)assert(common(a,b.a)<1,[key,b.key,y].join('/'))
  }
 }
 const on=y=>new Set(roadsAt(y,D).map(r=>r[5]))
 for(const {name,from,source,roads} of bridges){
  assert(source.startsWith('https://'))
  const before=on(from-1),after=on(from)
  for(const i of roads)assert(!before.has(i)&&after.has(i),name+' '+i)
  // The labels of the plan are the centroids of the segments.
  for(const [n,x,z] of D.s.filter(s=>s[0]===name))assert(roads.some(i=>{
   const p=pairs(D.r[i][2]);let l=0,u=0,v=0
   for(let j=1;j<p.length;j++){const [[a,b],[c,d]]=[p[j-1],p[j]],s=Math.hypot(c-a,d-b);l+=s;u+=s*(a+c)/2;v+=s*(b+d)/2}
   return Math.hypot(u/l-x,v/l-z)<2
  }),n+' '+x)
 }
 assert.equal(D.s.filter(s=>s[0]==='Новый мост').length,bridges[0].roads.length)
 assert.equal(roadsAt(2026,D).length,D.r.length)
 for(const y of [1975,1985,2003,2026])assert(on(y).has(8),'Militseysky bridge '+y)
 // No tram, bus or minibus route uses a span with an opening year.
 const spans=bridges.flatMap(b=>b.roads.map(i=>pairs(D.r[i][2])))
 const {vehicleOffset,trafficViews}=load('mobility')
 const clear=(x,z,what)=>{for(const s of spans)assert(lineDistance(x,z,s)>12,what)}
 for(const car of fleet){const line=lineFor(car);for(let d=0;d<line.length;d+=5){const p=line.along(d);clear(p.x,p.z,car.id)}}
 for(let t=0;t<route.duration;t++){const p=route.current(t);clear(p.x,p.z,'raf')}
 for(const v of trafficViews)if(v.id!=='raf')for(let t=0;t<200;t++){const p=vehicleOffset(v.id,t);clear(v.x+p.x,v.z+p.z,v.id)}
 for(const y of [1975,1985,2003])for(const p of tracksAt(y))for(const [x,z] of pairs(p))clear(x,z,'track '+y)
 const wetBy={}
 for(const y of dates){
  const fast=waterAt(y,D),shapes=watersAt(y,D).map(w=>w.rings).map(r=>r.map(pairs))
  // The indexed test must agree with the drawn outlines, holes included.
  const wet=(x,z)=>{const now=shapes.some(r=>r.filter(a=>inside(x,z,a)).length%2>0);assert.equal(fast(x,z),now);return now}
  let planted=0,dropped=0
  assert(wet(-820,-2153),'Volga in '+y)
  for(let j=0;j<4;j++)scatter(fast,(x,z)=>{assert(!wet(x,z));planted++},(x,z)=>{assert(wet(x,z));dropped++})
  assert.equal(planted+dropped,2680);assert(planted>400&&dropped>0)
  wetBy[y]=Math.round(dropped/4)
 }
 console.log({dated:temples.size,bridges:bridges.length,treesInWater:wetBy[1912]})
}

// The Volga after the plans of 1786, 1810, 1820, 1836, 1884 and 1901.
if(part(1)){
 const {watersAt,waterAt,core,inside}=load('fortifications'),pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]]),found={}
 const wet=Object.fromEntries(dates.map(y=>[y,waterAt(y,D)])),today=waterAt(2026,D)
 // Island, right bank of today's river, spit south of the harbour, creek behind the spit, river under the kremlin.
 const spots=[[-600,-800],[-1600,-600],[-1500,1100],[-35,-282],[-350,-150]]
 for(const [y,is] of [[1670,'10111'],[1793,'10101'],[1810,'10110'],[1817,'11100'],[1858,'01000'],[1880,'11000'],[1896,'11000'],[1912,'11000'],[1925,'11000'],[1942,'01000'],[2026,'01000']])assert.equal(spots.map(p=>+wet[y](...p)).join(''),is,'river of '+y)
 assert.deepEqual([1810,1817,1838,1896,1925,1942].map(y=>waterAt(y,D)(-2200,1400)),[true,true,true,true,true,false])
 for(const y of dates){
  assert(core.every(p=>!wet[y](...p)),'kremlin in water '+y)
  if(y>=1926)continue
  const fresh=([x,z])=>wet[y](x,z)&&!today(x,z)
  const at=buildingsAt(y,D).filter(b=>pairs(b.a).some(fresh)).map(b=>b.key+' '+b.kind)
  const lines=roadsAt(y,D).filter(r=>!r[1]&&pairs(r[2]).some(fresh)).map(r=>r[4]||r[2].slice(0,4).join())
  if(at.length||lines.length)found[y]=[at,lines]
 }
 assert.deepEqual(found,{},'houses or streets in the old river')
}

// 1958-1960: the dated houses of the register over the plan of 1942.
if(part(3)){
 const {postwar,roads58,shells,shellsAt,boats58,monument,square,STREET58}=load('city1958'),{waterAt,inside}=load('fortifications'),{yearOf}=load('register')
 const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]])
 assert.deepEqual([1957,1958,1960,1961].map(postwar),[false,true,true,false])
 assert.equal(roads58(1957,D).length,0);assert(roads58(1958,D).every(r=>r[2].length>=4&&r[5]<=STREET58))
 const all=buildingsAt(1958,D),keys=new Set(all.map(b=>b.key))
 assert.equal(keys.size,all.length);assert(all.length>17000&&all.length<20000)
 // A house with a year of its own is never there before it.
 for(const b of all)if(b.key>=0&&b.kind==='dated')assert(yearOf(b.key,D).value<=1958,'too early '+b.key)
 // The shells of Lenin Square, 6 and 10 are not houses yet, 8 and 12 are.
 assert.deepEqual([1957,1958,1959,1960,1961].map(y=>shellsAt(y).length),[0,2,1,0,0])
 for(const s of shells){assert.equal(yearOf(s.key,D).value,s.until);assert(!keys.has(s.key))}
 assert(keys.has(26)&&keys.has(18))
 const wet=waterAt(1958,D);assert(boats58.length>20&&boats58.every(([x,z])=>wet(x,z)))
 assert(inside(...monument,pairs(square))&&!all.some(b=>b.kind!=='church'&&inside(...monument,pairs(b.a))))
}

// The city of 1926-1960 off the plan of 1942.
if(part(3)){
 const {city42:C,planned42,roads42,houses42,LOT,PLANT}=load('city1942'),{waterAt,inside,lineDistance}=load('fortifications')
 const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]]),ours=b=>b.key<=PLANT&&b.key>PLANT-1000||b.key<=LOT&&b.key>LOT-20000
 assert.deepEqual([1925,1926,1960,1961].map(planned42),[false,true,true,false])
 for(const y of [1925,1961,1975]){assert.equal(roads42(y,D).length,0);const known=[];assert.equal(houses42(known,y,D),known);assert(!buildingsAt(y,D).some(ours))}
 for(let i=0;i<C.roads.length;i+=4){const [j,a,b,w]=C.roads.slice(i,i+4);assert(a<b&&2*b+1<D.r[j][2].length&&w>=4&&w<=20,'road '+i)}
 assert(C.houses.every(i=>D.b[i])&&C.lots.length%4===0)
 // Counted on the plan: 33 and 9 tanks at two depots of the right bank, a railway bridge of about 1150 m.
 assert.deepEqual([C.tanks.filter(t=>t[0]<-3000).length,C.tanks.length,C.piers.length],[33,42,10])
 const [x,z,X,Z]=C.span,L=Math.hypot(X-x,Z-z),wet=waterAt(1942,D)
 assert(Math.abs(L-1150)<60&&!wet(x,z)&&!wet(X,Z))
 assert([...Array(100).keys()].some(i=>wet(x+(X-x)*i/100,z+(Z-z)*i/100)))
 const all=buildingsAt(1942,D),mine=all.filter(ours)
 assert.equal(new Set(all.map(b=>b.key)).size,all.length)
 assert(mine.length>8000&&mine.length<9000)
 for(const b of mine)for(const [u,v] of pairs(b.a))assert(!wet(u,v),b.key+' in the water')
 for(const [u,v] of C.tanks){assert(!wet(u,v));assert(!mine.some(b=>inside(u,v,pairs(b.a))),'house in a tank')}
 for(let i=0;i<10;i+=2)assert(wet(C.piers[i],C.piers[i+1]),'pier on land')
 // Nothing assumed stands on the axis of a street.
 const cells=new Map,at=(u,v)=>Math.floor(u/40)*1e4+Math.floor(v/40)
 for(const b of mine){const p=pairs(b.a);for(const k of new Set(p.map(v=>at(...v))))cells.set(k,[...cells.get(k)||[],p])}
 let on=0,steps=0
 for(const [,,p] of roads42(1942,D)){const v=pairs(p);for(let i=1;i<v.length;i++){const [[a,b],[c,d]]=[v[i-1],v[i]],n=Math.ceil(Math.hypot(c-a,d-b)/2);for(let t=0;t<n;t++){const u=a+(c-a)*t/n,w=b+(d-b)*t/n;steps++;if(cells.get(at(u,w))?.some(h=>inside(u,w,h)))on++}}}
 console.log({city1942:{houses:C.houses.length,lots:C.lots.length/4,plants:C.plants.length,shown:all.length,roads:roads42(1942,D).length,on,steps}})
 assert(on<steps*.002)
}

// The outskirts of 1880-1925 off the plan of 1901.
if(part(4)){
 const {outskirts:S,outskirtYear,outskirtRoads,outskirtHouses,guessed,OUTER}=load('outskirts'),{waterAt,inside,lineDistance}=load('fortifications'),{meet}=load('satellite')
 const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]]),ours=b=>b.outer||b.key<=OUTER&&b.key>OUTER-20000
 assert(fs.statSync('src/outskirts.json').size<120*1024)
 assert.deepEqual([1879,1880,1925,1926].map(outskirtYear),[false,true,true,false])
 for(const y of [1871,1926,1942,1975]){assert.equal(outskirtRoads(y,D).length,0);const known=[];assert.equal(outskirtHouses(known,y,D),known);assert(!buildingsAt(y,D).some(ours)&&!roadsAt(y,D).some(r=>r[5]<=-40000),y)}
 for(let i=0;i<S.axes.length;i+=6){const [from,to,j,a,b,w]=S.axes.slice(i,i+6);assert(D.r[j]&&!D.r[j][1]&&a<b&&w>=5&&w<=8&&[1880,1896,1900].includes(from)&&to>=1924,'axis '+j)}
 // The waterworks of the Cossack village has stood on dry land since 1911.
 for(const y of [1911,1912,1925,2026]){const wet=waterAt(y,D);for(const [u,v] of pairs(footprint(D,24068)))assert(!wet(u,v),'the waterworks is in the water in '+y)}
 const shown=[],report={}
 for(const y of [1880,1896,1900,1912,1925]){
  const all=buildingsAt(y,D),mine=all.filter(ours),wet=waterAt(y,D),box=a=>{const p=pairs(a);return [0,1].flatMap(k=>[Math.min(...p.map(v=>v[k])),Math.max(...p.map(v=>v[k]))])}
  assert.equal(new Set(all.map(b=>b.key)).size,all.length)
  for(const b of mine)for(const [u,v] of pairs(b.a))assert(!wet(u,v),b.key+' in the water in '+y)
  const cells=new Map,at=(u,v)=>Math.floor(u/50)*1e4+Math.floor(v/50),of=([x,X,z,Z])=>{const r=[];for(let i=Math.floor(x/50);i<=Math.floor(X/50);i++)for(let j=Math.floor(z/50);j<=Math.floor(Z/50);j++)r.push(i*1e4+j);return r}
  for(const b of all)for(const k of of(box(b.a)))cells.set(k,[...cells.get(k)||[],b])
  let on=0
  // The outline of today may touch its neighbour by a wall.
  for(const b of mine)for(const c of new Set(of(box(b.a)).flatMap(k=>cells.get(k))))if(c!==b&&meet(b.a,c.a))on++
  assert.equal(on,0,'houses in houses in '+y)
  for(const [w,bridge,p] of roadsAt(y,D))if(!bridge)for(let i=2;i<p.length;i+=2){
   const [x,z,X,Z]=p.slice(i-2,i+2),n=Math.ceil(Math.hypot(X-x,Z-z)/3)||1
   for(let t=0;t<=n;t++){const u=x+(X-x)*t/n,v=z+(Z-z)*t/n,b=cells.get(at(u,v))?.find(b=>ours(b)&&inside(u,v,pairs(b.a)));assert(!b,b?.key+' on a street in '+y)}
  }
  for(const line of tracksAt(y))for(const b of mine){const p=pairs(line);for(const [u,v] of pairs(b.a))assert(lineDistance(u,v,p)>2.5,b.key+' on the rails in '+y)}
  for(const [w,,p] of outskirtRoads(y,D))for(const [u,v] of pairs(p))assert(!wet(u,v),'street in the water in '+y)
  shown.push(mine.length);report[y]=mine.length
 }
 console.log({outskirts:report})
 // A dated house built in between may take the place of a few assumed ones.
 assert(shown[0]>2500&&shown.every((n,i)=>!i||i===4||n>=shown[i-1]-20)&&shown[3]<=5000,String(shown))
 // Wharves by the Bolda, the brickworks and the racecourse of the plan have no rows of houses.
 for(const [x,z,r] of [[1300,-3500,500],[1150,-2900,250],[-335,2049,150],[1807,-1207,120]])assert(!buildingsAt(1912,D).some(b=>ours(b)&&Math.hypot(b.a[0]-x,b.a[1]-z)<r),'houses at '+x+' '+z)
 // The right bank before the plan of 1901: only the rows by the water.
 const west=y=>buildingsAt(y,D).filter(b=>ours(b)&&b.a[0]<-1500&&b.a[1]<600).length
 assert(west(1880)>50&&west(1896)===west(1880)&&west(1900)>5*west(1880))
 const key=S.houses[0][1];assert(guessed(key,1912)&&!guessed(key,1926)&&!guessed(undefined,1912))
}

// Bridges: the table, the height of every deck, trams on it, the walker, triangles.
if(part(2)){
 const {table,tableAt,bridgesAt,floorAt,LEVEL,ROOM}=load('bridges'),{buildBridge}=load('bridgeForms'),{waterAt}=load('fortifications'),{fleet,lineFor,network}=load('railway')
 const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]])
 assert.equal(new Set(table.map(b=>b.id)).size,table.length)
 for(const {id,phases,rows,axis} of table){
  phases.forEach((p,i)=>{
   assert(p.source||p.guess,id+' phase '+p.from)
   assert(!p.source||p.source.length>8,id)
   assert(i===phases.length-1?!p.to:p.to===phases[i+1].from-1,id+' phases '+p.from)
   assert(p.from<=(p.to??9999),id)
  })
  // The written axis has to follow the rows of the map.
  const off=(x,z)=>Math.min(...pairs(axis).slice(1).map(([X,Z],i)=>{const [a,b]=pairs(axis)[i],u=X-a,v=Z-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));return Math.hypot(x-a-u*t,z-b-v*t)}))
  // The far end of the city part of the Old Bridge is left at street level, see there.
  if(id!=='old-east')for(const i of rows)for(const [x,z] of pairs(D.r[i][2]))assert(off(x,z)<14,id+' row '+i)
 }
 // No bridge before the first year a source knows it.
 const has=(y,id)=>tableAt(y).decks.some(d=>d.id===id)
 for(const [id,y] of [['sapozhnikov',1805],['commercial',1867],['yamgurcheev',1874],['lovers',1885],['victory',1912],['old',1952],['militia',1961],['kirikili',1965],['new',1988],['friendship',2012]])assert(!has(y-1,id)&&has(y,id),id+' '+y)
 const report={}
 for(const y of [1805,1817,1867,1896,1912,1925,1942,1975,1985,1991,2003,2011,2020,2026]){
  const roads=roadsAt(y,D),field=bridgesAt(y,roads),wet=waterAt(y,D)
  let all=0
  assert.equal(bridgesAt(y,roads),field)
  for(const d of field.decks){
   const name=d.id+' '+y,n=d.x.length
   assert(d.h.every(Number.isFinite)&&d.nx.every(Number.isFinite),name)
   // The ends lie on the street, a side ramp starts on its main deck.
   if(!d.drawn){
    if(!d.on)assert(Math.abs(d.h[0]-LEVEL)<.03,name+' first end '+d.h[0])
    else assert(Math.abs(d.h[0]-field.at(d.x[0],d.z[0]))<.2,name+' leaves its bridge')
    assert(Math.abs(d.h.at(-1)-LEVEL)<.03,name+' last end '+d.h.at(-1))
    const limit=d.id==='new'?.0405:d.form==='foot'||d.people?.125:d.on?.095:.0901
    for(let i=1;i<n;i++)assert(Math.abs(d.h[i]-d.h[i-1])/(d.s[i]-d.s[i-1])<=limit,name+' slope at '+d.s[i])
    const count=buildBridge(d,{wet,field,roads,year:y}).p.length/9
    all+=count
    if(d.id==='new'){assert(count<20000);assert(Math.max(...d.h)>16)}
   }
   // Over the middle of the water there is air under the beams.
   if(y>=1975){
    const over=[]
    for(let i=1;i<n;i++)for(let s=0;s<d.s[i]-d.s[i-1];s++){
     const t=s/(d.s[i]-d.s[i-1]),x=d.x[i-1]+(d.x[i]-d.x[i-1])*t,z=d.z[i-1]+(d.z[i]-d.z[i-1])*t
     if(wet(x,z))over.push(d.h[i-1]+(d.h[i]-d.h[i-1])*t)
    }
    // A path of twenty metres cannot climb that high.
    if(over.length>8)assert(over[over.length>>1]>(d.length<45?.1:1.3),name+' is '+over[over.length>>1]+' above the water')
   }
  }
  // Nothing marked as a bridge is left flat over the water.
  if(y>=1975)for(const [,bridge,p,,,i] of roads)if(bridge){
   const a=pairs(p)
   for(let j=1;j<a.length;j++){const x=(a[j][0]+a[j-1][0])/2,z=(a[j][1]+a[j-1][1])/2;if(wet(x,z))assert(field.at(x,z)>(Math.hypot(a[j][0]-a[j-1][0],a[j][1]-a[j-1][1])<12?.1:.3),'row '+i+' '+y)}
  }
  assert(all<60000,y+': '+all+' triangles')
  report[y]=Math.round(all)
 }
 // Rails lie on the deck in every year of the trams, and climb without a step.
 let onDeck=0
 for(const line of [...fleet.map(c=>lineFor(c)),...[1900,1903,1912,1925,1975,1985,2003].flatMap(y=>network(y))]){
  const f=tableAt(line.row.year)
  let last
  for(let d=0;d<line.length;d++){
   const p=line.along(d),h=f.at(p.x,p.z)
   if(h>.3){assert(Math.abs(p.y-h-.09)<.05,line.row.id+' '+line.row.year+' '+d+': '+(p.y-h));onDeck++}
   if(last!==undefined)assert(Math.abs(p.y-last)<.15,line.row.id+' step at '+d+': '+(p.y-last))
   last=p.y
  }
 }
 assert(onDeck>500)
 // The walker: up the slope, under a high deck, set down on land, on water, on a low deck.
 assert.equal(floorAt(0,.4),.4)
 assert.equal(floorAt(0,9),0)
 assert.equal(floorAt(9,9.3),9.3)
 assert.equal(floorAt(9,null),0)
 assert.equal(floorAt(0,9,{jump:true}),0)
 assert.equal(floorAt(0,9,{jump:true,wet:true}),9)
 assert.equal(floorAt(0,ROOM-.1,{jump:true}),ROOM-.1)
 assert.equal(floorAt(0,6,{solid:true}),6)
 console.log({bridges:table.length,triangles:report,railsOnDecks:onDeck})
}

// Shapes of the mosques and churches by year, crossings of the canal.
if(part(4)){
 const {temples,formOf,crossings,crossingsAt}=load('dated'),{sizes,buildTemple,crossing,sites}=load('temples'),{inside,waterAt,lineDistance}=load('fortifications'),{stationsAt,stationLots}=load('landmarks20'),{lostAt,lostLots,arkadia,summerTheatre,parkTrees,parkOpen}=load('leisure'),{cinemasAt,cinemaLots}=load('soviet20'),{childhoodAt,childhoodLots,childhoodGrounds,treesAt,yard,soda,rybak,stadion,boulevard,town}=load('childhood')
 const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]])
 const forms={
  523:{1809:'',1810:'dark',1912:'dark',1929:'dark',1930:'cut',1975:'cut',1985:'cut',2007:'cut',2008:'blue',2026:'blue'},
  4031:{1901:'',1902:'church',1966:'church',1967:'station',1985:'station',1998:'station',1999:'church'},
  4598:{1891:'',1892:'church',1940:'church',1941:'flats',2026:'flats'},
  524:{1825:'',1826:'shaft',1912:'shaft',1919:'bare',1922:'bare',1925:'shaft',1937:'shaft',1938:'bare',1975:'bare',1985:'bare',2001:'bare',2007:'tower',2026:'tower'},
  528:{1897:'',1898:'brick',2007:'brick',2026:'painted'},
  4251:{1859:'',1860:'domed',1925:'domed',1939:'plain',2026:'plain'},
  525:{1815:'',1816:'light',1912:'light',1929:'light',1930:'school',1975:'school',1985:'school',1987:'ruin',2007:'ruin',2008:'new',2026:'new'},
  526:{1908:'',1909:'whole',2026:'whole'},522:{1908:'',1909:'whole',2026:'whole'},
  23931:{1884:'',1885:'domes',1937:'domes',1938:'shorn',1942:'shorn',1945:'caps',2010:'caps',2011:'domes'},24068:{1910:'',1911:'works',2026:'works'},4413:{1957:'',1958:'pavilion'},
  3083:{1958:'',1975:'dome',2007:'dome',2026:'circus'},12:{1958:'',1975:'lotos',1985:'lotos',2007:'azimut'},23171:{1849:'',1850:'lookout',1942:'lookout',1975:'lookout',1985:'stump',2026:'stump'},
  1480:{1925:'',1942:'communal',2026:'communal'},156:{1958:'',1975:'institute',2026:'institute'},17167:{1958:'',1975:'club',2007:'club',2026:''},
  3093:{2010:'',2011:'opera',2026:'opera'},
  3525:{1899:'',1900:'brick',1942:'brick',1985:'brick',2007:'brick',2026:'gold'},727:{1902:'',1903:'domes',1925:'domes',1930:'shorn',1958:'shorn',2026:'shorn'},
  1615:{1906:'',1907:'chapel',1942:'chapel',1958:'blue',2007:'blue',2026:'brown'},1813:{1724:'',1744:'tent',2026:'tent'},
  27927:{1777:'',1793:'church',1958:'church',1975:'shop',1985:'shop',2007:'church',2026:'church'},
  4634:{1825:'',1826:'drum',2026:'drum'},
  3559:{1899:'',1900:'river',1925:'river',1935:'house',1985:'house',2007:'twin',2026:'twin'},
  1460:{1906:'',1907:'five',1925:'five',1930:'single',2007:'single',2011:'tower',2026:'gold'},
  1775:{1844:'',1845:'low',1896:'low',1897:'tent',1912:'tall',1938:'bare',2007:'bare',2026:'tower'},1776:{1844:'',1845:'low',1912:'tall',2026:'tower'}
 }
 for(const [key,years] of Object.entries(forms))for(const [y,form] of Object.entries(years))assert.equal(formOf(+key,+y),form,key+' in '+y)
 // The highest solid point within r metres of a place, by form.
 const top=(m,x=0,z=0,r=1e9)=>{let h=0;for(let i=0;i<m.p.length;i+=3)if(Math.hypot(m.p[i]-x,m.p[i+2]-z)<r)h=Math.max(h,m.p[i+1]);return h}
 const model={},triangles={}
 for(const [key,{phases}] of temples)if(phases){
  assert(phases.every((p,i)=>/^https:/.test(p.source)&&(!i||p.from>phases[i-1].from))&&phases[0].from===temples.get(key).from,key)
  for(const {from,form} of phases)if(form&&!model[key+form]){
   const m=model[key+form]=buildTemple(key,from,D),outline=pairs(footprint(D,key)),n=m.p.length/9
   // The opera house is 150 m long, the Kazan cathedral had five domes and three towers.
   assert(n>200&&n<=(form==='opera'||form==='five'?4400:4000)&&m.p.length===m.c.length&&m.p.every(Number.isFinite),key+form)
   triangles[key+form]=n
   // The contours leave out an apse, or the porch with the bell tower.
   // The circus was rebuilt on a wider plan.
   const reach={526:3.2,3559:2.6,1775:7.5,12:3.2,3083:5}[key]||1.7
   for(let i=0;i<m.p.length;i+=3){
    const [x,y,z]=m.p.slice(i,i+3)
    assert(y>-.3&&(inside(x,z,outline)||outline.some(([a,b],j)=>{
     const [c,d]=outline[(j+1)%outline.length],t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/((c-a)**2+(d-b)**2)))
     return Math.hypot(a+(c-a)*t-x,b+(d-b)*t-z)<reach
    })),[key,form,x,y,z].join(' '))
   }
  }
 }
 // Every level printed in a source is a level of the model.
 const has=(m,h)=>m.p.some((y,i)=>i%3===1&&Math.abs(y-h)<.02)
 for(const [name,key] of [['523dark',523],['523blue',523],['526whole',526],['4031church',4031]])for(const [what,h] of Object.entries(sizes[key].stated))assert(has(model[name],h-sizes[key].ground),name+' '+what)
 for(const [name,h] of [['523dark',28.75],['523blue',28.75],['523cut',23.65],['526whole',32.52],['4031church',50.1],['4031station',50.1],['4598church',32],['4598flats',13.5]])assert(Math.abs(top(model[name])-h)<.02,name+' '+top(model[name]))
 // The dome of St Vladimir is 12 m across at its springing.
 const ring=model['4031church'].p.flatMap((y,i,p)=>i%3===1&&Math.abs(y-37.3)<.01?[Math.hypot(p[i-1]+1153.5,p[i+1]-1202.5)]:[])
 assert(ring.some(r=>Math.abs(r-6)<.01))
 // Losses: minaret and apse, tower of the kirche, bell tower, dome and turrets.
 assert(top(model['523dark'],-40.8,796.7,3)>28&&top(model['523cut'],-40.8,796.7,3)<8)
 const south=m=>m.p.reduce((a,z,i)=>i%3===2?Math.max(a,z):a,0)
 assert(south(model['523dark'])-south(model['523cut'])>1.5)
 for(const f of ['shaft','tower'])assert(top(model['524'+f],-519.3,958.7,2)>18)
 assert(top(model['524bare'],-519.3,958.7,2)<9&&top(model['524bare'])===24)
 assert(top(model['4251domed'])>15&&top(model['4251plain'])<12)
 // The Kazan cathedral lost its tower and side domes, its main dome never went.
 assert(top(model['1460five'],777.8,-752,3)>45&&top(model['1460single'],777.8,-752,3)<22&&top(model['1460gold'],777.8,-752,3)>45)
 for(const f of ['five','single','tower','gold'])assert(Math.abs(top(model['1460'+f],798.4,-753.1,2)-34.5)<.02,f)
 for(const [f,h] of [['five',27],['single',19],['tower',19],['gold',19]])assert(f==='five'?top(model['1460'+f],789.4,-743.9,2)>h:top(model['1460'+f],789.4,-743.9,2)<h,f)
 for(const f of ['low','tent','tall','tower'])assert(top(model['1775'+f],1716.9,-774.1,2)>19)
 assert(top(model['1775bare'],1716.9,-774.1,2)<9&&top(model['1775tent'],1732,-776,2)<21&&top(model['1775bare'],1732,-776,2)>28)
 assert(top(model['525light'])>28&&top(model['525school'])<13&&top(model['525ruin'])<11&&top(model['3559river'])>30&&top(model['3559house'],1897.7,527.2,4)<14)
 const rows=(m,z)=>m.p.reduce((a,v,i)=>i%3===2?Math.min(a,v):a,z)
 assert(rows(model['3559house'],999)>524&&rows(model['3559twin'],999)<512)
 assert(top(model['727domes'])>35&&top(model['727shorn'])<17&&top(model['3525brick'])===top(model['3525gold'])&&top(model['1615blue'])>top(model['1615chapel'])+3)
 assert(top(model['23931shorn'])<top(model['23931caps'])-2)
 // Porch, tower and apses outside the contour keep off the neighbouring lots.
 for(const y of dates)if(formOf(1775,y)){
  const lots=buildingsAt(y,D).filter(b=>![1775,1776].includes(b.key)&&Math.hypot(b.a[0]-1732,b.a[1]+776)<60).map(b=>pairs(b.a)),m=model['1775'+formOf(1775,y)]
  for(let i=0;i<m.p.length;i+=3)assert(!lots.some(a=>inside(m.p[i],m.p[i+2],a)),'1775 in '+y)
 }
 // A modelled contour stays in the shared list for the flat map and the
 // search, and the city leaves out its generic house.
 assert.match(read('src/model.js'),/if\(formOf\(key,year\)\)\{[^}]*tile\.lot=lot\s*continue/)
 for(const y of dates){
  const lots=buildingsAt(y,D),roads=roadsAt(y,D),shown=lots.filter(b=>formOf(b.key,y)).map(b=>b.key)
  assert.deepEqual(shown.sort(),Object.keys(forms).map(Number).filter(k=>formOf(k,y)).sort(),y)
  assert.equal(sites(y,D,roads).length,shown.filter(k=>k!==522&&k!==1776).length+crossingsAt(y).length+lostAt(y).length+stationsAt(y).length+cinemasAt(y).length+childhoodAt(y).length)
 }
 // Squares, lake and embankment of the present city.
 {
  const {grounds,groundsAt,hillAt,quayLine,lakeShore}=load('grounds'),ids=y=>groundsAt(y).map(g=>g.id)
  assert.deepEqual([ids(1957),ids(1958),ids(1985),ids(2006)],[['stadium55','soda','pioneers','volga55','volgayard'],['lake58','swans58','stadium55','soda','pioneers','volga55','volgayard','lenin'],['lake58','swans58','town83','bank80','post87','pioneers','lenin'],['lake58','swans58','town83','bank80','lenin']])
  assert(ids(2007).includes('peter')&&!ids(2008).includes('quay0')&&ids(2009).includes('quay0')&&!ids(2010).includes('opera')&&ids(2011).includes('opera'))
  for(const g of grounds)for(const y of [g.from,g.to?g.to-1:2026]){
   const m=g.make(y),n=m.p.length/9
   assert(n>50&&n<2400&&m.p.length===m.c.length&&m.p.every(Number.isFinite),g.id+' '+n)
  }
  const wet=waterAt(2026,D),lots=buildingsAt(2026,D).filter(b=>b.key!==3093)
  // The walk follows the river and leaves the houses alone.
  for(const [i,[x,z,w]] of quayLine.entries()){
   const [X,Z]=quayLine[i+1]||quayLine[i-1],k=(i+1<quayLine.length?1:-1)/Math.hypot(X-x,Z-z),u=(Z-z)*k,v=(x-X)*k
   assert(wet(x-u*9,z-v*9)&&!wet(x+u*w,z+v*w),'quay '+x+' '+z)
  }
  for(const [x,z] of lakeShore)assert([-6,6].some(d=>wet(x+d,z)||wet(x,z+d)),'lake '+x+' '+z)
  // The mound carries the opera house and ends before its neighbours and the past.
  assert(Math.abs(hillAt(2026,1009,-1129)+sizes[3093].ground)<.01&&hillAt(2010,1009,-1129)===0)
  for(const b of lots)assert(pairs(b.a).every(([x,z])=>!hillAt(2026,x,z)),'house '+b.key+' in the mound')
 }
 // Houses gone by today: a source for each, no later house on the plot while they stand.
 const {gone,goneLots}=load('gone')
 assert.equal(new Set(goneLots(1985).map(l=>l.key)).size,gone.length)
 for(const h of gone)assert(h.fid&&/^https:/.test(h.source)&&h.from<h.to&&h.a.length>=8&&h.floors>0&&h.note,'gone '+h.address)
 for(const [y,n] of [[1957,0],[1958,3],[1970,3],[1985,4],[2010,4],[2011,1],[2020,1],[2021,0],[2026,0]]){
  const l=goneLots(y),all=buildingsAt(y,D);assert.equal(l.length,n,'gone '+y)
  for(const g of l)assert(!all.some(b=>b.key!==g.key&&pairs(b.a).some(v=>inside(...v,pairs(g.a)))),'house in '+g.key+' '+y)
 }
 // Monuments by year and the settlement of the shipyard.
 {
  const {monuments,standing,build,monumentsAt,inTheWay}=load('monuments20'),{shipyard}=load('shipyard'),en=json('locales/en.json'),ids=y=>standing(y).map(m=>m.id).sort()
  assert.equal(new Set(monuments.map(m=>m.id)).size,monuments.length)
  for(const m of monuments){
   assert([...m.source,...m.photo].length&&[...m.source,...m.photo,...(m.place?[m.place]:[])].every(s=>s.startsWith('https://')),m.id+' sources')
   assert(m.from&&(!m.to||m.to>m.from)&&en[m.name]&&en[m.fact],m.id)
   if(m.card)continue
   const s=build(m),n=s.p.length/9
   assert(n>50&&n<900&&s.p.length===s.c.length&&s.p.every(Number.isFinite),m.id+' '+n)
   assert(inTheWay(m.from)(m.x,m.z)&&!inTheWay(m.from-1)(m.x,m.z))
   for(const y of [m.from,...dates].filter(y=>y>=m.from&&(!m.to||y<m.to))){
    assert(!waterAt(y,D)(m.x,m.z),m.id+' in the water '+y)
    for(const b of buildingsAt(y,D))assert(!pairs(b.a).some(([x,z])=>Math.hypot(x-m.x,z-m.z)<Math.min(m.r,5)),m.id+' in a house '+y)
   }
  }
  assert.deepEqual(ids(1912),[])
  assert.deepEqual(ids(1942),['burov','kirov','kremlin-obelisk','sailors','trusov'])
  assert(!ids(1958).includes('burov')&&!ids(1958).includes('stalin')&&ids(1949).includes('stalin')&&ids(1958).includes('gorky')&&!ids(1975).includes('gorky')&&!ids(2007).includes('kremlin-obelisk'))
  assert(ids(1985).includes('tu124')&&!ids(2007).includes('tu124'))
  assert.deepEqual([1933,1934,1937,1950].map(y=>shipyard(y).length),[0,3,6,7])
  for(const y of [1958,2026])for(const m of shipyard(y)){const s=m.make();assert(s.p.length/9<(m.id==='office'?1650:1100)&&s.p.every(Number.isFinite),m.id)}
  assert(dates.every(y=>monumentsAt(y).length<8))
 }
 // The river station on the pier: timber, then a brick shell. Nothing else stands there.
 for(const [y,n] of [[1925,0],[1942,1],[1958,2],[1975,2],[1981,2],[1982,1],[1985,1],[2005,1],[2007,1],[2011,1],[2012,0]])assert.equal(stationsAt(y).length,n,'river station '+y)
 for(const y of dates)for(const l of stationLots(y)){
  const ring=pairs(l.a),wet=waterAt(y,D)
  assert(ring.every(([x,z])=>!wet(x,z)),'station in the river '+y)
  for(const b of buildingsAt(y,D))assert(b.kind==='lost'||!pairs(b.a).some(v=>inside(...v,ring))&&!ring.some(v=>inside(...v,pairs(b.a))),'house '+b.key+' in the station '+y)
  for(const [w,,a] of roadsAt(y,D))for(let i=2;i<a.length;i+=2)for(const [x,z] of ring)assert(lineDistance(x,z,[[a[i-2],a[i-1]],[a[i],a[i+1]]])>w/2,'road under the station '+y)
 }
 for(const b of stationsAt(1975).concat(stationsAt(1985))){const m=b.make();assert(m.p.length/9<2500&&m.p.length===m.c.length&&m.p.every(Number.isFinite),'station '+b.key)}
 // The summer cinema by the Bratsky garden and «Космос» after it, neither in a house nor on a street.
 for(const [y,n] of [[1942,0],[1958,1],[1975,1],[1985,1],[2007,0],[2026,0]])assert.equal(cinemasAt(y).length,n,'cinema '+y)
 for(const y of dates)for(const l of cinemaLots(y)){
  const ring=pairs(l.a),m=cinemasAt(y)[0].make(),n=m.p.length/9
  assert(n<2500&&m.p.length===m.c.length&&m.p.every(Number.isFinite),'cinema '+y+' '+n)
  for(const b of buildingsAt(y,D))if(b.key!==l.key)assert(!pairs(b.a).some(v=>inside(...v,ring))&&!ring.some(v=>inside(...v,pairs(b.a))),'house '+b.key+' in the cinema '+y)
  for(const [w,,a] of roadsAt(y,D))for(let i=2;i<a.length;i+=2)for(const [x,z] of ring)assert(lineDistance(x,z,[[a[i-2],a[i-1]],[a[i],a[i+1]]])>w/2,'road under the cinema '+y)
 }
 // Places of childhood: the park gate, «Луч», «Лотос», and what stands without a contour.
 for(const [y,names] of [[1936,''],[1937,'school11'],[1942,'school46 school11'],[1953,'school46 school11'],[1954,'gate school46 school11'],[1958,'gate school46 school11 school59'],[1962,'gate luch school46 school11 school59'],[1970,'gate luch prizyv school46 school11 school59 school10'],[1975,'gate luch lotos prizyv nature school46 school11 school59 school10'],[1977,'luch lotos prizyv nature school46 school11 school59 school10'],[1985,'luch lotos prizyv nature school46 school11 school59 school10'],[2003,'lotos nature school46 school11 school59 school10'],[2007,'lotos nature school46 school11 school59 school10'],[2011,'school46 school11 school59 school10'],[2026,'school46 school11 school59 school10']])assert.equal(childhoodAt(y).map(b=>b.name).join(' '),names,'childhood '+y)
 for(const b of new Set([...childhoodAt(1960),...childhoodAt(1975)])){const m=b.make(),n=m.p.length/9;assert(n>500&&n<2500&&m.p.length===m.c.length&&m.p.every(Number.isFinite)&&/^https:/.test(b.source)&&b.guess,b.name+' '+n)}
 for(const y of dates)for(const l of childhoodLots(y)){
  const ring=pairs(l.a)
  assert(ring.every(([x,z])=>!waterAt(y,D)(x,z)),l.key+' in the water '+y)
  for(const b of buildingsAt(y,D))if(b.key!==l.key)assert(!pairs(b.a).some(v=>inside(...v,ring))&&!ring.some(v=>inside(...v,pairs(b.a))),'house '+b.key+' in '+l.key+' '+y)
  for(const [w,,a] of roadsAt(y,D))for(let i=2;i<a.length;i+=2)for(const [x,z] of ring)assert(lineDistance(x,z,[[a[i-2],a[i-1]],[a[i],a[i+1]]])>w/2,'road under '+l.key+' '+y)
 }
 // The schools stand to this day; the slope and the garden before № 46 are empty from 1950.
 for(const y of [1942,1958,1975,1985,2007,2026]){
  const near=buildingsAt(y,D).filter(b=>[2532,376,925,1474,1471].includes(b.key)&&childhoodAt(y).some(c=>c.later?.includes(b.key)));assert(!near.length,'a school twice '+y)
  if(y>=1950)assert(!buildingsAt(y,D).some(b=>b.key<=-596&&b.key>=-606),'houses under the kremlin wall '+y)
 }
 // The stopped trams of 1970-1975 at Barbyusa: five cars nose to tail on their own rails,
 // the moving line ends well before them, the house of the photographer is there.
 {
  const {network}=load('railway'),{standing,crowdAt,turnAt}=load('turn')
  for(const y of [1970,1975]){
   const lines=network(y),bend=lines.filter(l=>l.row.turn),cars=standing.map(c=>bend[0].pose(c.at).motor)
   assert(bend.length===1&&bend[0].row.staticOnly);for(let i=1;i<cars.length;i++)assert(Math.hypot(cars[i].x-cars[i-1].x,cars[i].z-cars[i-1].z)>9.8,'trams in each other '+y)
   for(const l of lines)if(!l.row.staticOnly)for(const p of l.parts)for(const c of cars)assert(Math.hypot(p.X-c.x,p.Z-c.z)>25,'a moving tram meets the stopped ones '+y)
   assert(buildingsAt(y,D).some(b=>b.key===271));for(const p of crowdAt(bend[0].along))for(const c of cars){const u=(p.x-c.x)*Math.cos(c.a)-(p.z-c.z)*Math.sin(c.a),v=(p.x-c.x)*Math.sin(c.a)+(p.z-c.z)*Math.cos(c.a);assert(Math.abs(u)>4.95||Math.abs(v)>1.4,'a passenger inside a tram')}
  }
  assert(!turnAt(1969)&&!turnAt(1976)&&!network(1985).some(l=>l.row.turn))
 }
 // A model stands in for the house of the map, never next to it.
 for(const y of [1975,1977,1985])assert(!buildingsAt(y,D).some(b=>b.key===2135||b.key===2919),'Savushkina '+y)
 assert(buildingsAt(2003,D).some(b=>b.key===2135)&&buildingsAt(2011,D).some(b=>b.key===2919))
 // The later house on the ground of «Луч» waits until the cinema is gone.
 assert(!buildingsAt(1985,D).some(b=>b.key===3154)&&buildingsAt(2007,D).some(b=>b.key===3154))
 assert(childhoodGrounds.every(g=>!g.to||g.from<g.to)&&[rybak,stadion].every(p=>waterAt(1977,D)(p.x,p.z)))
 for(const [p,y] of [[yard,1962],[soda,1958],[boulevard,1975],[town,1983],[town,2026]])assert(!waterAt(y,D)(p.x,p.z)&&!buildingsAt(y,D).some(b=>inside(p.x,p.z,pairs(b.a))),'ground '+y)
 // The summer cinema «Волга», 1955-1959: wall and yard on dry land, clear of houses and roads.
 {const {volga,volgaTrees,volgaAt,audience}=load('childhood'),at=(u,v)=>[volga.x+u*Math.cos(volga.a)-v*Math.sin(volga.a),volga.z+u*Math.sin(volga.a)+v*Math.cos(volga.a)],yard=[[-18,-2],[18,-2],[18,36],[-18,36]].map(p=>at(...p))
  assert(volgaAt(1955)&&volgaAt(1958)&&!volgaAt(1954)&&!volgaAt(1960)&&audience.length>10)
  for(const y of [1955,1958]){
   assert([...yard,...volgaTrees].every(([x,z])=>!waterAt(y,D)(x,z)),'Волга in the water '+y)
   for(const b of buildingsAt(y,D))assert(!pairs(b.a).some(v=>inside(...v,yard))&&!volgaTrees.some(([x,z])=>inside(x,z,pairs(b.a))),'house '+b.key+' in «Волга» '+y)
   for(const [w,,a] of roadsAt(y,D))for(let i=2;i<a.length;i+=2)for(const [x,z] of [...yard,...volgaTrees])assert(lineDistance(x,z,[[a[i-2],a[i-1]],[a[i],a[i+1]]])>w/2,'road in «Волга» '+y)
  }
 }
 // The cafe over Swan lake, 1960-1966: its back on the bank, the bow of the terrace over the water.
 {const {cafe,cafeAt,guests}=load('childhood'),{lakeShore}=load('grounds'),at=(u,v)=>[cafe.x+u*Math.cos(cafe.a)-v*Math.sin(cafe.a),cafe.z+u*Math.sin(cafe.a)+v*Math.cos(cafe.a)],lake=p=>inside(...p,lakeShore)
  assert(cafeAt(1963)&&!cafeAt(1959)&&!cafeAt(1967)&&guests.length>20&&guests.length<50)
  assert([[-7,-9],[0,-9],[7,-9]].every(p=>lake(at(...p)))&&[[-13,6.5],[0,8],[13,6.5]].every(p=>!lake(at(...p))),'the cafe is off the shore')
  const ring=[[-13,0],[13,0],[13,6.5],[-13,6.5]].map(p=>at(...p))
  for(const b of buildingsAt(1963,D))assert(!pairs(b.a).some(v=>inside(...v,ring))&&!ring.some(v=>inside(...v,pairs(b.a))),'house '+b.key+' in the cafe')
  for(const [w,,a] of roadsAt(1963,D))for(let i=2;i<a.length;i+=2)for(const [x,z] of ring)assert(lineDistance(x,z,[[a[i-2],a[i-1]],[a[i],a[i+1]]])>w/2,'road in the cafe')
 }
 // The concrete slope follows the water's edge, its foot is in the river; the stand is by
 // the road, the boats lie where the restaurant and then the anchors came.
 {const {bankLine,berth,post}=load('childhood'),wet=waterAt(1985,D);assert(bankLine.every(([x,z])=>wet(x-12,z)&&!wet(x+12,z))&&!wet(post.x,post.z)&&berth.to===rybak.from&&Math.hypot(berth.x-847.1,berth.z+2288.1)<10)
  assert(!buildingsAt(1985,D).some(b=>[...bankLine,[post.x,post.z]].some(p=>inside(...p,pairs(b.a)))))}
 assert(treesAt(1975).length>20&&!treesAt(1962).length&&treesAt(1975).every(([x,z])=>!buildingsAt(1975,D).some(b=>inside(x,z,pairs(b.a)))))
 // The wooden theatre of the Arkadia garden: 1899 to the fire of 13 November 1976.
 for(const [y,n] of [[1896,0],[1898,0],[1899,1],[1942,1],[1975,1],[1976,0],[1985,0]])assert.equal(lostAt(y).length,n,'arkadia '+y)
 const terem=summerTheatre(),[plot]=lostLots(1900),ring42=pairs(plot.a)
 assert(terem.p.length/9<7500&&terem.p.length===terem.c.length&&terem.p.every(Number.isFinite)&&Math.abs(top(terem)-arkadia.height)<.02)
 for(let i=0;i<terem.p.length;i+=3){
  const [x,,z]=terem.p.slice(i,i+3)
  assert(inside(x,z,ring42)||ring42.some(([a,b],j)=>{const [c,d]=ring42[(j+1)%ring42.length],t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/((c-a)**2+(d-b)**2)));return Math.hypot(a+(c-a)*t-x,b+(d-b)*t-z)<1.7}),'arkadia '+x+' '+z)
 }
 assert(parkTrees.length>100&&parkTrees.every(([x,z,h])=>!inside(x,z,ring42)&&h>5)&&!parkOpen(1880)&&parkOpen(1896)&&!parkOpen(1985))
 for(const y of dates)assert(!buildingsAt(y,D).some(b=>b.kind!=='lost'&&lostLots(y).some(l=>pairs(b.a).some(v=>inside(...v,pairs(l.a))))),'house in the theatre '+y)
 for(const [y,n] of [[1810,0],[1816,0],[1817,6],[1895,6],[1896,9],[1925,9],[1926,7],[1942,7],[1957,7],[1960,7],[1961,0],[1975,0]])assert.equal(crossingsAt(y).length,n,'crossings '+y)
 for(const y of [1817,1858,1871,1896,1912,1925,1942]){
  const wet=waterAt(y,D),roads=roadsAt(y,D)
  for(const c of crossingsAt(y)){
   const [name,x,z,dx,dz,a,b]=c,l=Math.hypot(dx,dz),m=crossing(c,roads),on=t=>wet(x+dx*t/l,z+dz*t/l)
   // Both ends rest on land, the span covers the water.
   assert(on((a+b)/2)&&!on(a-2)&&!on(b+2),name+' '+y)
   const drawn=roads.some(([,bridge,p])=>bridge&&pairs(p).some(([X,Z],i,q)=>i&&Math.hypot((X+q[i-1][0])/2-x,(Z+q[i-1][1])/2-z)<8))
   assert.equal(m.over==='rail',drawn,name+' '+y)
   assert(m.p.length/9<1000&&m.p.every(Number.isFinite))
  }
 }
 assert(crossings.every(([,x,z],i)=>crossings.every(([,X,Z],j)=>i===j||Math.hypot(x-X,z-Z)>100)))
 console.log({templeForms:Object.keys(model).length,triangles:Math.max(...Object.values(triangles)),crossings:crossings.length})
}

// The walk uses shared years, stable lots, non-degenerate framing and real archive keys.
if(part(4)){
 const {trail,years,angles,nikRoute}=load('volgaWalk')
 const {nikSites}=load('nikolskayaLots')
 const {landmark}=load('model')
 const builders=['parade','nikolskaya','kosa'].map(k=>load(k)[k])
 assert.deepEqual(years,[1670,1793,1858,1896,1912,1925,1975,1985,2026])
 assert.equal(new Set(trail.map(t=>t.id)).size,7)
 const vis=new Set(),words=new Set()
 for(const step of trail){
  assert.deepEqual(step.scenes.map(s=>s.year),years)
  for(const s of step.scenes){
   assert(s.title&&s.text.length>60&&!words.has(s.text));words.add(s.text)
   const links=[s.pic,...s.refs]
   assert.equal(new Set(links).size,links.length)
   for(const key of links){assert(ids.has(key),key);vis.add(key)}
   const views=angles(step,s)
   assert.notDeepEqual(views[0],views[1])
   for(const v of views)assert(v.length===6&&v.every(Number.isFinite)&&v[5]>0)
  }
 }
 assert.equal(nikRoute.length,11)
 assert.equal(new Set(nikRoute.map(t=>t.id)).size,11)
 for(const site of nikRoute){
  assert(site.parent>=3&&site.parent<=6&&/^[a-z]+$/.test(site.id))
  const [first,second]=site.scenes
  assert.deepEqual(site.scenes.map(s=>s.year),[1896,1912])
  assert.deepEqual(first.focus,second.focus)
  assert.deepEqual(first.other,second.other)
  for(const entry of site.scenes){
   assert(entry.title&&entry.text.length>=60&&!words.has(entry.text))
   words.add(entry.text)
   const refs=[entry.pic,...entry.refs]
   assert.equal(new Set(refs).size,refs.length)
   for(const id of refs){assert(ids.has(id),site.id+' '+id);vis.add(id)}
   assert(fs.existsSync('docs/img/'+entry.pic+'.webp'))
   for(const pose of [entry.focus,entry.other])assert(pose.length===6&&pose.every(Number.isFinite)&&pose[5]>0)
   assert.notDeepEqual(entry.focus,entry.other)
  }
 }
 const lotsFor=y=>new Map(buildingsAt(y,D).map(b=>[b.key,b]))
 const before=lotsFor(1896),after=lotsFor(1912),now=lotsFor(2026)
 for(const key of [29685,3151,3153,15265,29687,29688,29689,29690]){
  assert.deepEqual(before.get(key).a,after.get(key).a)
  assert.deepEqual(after.get(key).a,now.get(key).a)
 }
 for(const key of [-600001,-600008,-600009]){
  assert.deepEqual(before.get(key).a,after.get(key).a)
  assert(!now.has(key))
 }
 assert(before.get(29685).h>before.get(-600009).h)
 assert(before.get(29685).h===after.get(29685).h)
 assert(!before.has(3161)&&!after.has(3161))
 assert(after.get(3247).h>8.5)
 assert(after.get(15284).h>8.5)
 const interval=lot=>lot.a.filter((_,i)=>!(i%2)).map((x,i)=>(x+3)*Math.cos(.631)+(lot.a[2*i+1]+324)*Math.sin(.631))
 assert(Math.max(...interval(after.get(29685)))<Math.min(...interval(after.get(-600009))))
 console.log({nikolskaya:nikRoute.length,years:2,views:4*nikRoute.length})
 const {Kit}=load('figures'),T=require('three')
 for(const year of years){
  const lots=buildingsAt(year,D),all=new Map(lots.map(b=>[b.key,b]))
  assert.equal(lots.length,all.size)
  const sites=nikSites(year,D)
  if(year<1800)assert(!sites.length)
  for(const b of sites)if(b.key>0){
   assert.deepEqual(all.get(b.key)?.a,footprint(D,b.key),year+' site '+b.key)
  }
  for(const [key,from] of [[3890,1900],[3891,1909],[3248,1903],[1848,1910]]){
   assert.equal(all.has(key),year>=from,year+' site '+key)
   if(all.has(key))assert.deepEqual(all.get(key).a,footprint(D,key))
  }
  for(const build of builders){
   const kit=new Kit(new T.Group(),true);build(kit,year,D);kit.end()
   assert.equal(kit.depth,0)
   for(const obj of Object.values(kit.parts)){
    obj.computeBoundingSphere()
    assert(Number.isFinite(obj.boundingSphere.radius))
    assert(obj.instanceMatrix.array.subarray(0,obj.count*16).every(Number.isFinite))
   }
   kit.dispose()
  }
  const b=landmark('tower',year)
  if(year===1793){assert.equal(b,null);continue}
  b.geometry.computeBoundingBox()
  const top=b.geometry.boundingBox.max.y
  if(year>=1910)assert(Math.abs(top-(year>=1930&&year<1990?73:80))<.1)
  if(year===1858||year===1896)assert(Math.abs(top-53)<.1)
  // Trace each actual entrance across the masonry at pedestrian height.
  const ray=new T.Raycaster()
  for(const z of year>=1910?[-13,0,13]:[0]){
   ray.set(new T.Vector3(40,1.7,z),new T.Vector3(-1,0,0))
   assert.equal(ray.intersectObject(b).length,0,year+' gate '+z)
  }
  b.geometry.dispose()
 }
 assert.equal(roadsAt(1858,D).find(r=>r[4]==='Никольская')[3],'earth')
 assert.equal(roadsAt(1912,D).find(r=>r[4]==='Никольская')[3],'stone')
 console.log({walk:words.size,views:2*words.size,references:vis.size})
}

// Both renderers must follow the same dated openings, including the missing
// bell tower and the interruption of the southern wall before the 1840s.
if(part(4)){
 const {kremlin,waterTower}=load('model'),F=load('fortifications'),T=require('three')
 // The water tower stands inside the wall in the years of its photographs, 1926-1962.
 assert(F.inside(waterTower.x,waterTower.z,F.core)&&F.lineDistance(waterTower.x,waterTower.z,F.core)>6)
 assert.deepEqual([waterTower.from,waterTower.to],[1926,1962])
 // The order for the stone town is of February 1588, the work of 1589/90, see FORTIFICATIONS.md.
 assert(F.defensesAt(1588).wood&&!F.defensesAt(1589).wood)
 const years=[1558,1588,1589,1636,1670,1710,1722,1744,1793,1810,1817,1825,1826,1838,1896,1912,1925,1958,1965,1975,2026]
 const {wallHistory}=load('wallHistory')
 const expected=new Map([[1744,[16,0,0]],[1793,[0,12,4]],[1810,[0,8,0]],[1817,[0,2,0]],[1825,[0,1,0]],[1826,[0,0,0]]])
 const mini=json('src/small.json')
 assert.deepEqual(wallHistory.map(row=>row[0]),[...expected.keys()])
 for(const [year,title,text,refs,event] of wallHistory){
  assert(title&&text&&refs.length>1)
  for(const id of refs)assert(ids.has(id)&&mini[id]?.[5],id)
  if(event)assert(events.some(e=>e.id===event&&e.year===year))
  const {enclosure}=F.defensesAt(year),town=enclosure.filter(e=>e.work==='town')
  assert.deepEqual(['white','ruin','pale'].map(type=>town.filter(e=>e.type===type).length),expected.get(year))
  assert.equal(enclosure.filter(e=>e.work==='yard').length,year<1825?5:0)
  assert.equal(town.some(e=>e.b===F.core[5]),year<1825)
  assert.equal(town.some(e=>e.a===F.core[3]),year<1826)
  for(const {a,b,from,to,start,end} of enclosure){
   const distance=(v,w)=>Math.hypot(v[0]-w[0],v[1]-w[1])
   assert(end>start&&Math.abs(distance(from,to)-(end-start))<1e-8)
   assert(Math.abs(distance(from,a)-(a[2]===1?4:0))<1e-8)
   assert(Math.abs(distance(to,b)-(b[2]===1?4:0))<1e-8)
  }
 }
 const gates=F.belt.filter(p=>p[2]===1)
 assert.equal(gates.length,7)
 for(const y of years){
  const m=kremlin(y),d=F.defensesAt(y)
  assert(m.every(part=>part.geometry.attributes.position.array.every(Number.isFinite)))
  for(const t of d.towers)assert.deepEqual(t.p,F.core[t.i])
  assert.equal(d.outer.length,[1722,1744].includes(y)?2:0)
  assert.equal(d.yardHere,y>=1631&&y<1825)
  assert.equal(d.towers.some(t=>t.type==='watch'),[1896,1912,1925].includes(y))
  assert.equal(d.enclosure.some(p=>p.type==='white'),y>=1631&&y<1760)
  if(y===1793){
   assert(!d.towers.some(t=>t.type==='bell'))
   assert(d.enclosure.some(p=>p.type==='pale')&&d.enclosure.some(p=>p.type==='ruin'))
   assert.equal(d.artTeeth,0)
  }
  if(y===1838)assert(!d.towers.some(t=>t.type==='bishop'))
  if(y>=1826||y<1631)assert.equal(d.enclosure.length,0)
  const ray=new T.Raycaster()
  function passage(x,z,a,t=0,h=1.7){
   ray.set(new T.Vector3(x-Math.sin(a)*16+Math.cos(a)*t,h,z+Math.cos(a)*16+Math.sin(a)*t),new T.Vector3(Math.sin(a),0,-Math.cos(a)))
   ray.far=32
   assert.equal(ray.intersectObjects(m).length,0,[y,x,z,t].join('/'))
  }
  if(!d.wood)passage(4,-63,F.nikAngle)
  passage(200,36,Math.PI/2)
  if(y===1722)for(const [i,[x,z,gate]] of F.belt.entries()){
   if(gate!==1)continue
   const [u,v]=F.belt[i-1]
   passage(x,z,Math.atan2(z-v,x-u))
  }
  if(y>=1738&&y<1800)for(const t of [-7.1,7.1])passage(4,-63,F.nikAngle,t)
  for(const part of m)part.geometry.dispose()
 }
 console.log({fortDates:years.length,gates:gates.length})
}
// Kremlin yards before 1800 and suburbs before 1925: sourced, dated, on dry land and clear of the walls.
if(part(4)){
 const {oldPlan,districtsAt,namedAt,oldTownLots}=load('oldTown'),F=load('fortifications')
 for(const d of [...oldPlan.districts,...oldPlan.buildings])assert(d.from<d.to&&d.to<=1925&&/^https?:/.test(d.source)&&d.guess&&d.name,d.id)
 const count={}
 for(const y of [1558,1636,1670,1710,1722,1744,1793,1810,1817,1840,1858,1880,1912,1925]){
  const lots=oldTownLots(y,D,roadsAt(y,D)),wet=F.waterAt(y,D),yards=lots.filter(b=>b.key<=-1000000)
  count[y]=yards.length
  assert.equal(new Set(lots.map(b=>b.key)).size,lots.length)
  for(const {a,key} of yards)for(let i=0;i<a.length;i+=2){
   assert(!wet(a[i],a[i+1]),y+' in water '+key)
   assert(!F.fortified(y)&&y<1817||!F.inside(a[i],a[i+1],F.belt),y+' inside the White Town '+key)
   for(const e of F.defensesAt(y).enclosure)assert(F.lineDistance(a[i],a[i+1],[e.a,e.b])>5,y+' wall '+key)
  }
 }
 // 155 yards in 1707, cleared in 1721.
 const inCore=y=>oldTownLots(y,D,roadsAt(y,D)).filter(b=>b.key<=-1000000&&F.inside(b.a[0],b.a[1],F.core)).length
 assert(Math.abs(inCore(1710)-155)<25);assert.equal(inCore(1722),0)
 assert(districtsAt(1636).some(d=>d.id==='tatar-town')&&!districtsAt(1670).some(d=>d.id==='tatar-town'))
 assert(namedAt(1670).some(b=>b.id==='raskat')&&!namedAt(1710).some(b=>b.id==='raskat'))
 assert.equal(count[1925],0)
 // The suburbs of the plans of 1820 and 1836 stand from 1817 on, about 3800 houses in all the town of 1790.
 const beyond=y=>oldTownLots(y,D,roadsAt(y,D)).filter(b=>b.a[0]>450&&b.a[0]<2100&&b.a[1]<-420).length
 for(const y of [1817,1840,1858])assert(count[y]>1500&&count[y]<2800&&beyond(y)>250,y+' suburbs '+count[y]+' '+beyond(y))
 console.log({oldTown:count})
}
// Neighbourhoods for culling: every instance once, in the order of drawing, inside its sphere.
if(part(4)){
 const T=require('three'),{settle}=load('tiles'),{Kit}=load('kit'),k=new Kit(new T.Group(),true),place=[]
 for(let i=0;i<4000;i++){
  const x=Math.sin(i*.7)*900,z=Math.cos(i*1.3)*700
  k.box(x,i,z,1+i%7,2,3,0xffffff,.3);place.push([x,i,z])
 }
 settle(k)
 const m=new T.Matrix4(),seen=[]
 assert(k.root.children.length>4)
 for(const part of k.root.children){
  assert(part.count*12<=9000&&part.frustumCulled&&part.castShadow)
  let last=-1
  for(let i=0;i<part.count;i++){
   part.getMatrixAt(i,m)
   const [x,y,z]=m.elements.slice(12),corner=new T.Vector3(.5,.5,-.5).applyMatrix4(m)
   assert(y>last&&part.boundingSphere.distanceToPoint(corner)<1e-3);last=y
   assert(Math.abs(place[y][0]-x)+Math.abs(place[y][2]-z)<1e-3);seen.push(y)
  }
 }
 assert.equal(new Set(seen).size,4000);assert.equal(seen.length,4000)
}
// Quarters by the old plans: the White Town, the suburbs south of the canal, lost churches.
if(part(2)){
 const {plan,suburbs,survey,states,planYear,covered,suburban,clash,churchesAt,footprints,fencesAt}=load('whitetown'),{defensesAt,lineDistance,inside,waterAt}=load('fortifications'),{town}=load('model')
 const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]])
 const smaller=(a,k=.9)=>{const p=pairs(a),x=p.reduce((s,v)=>s+v[0]/p.length,0),z=p.reduce((s,v)=>s+v[1]/p.length,0);return p.flatMap(v=>[x+(v[0]-x)*k,z+(v[1]-z)*k])}
 const along=(p,step=1.5)=>p.slice(1).flatMap((v,i)=>{const u=p[i],n=Math.ceil(Math.hypot(v[0]-u[0],v[1]-u[1])/step);return Array.from({length:n+1},(_,j)=>[u[0]+(v[0]-u[0])*j/n,u[1]+(v[1]-u[1])*j/n])})
 for(const [y,state] of [[1744,0],[1777,1777],[1792,1777],[1793,1798],[1800,1798],[1805,1810],[1810,1810],[1813,1810],[1817,1817],[1825,1817],[1826,1817],[1831,1817],[1837,1817],[1838,1844],[1858,1844],[1870,1844],[1871,1884],[1880,1884],[1896,1884],[1899,1884],[1900,1901],[1912,1901],[1913,1901],[1914,1925],[1925,1925],[1926,1942],[1942,1942],[1960,1942],[1961,1975],[1984,1975],[1985,0],[2026,0]])assert.equal(planYear(y),state)
 for(const table of Object.values(states))assert(table.every(([from,before],i)=>from<before&&(!i||table[i-1][1]===from)))
 for(const [y,state] of [[1744,0],[1777,1793],[1793,1793],[1810,1810],[1817,1817],[1837,1817],[1838,1844],[1870,1844],[1871,0]])assert.equal(planYear(y,'suburbs'),state)
 assert(plan.source.startsWith('https://')&&plan.early_source.startsWith('https://')&&plan.churches.every(c=>c.source.startsWith('https://')))
 for(const rows of [suburbs.blocks,suburbs.streets])for(const b of rows)assert(b.years.every(y=>suburbs.years[y]),b.id)
 const whiteTown=covered,count={},south={}
 for(const [covered,total] of [[whiteTown,count],[suburban,south]])for(const y of [1780,1793,1805,1810,1813,1817,1825,1826,1831,1838,1844,1852,1858,1864,1866,1870]){
  const roads=roadsAt(y,D),all=buildingsAt(y,D,roads),lots=all.filter(b=>b.kind==='plan'&&pairs(b.a).some(v=>covered(...v))),streets=roads.filter(([,,p])=>pairs(p).some(v=>covered(...v)))
  total[y]=lots.length
  assert.equal(new Set(all.map(b=>b.key)).size,all.length)
  const wet=waterAt(y,D)
  for(const b of lots)for(const v of along([...pairs(b.a),pairs(b.a)[0]],3))assert(!wet(...v),[y,b.key,'in water',v.map(Math.round)].join('/'))
  // Only the traced plan, dated contours and churches stand in the traced area.
  for(const b of all)if(pairs(b.a).some(v=>covered(...v)))assert(['plan','church','heritage','building','temple','home',...covered===suburban?['old']:[]].includes(b.kind),b.key+' '+b.kind)
  // Party walls are shared, floor area is not.
  const here=all.filter(b=>covered(b.a[0],b.a[1])).map(b=>({...b,small:smaller(b.a)}))
  here.forEach((b,i)=>{for(const c of here.slice(i+1))if(!(b.kind==='church'&&c.kind==='church'))assert(!clash(b.small,c.small),[y,b.key,c.key,b.a.map(Math.round)].join('/'))})
  // Neither a carriageway with its pavements nor a wall ruin crosses a house or a fence.
  const fences=fencesAt(y,all),near=([x,z],[l,t,r,b])=>x>l&&x<r&&z>t&&z<b
  for(const [w,,p,,name] of streets){
   const half=w*(y<1817?.31:.5),line=pairs(p),xs=line.map(v=>v[0]),zs=line.map(v=>v[1]),reach=[Math.min(...xs)-90,Math.min(...zs)-90,Math.max(...xs)+90,Math.max(...zs)+90]
   for(const b of all)if((b.kind==='plan'||b.kind==='church')&&near(b.a,reach))for(const v of along([...pairs(b.a),pairs(b.a)[0]]))if(covered(...v))assert(lineDistance(...v,line)>half,[y,name,b.key,v.map(Math.round),lineDistance(...v,line).toFixed(1),half].join('/'))
   for(const f of fences)if(near(f.a,reach)||near(f.b,reach))for(const v of along([f.a,f.b]))assert(lineDistance(...v,line)>half,[y,name,'fence',v.map(Math.round)].join('/'))
  }
  for(const {from,to,type} of defensesAt(y).enclosure)for(const b of lots)for(const v of pairs(b.a))assert(lineDistance(...v,[from,to])>(type==='pale'?.5:2.2),[y,type,b.key,v.map(Math.round)].join('/'))
 }
 assert(count[1780]<200&&count[1793]>300&&count[1793]<380&&count[1810]>450&&count[1817]>400&&count[1805]>=count[1810]&&count[1805]-count[1810]<9)
 // In 1805 the old plan still fills the place of the Indian court, finished in 1806.
 for(const y of [1838,1844,1852,1858,1864,1866,1870])assert(count[y]>430&&count[y]<560,y+' '+count[y])
 // The lots of oldTown.js come first: ours never stand on them, whatever it grows to.
 for(const y of [1793,1810,1817,1858,1870]){
  const all=buildingsAt(y,D),old=all.filter(b=>b.kind==='old').map(b=>smaller(b.a))
  for(const b of all)if(b.kind==='plan')assert(!old.some(a=>clash(a,b.a)),[y,b.key,'on a lot of oldTown'].join('/'))
 }
 // South of the canal: at most about 350 houses in each quarter, see README.md.
 const quarter=(y,[l,t,r,b])=>buildingsAt(y,D).filter(({kind,a:[x,z]})=>kind==='plan'&&x>l&&x<r&&z>t&&z<b).length
 for(const [y,mahalla,kriusha] of [[1793,265,140],[1810,300,300],[1817,295,290],[1838,300,275],[1858,300,275],[1870,300,275]])for(const [n,want,box] of [['Mahalla',mahalla,[-470,480,860,1200]],['Kriusha',kriusha,[860,480,1700,1500]]]){
  const got=quarter(y,box)
  assert(got>want*.88&&got<want*1.12&&got<=350,[n,y,got].join('/'))
 }
 // Before 1793 the engraving of about 1770 rules, 1793 is the survey of May 1798.
 assert.equal(createHash('sha1').update(JSON.stringify(buildingsAt(1780,D).filter(b=>b.kind==='plan'&&b.key>-810000).map(b=>b.a.map(v=>Math.round(v*10))))).digest('hex').slice(0,12),'faa2c0bb12d9')
 assert(survey.source.startsWith('https://')&&[...survey.blocks,...survey.streets].every(b=>b.years.join()==='1798')&&survey.blocks.every(b=>b.seen))
 // What it shows in masonry stands on the outline: three courts, the half-round square, Bolshaya.
 for(const [x,z,what] of [[255,-20,'Russian court'],[505,-121,'north court'],[640,-100,'Indian and Armenian court'],[676,40,'Persian court'],[480,-20,'half-round square'],[540,88,'Bolshaya'],[760,107,'Bolshaya, east'],[400,-26,'scales']]){
  const at=y=>buildingsAt(y,D).some(b=>b.kind==='plan'&&inside(x,z,pairs(b.a)))
  assert(at(1793),what)
 }
 // The yards of the courts and the square itself are open.
 for(const [x,z] of [[290,-20],[515,-140],[710,45],[430,-90],[430,20]])assert(!buildingsAt(1793,D).some(b=>inside(x,z,pairs(b.a))),x+' '+z)
 // The rows, the library and the governor's house of parade.js have no contours of their own.
 const wing=(x,z,turn,w,d)=>[[-w/2,0],[w/2,0],[w/2,-d],[-w/2,-d]].flatMap(([u,v])=>[x+u*Math.cos(turn)+v*Math.sin(turn),z-u*Math.sin(turn)+v*Math.cos(turn)])
 const drawn=[wing(335,-18,Math.PI/2,55.25,12),wing(453.7,26,-Math.PI/2-.103,57.9,10),wing(292,18,0,61.03,9.62),wing(256,-37,-Math.PI/2-.117,82.57,9.62),wing(295,-83,Math.PI,46.67,9.62)]
 for(const y of [1838,1858,1864,1870])for(const b of buildingsAt(y,D))if(b.kind==='plan')for(const a of drawn)assert(!clash(b.a,smaller(a,.98)),[y,b.key,'on a drawn building',b.a.map(Math.round)].join('/'))
 // The town neither empties nor doubles between neighbouring years of the plans.
 const houses=y=>buildingsAt(y,D).filter(b=>covered(b.a[0],b.a[1])).length,run=[1810,1817,1838,1858,1870,1871,1880,1896,1900,1909,1912,1925].map(houses)
 run.forEach((n,i)=>assert(!i||n>run[i-1]*(i<4?.6:.85)&&n<run[i-1]*(i<4?1.7:1.15),'White Town '+run))
 const across=y=>buildingsAt(y,D).filter(b=>suburban(b.a[0],b.a[1])).length,row=[1810,1817,1838,1858,1870,1871,1880].map(across)
 row.forEach((n,i)=>assert(!i||n>row[i-1]*.6&&n<row[i-1]*1.7,'Suburbs '+row))
 const hit=(y,x,z)=>buildingsAt(y,D).some(b=>inside(x,z,pairs(b.a)))
 // North-east range of the Russian court is on the plan of 1810 alone, the arc house not yet in 1777.
 for(const [y,range,arc,north] of [[1780,false,false,true],[1793,false,false,true],[1810,true,true,true],[1817,false,true,true]]){assert.equal(hit(y,370,-84),range);assert.equal(hit(y,499,-13),arc);assert.equal(hit(y,310,-82),north)}
 // On the engraving the grid is a project, in 1793 the streets are those of the survey.
 assert(!roadsAt(1780,D).some(([,,p])=>pairs(p).some(v=>covered(...v))))
 for(const s of ['Екатерининская','Ахматовская','Почтовая','Знаменская','Индийская'])assert(roadsAt(1793,D).some(r=>r[4]===s),s+' 1793')
 for(const [y,n] of [[1810,19],[1817,18],[1858,18]]){const names=roadsAt(y,D).map(r=>r[4]);assert.equal(plan.streets.filter(s=>s.years.includes(planYear(y))).length,n);for(const s of ['Ахматовская','Спасская','Почтовая','Знаменская','Смоленская'])assert(names.includes(s),s+' '+y)}
 assert(read('src/model.js').includes('year>=1710&&year<1777'))
 const stand={nativity:[1722,1932],exaltation:[1734,1930],smolenskaya:[1737,1930],entry:[1703,1928],gate:[1756,1930],belfry:[1907,1930],nikola:[1721,1972],annunciation:[1699,1930],theologian:[1865,1929],ascension:[1897,1930],peterpaul:[1814,1935],baptist:[1697,1930],warrior:[1697,1930]}
 for(const [id,[from,to]] of Object.entries(stand))for(const [y,here] of [[from-1,false],[from,true],[1925,true],[to-1,true],[to,false],[1975,false],[2026,false]]){
  if(y>=from&&y<to!==here)continue
  assert.equal(churchesAt(y).some(c=>c.id===id),here,id+' '+y)
  assert.equal(buildingsAt(y,D).some(b=>b.kind==='church'&&b.style===id),here,id+' '+y)
 }
 for(const y of [1703,1722,1744,1757,1793,1810,1817,1831,1838,1858,1880,1896,1900,1909,1912,1918,1925,1927,1929,1931,1942,1958]){
  const all=buildingsAt(y,D),roads=roadsAt(y,D)
  for(const c of churchesAt(y))for(const a of footprints(c,y)){
   for(const b of all)if(b.kind!=='church')assert(!clash(a,b.a),[y,c.id,b.key,b.kind].join('/'))
   for(const [w,,p] of roads)assert(pairs(a).every(v=>lineDistance(...v,pairs(p))>w*(y<1817?.31:.5)),[y,c.id,'road'].join('/'))
   for(const p of tracksAt(y))assert(pairs(a).every(v=>lineDistance(...v,pairs(p))>4),y+' '+c.id+' track')
  }
 }
 // The last of them outlived the war: before the belfry, before the aisles, and after.
 {
  const c=churchesAt(1942).find(c=>c.id==='nikola'),parts=y=>footprints(c,y).length
  assert(c&&churchesAt(1975).every(c=>c.id!=='nikola'))
  assert.deepEqual([1863,1864,1874,1875,1942].map(parts),[3,4,4,5,5])
  for(const y of [1722,1810,1942])assert(hit(y,336,-114.7),'nikola '+y)
 }
 // One church at a time: size of the mesh and the height given in the table.
 const triangles={}
 for(const y of [1858,1925])for(const c of churchesAt(y)){
  let tri=0,top=0
  const flat=footprints(c,y).map(a=>smaller(a,1.35)).map(pairs),m=town(y,[]).flatMap(part=>[...part.geometry.toNonIndexed().attributes.position.array])
  for(let i=0;i<m.length;i+=9)if(flat.some(a=>inside(m[i],m[i+2],a))){tri++;for(const j of [1,4,7])top=Math.max(top,m[i+j])}
  assert(tri>200&&tri<=(c.id==='armenian'?3700:3000),c.id+' '+tri)
  const h=c.id==='entry'?Math.max(c.height,22.4):c.before&&y<c.before[0]?c.before[1]:c.height
  assert(Math.abs(top-h)<.25,c.id+' '+top)
  triangles[c.id]=tri
 }
 assert.deepEqual(town(2013,[]),[])
 console.log({whiteTown:count,suburbs:south,continuity:{whiteTown:run,suburbs:row},churchTriangles:triangles})
}
// The White Town of 1871-1960: gaps of the block sides filled by the sheets of 1884, 1901, 1925, 1942.
if(part(2)){
 const {plan,planYear,clash,filler,churchesAt,footprints,misplaced42}=load('whitetown'),{lineDistance,inside,waterAt}=load('fortifications'),{groundOf}=load('monuments20'),{late,blocks}=plan
 const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]]),state=(b,y)=>({...b,...b['in'+planYear(y)]}),rows=(list,y)=>list.filter(b=>b.years.includes(planYear(y))).map(b=>state(b,y))
 const along=(p,step=1.5)=>p.slice(1).flatMap((v,i)=>{const u=p[i],n=Math.ceil(Math.hypot(v[0]-u[0],v[1]-u[1])/step);return Array.from({length:n+1},(_,j)=>[u[0]+(v[0]-u[0])*j/n,u[1]+(v[1]-u[1])*j/n])})
 const cross=(a,b,c,d)=>{const s=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return s(a,b,c)*s(a,b,d)<0&&s(c,d,a)*s(c,d,b)<0}
 for(const b of [...late.blocks,...late.open]){
  assert(b.seen&&b.years.every(y=>late.sources[y]),b.id)
  // Clockwise as seen on the plan, or the houses would stand in the street.
  if(b.front)assert(pairs(b.a).reduce((s,v,i,p)=>{const w=p[(i+1)%p.length];return s+v[0]*w[1]-w[0]*v[1]},0)>0,b.id)
 }
 // Metres of the closed block sides with a house behind them, each year on its own sheet.
 const built=(y,all,sheet=y,seen=()=>{})=>{
  const list=y<1871?blocks.filter(b=>b.kind!=='monastery'&&b.kind!=='convent'):late.blocks,out=[0,0]
  for(const b of rows(list,sheet)){
   const p=pairs(b.a),turn=Math.sign(p.reduce((s,v,i)=>{const w=p[(i+1)%p.length];return s+v[0]*w[1]-w[0]*v[1]},0)),near=all.map(h=>h.a).filter(a=>Math.abs(a[0]-p[0][0])<300&&Math.abs(a[1]-p[0][1])<300).map(pairs)
   for(const i of b.front||[]){
    const u=p[i],v=p[(i+1)%p.length],L=Math.hypot(v[0]-u[0],v[1]-u[1]),d=[(v[0]-u[0])/L,(v[1]-u[1])/L],m=[-d[1]*turn,d[0]*turn]
    for(let t=.5;t<L;t++){
     const o=[u[0]+d[0]*t,u[1]+d[1]*t],A=[o[0]-m[0]*8,o[1]-m[1]*8],B=[o[0]+m[0]*12,o[1]+m[1]*12]
     const hit=near.some(q=>q.some((e,j)=>cross(A,B,e,q[(j+1)%q.length])))
     out[1]++;if(hit)out[0]++;seen(b.id,hit,o[0]+m[0]*5,o[1]+m[1]*5)
    }
   }
  }
  return out
 }
 const front={},added={},wing=(x,z,turn,w,d)=>[[-w/2,0],[w/2,0],[w/2,-d],[-w/2,-d]].flatMap(([u,v])=>[x+u*Math.cos(turn)+v*Math.sin(turn),z-u*Math.sin(turn)+v*Math.cos(turn)])
 // Drawn by hand and not in the list: the trading rows, the library, the governor's house.
 const drawn=[wing(335,-18,Math.PI/2,55.25,12),wing(453.7,26,-Math.PI/2-.103,57.9,10),wing(292,18,0,61.03,9.62),wing(256,-37,-Math.PI/2-.117,82.57,9.62),wing(295,-83,Math.PI,46.67,9.62)]
 for(const y of [1858,1870,1871,1880,1896,1899,1900,1903,1909,1912,1918,1925,1926,1931,1933,1942,1957,1958,1960]){
  const roads=roadsAt(y,D),all=buildingsAt(y,D,roads),ours=all.filter(b=>filler(b.key)),wet=waterAt(y,D),open=rows(late.open,y)
  added[y]=ours.length;front[y]=built(y,all)
  assert.equal(new Set(all.map(b=>b.key)).size,all.length)
  if(y<1871){assert.equal(ours.length,0);continue}
  assert(ours.length>85&&ours.length<=150,y+' '+ours.length)
  const shrines=churchesAt(y).flatMap(c=>footprints(c,y)),lines=roads.map(r=>[r[0]*.5,pairs(r[2]),r[4]]),rails=tracksAt(y).map(pairs)
  for(const b of ours){
   const at=[y,b.key,b.a.map(Math.round)].join('/')
   assert(b.h>4&&b.h<7,at)
   for(const c of all)if(c!==b)assert(!clash(b.a,c.a),at+' on '+c.key)
   for(const a of [...shrines,...drawn,...open.map(o=>o.a),...y<1926?[]:groundOf(y).map(g=>g.a)])assert(!clash(b.a,a),at+' on a church, a drawn building or a square')
   for(const v of along([...pairs(b.a),pairs(b.a)[0]])){
    assert(!wet(...v),at+' in water')
    for(const [half,p,name] of lines)assert(lineDistance(...v,p)>half+1,at+' in the street '+name)
    for(const p of rails)assert(lineDistance(...v,p)>3,at+' on the rails')
   }
  }
  // Only dated houses stand in the squares and gardens of the sheet.
  for(const o of open)for(const b of all)if(b.key<0&&['front','context','timber'].includes(b.kind)){
   const p=pairs(b.a),x=p.reduce((s,v)=>s+v[0]/p.length,0),z=p.reduce((s,v)=>s+v[1]/p.length,0)
   assert(!inside(x,z,pairs(o.a)),[y,b.key,o.id].join('/'))
  }
  assert(front[y][0]>front[y][1]*.85,y+' built '+front[y])
 }
 // 1926-1960 on the very sides of 1925: what was built then and is empty now has a reason,
 // the garden after the fire of 1918, three open corners and the compound on the plan of 1942,
 // or a church pulled down.
 const kept=y=>{const list=[];built(y,buildingsAt(y,D),1925,(...a)=>list.push(a));return list},was=kept(1925),lost={}
 for(const y of [1926,1931,1933,1942,1957,1958,1960]){
  const now=kept(y),why=lost[y]={},ruins=churchesAt(1925).filter(c=>y>=c.to).flatMap(c=>footprints(c,1925)).map(pairs)
  for(const [i,[id,hit,x,z]] of now.entries())if(was[i][1]&&!hit){
   const place=late.open.find(o=>o.years.includes(1942)&&inside(x,z,pairs({...o,...o.in1942}.a)))?.id||(id==='l20'?id:ruins.some(p=>inside(x,z,p)||lineDistance(x,z,[...p,p[0]])<12)?'church':'none')
   why[place]=(why[place]||0)+1
  }
  assert(Object.keys(why).every(k=>['okir','o13','o25s','o28','o28l','l20','church','none'].includes(k))&&(why.none||0)<130,y+' '+JSON.stringify(why))
  assert(now.filter(v=>v[1]).length>was.filter(v=>v[1]).length*.92,y+' frontage')
  // A 1942 house of the city plan never stands in a street or a garden here.
  for(const b of buildingsAt(y,D))if(b.key<=-300000&&b.key>-320000){const p=pairs(b.a);assert(!misplaced42(p.reduce((s,v)=>s+v[0]/4,0),p.reduce((s,v)=>s+v[1]/4,0)),y+' '+b.key)}
 }
 // The built frontage neither drops nor jumps with the change of the plan.
 for(const [y,[m]] of Object.entries(front))assert(m>front[1858][0]*(y<1926?.95:.9)&&m<front[1858][0]*1.1,'frontage '+y+' '+m)
 console.log({whiteTownFrontage:front,filled:added,emptySince1925:lost})
 // 1961-1984: no plan of these years. Dated houses, plausible outlines without a year, and an
 // assumed row only where a later building or a photograph of the old houses holds the ground.
 const {between,notOld,inTown,onSide}=load('whitetown'),{yearOf}=load('register'),{meet}=load('satellite'),later={},gap={}
 assert.deepEqual([1960,1961,1984,1985].map(between),[false,true,true,false])
 for(const u of late.until)assert(u.source&&u.seen&&u.to>1961&&u.to<=1985,u.id)
 for(const [i,why] of notOld)assert(why&&yearOf(i,D).by==='satellite',i+' has a year now')
 for(const y of [1960,1961,1966,1970,1972,1975,1984,1985]){
  const roads=roadsAt(y,D),all=buildingsAt(y,D,roads),ours=all.filter(b=>filler(b.key)),at42=[];later[y]=[...built(y,all,1942,(...a)=>at42.push(a)),ours.length];gap[y]=at42
  assert.equal(new Set(all.map(b=>b.key)).size,all.length)
  if(!between(y))continue
  assert(ours.length<=40,y+' '+ours.length)
  const real=all.filter(b=>b.kind==='place'),lines=roads.map(r=>[r[0]*.5,pairs(r[2]),r[4]]),shrines=churchesAt(1925).flatMap(c=>footprints(c,1925)),wet=waterAt(y,D)
  // The rule for old houses, and the same outlines go on in 1985.
  assert(real.length>10&&real.length<=30,y+' '+real.length)
  const next=new Set(buildingsAt(1985,D).map(b=>b.key))
  for(const b of real)assert(b.h<=11&&yearOf(b.key,D).value===1985&&inTown(b.a)&&onSide(b.a)&&!notOld.has(b.key)&&next.has(b.key),y+' '+b.key)
  for(const b of all)if(b.kind==='dated')assert(yearOf(b.key,D).value<=y,y+' '+b.key)
  for(const b of ours){
   for(const c of all)if(c!==b)assert(!clash(b.a,c.a),[y,b.key,c.key].join('/'))
   for(const a of [...shrines,...groundOf(y).map(g=>g.a)])assert(!clash(b.a,a),y+' '+b.key+' on a church or a square')
   for(const v of along([...pairs(b.a),pairs(b.a)[0]])){
    assert(!wet(...v),y+' '+b.key+' in water')
    for(const [half,p,name] of lines)assert(lineDistance(...v,p)>half,[y,b.key,b.a.map(Math.round),'in the street',name].join('/'))
   }
  }
  // No assumed house of the old plans under a real one.
  for(const b of all.filter(b=>['place','dated'].includes(b.kind)&&inTown(b.a)))for(const c of all)if(c.key<0&&c.key!==-200000&&c.key!==-200001&&c.kind!=='church'&&Math.abs(c.a[0]-b.a[0])<200&&Math.abs(c.a[1]-b.a[1])<200)assert(!meet(b.a,c.a),[y,b.key,c.key].join('/'))
 }
 // 1960 to 1961 an eighth goes: ground that is open today, the year unknown. Then nothing drops
 // by more than the named demolitions, and 1985 has no less than 1984.
 assert(later[1961][0]>later[1960][0]*.84&&later[1975][0]>later[1961][0]*.94&&later[1984][0]>later[1975][0]*.98&&later[1985][0]>=later[1984][0]&&later[1985][0]<later[1984][0]*1.05,JSON.stringify(later))
 const vanish=gap[1984].filter((v,i)=>v[1]&&!gap[1985][i][1]).map(v=>v[0]),by=Object.groupBy(vanish,v=>v)
 console.log({whiteTownAfter1960:later,gone1985:Object.fromEntries(Object.entries(by).map(([k,v])=>[k,v.length]))})
}
// Bratsky garden and Oblupinskaya square: the extent by year, every tree clear of houses,
// streets, rails, walls of the kremlin and the alleys of the plan of 1942.
if(part(3)){
 const {wholeGarden,gardenTrees42,alleys42}=load('parade'),{squareAt,squareHouse,HOUSE}=load('oblupinskaya'),{inside,lineDistance}=load('fortifications'),{network}=load('railway')
 const pairs=a=>a.reduce((s,v,i)=>(i%2?s.at(-1).push(v):s.push([v]),s),[])
 assert.deepEqual([1880,1925,1926,1942,1943,1958,1960,1974,1975,2026].map(y=>!!wholeGarden(y)),[false,false,true,true,true,true,true,true,false,false])
 assert.deepEqual([1870,1871,1895,1896,1905,1913,1914,1925,1926,1942,1960,1961].map(y=>squareAt(y)?.trees.length??-1),[-1,0,0,47,47,47,0,0,7,7,7,-1])
 assert.deepEqual([1935,1936,1942,1957].map(y=>squareHouse(y).length),[0,1,1,1])
 for(const y of [1896,1912,1926,1936,1942,1958,1960]){
  const lots=buildingsAt(y,D).map(b=>pairs(b.a)),roads=roadsAt(y,D),rails=network(y).map(l=>pairs(l.row.path))
  const west=y>=1926&&y<1943?gardenTrees42(D,y):[]
  if(west.length){assert(west.length>90&&west.length<150,'garden trees '+west.length);for(const [x,z] of west)assert(inside(x,z,pairs(wholeGarden(y)))&&alleys42.every(p=>lineDistance(x,z,pairs(p))>2.9),'garden tree '+[y,x,z])}
  for(const [x,z] of [...west,...squareAt(y).trees]){
   assert(!lots.some(p=>inside(x,z,p)||lineDistance(x,z,[...p,p[0]])<1.2),'tree in a house '+[y,x,z])
   for(const [w,,p] of roads)assert(lineDistance(x,z,pairs(p))>w/2+.8,'tree in a street '+[y,x,z])
   for(const p of rails)assert(lineDistance(x,z,p)>3,'tree on the rails '+[y,x,z])
  }
  // The dated house stands once, whatever the source of the year's list.
  assert.equal(buildingsAt(y,D).filter(b=>b.key===HOUSE).length,y>=1936&&y<1961?1:0,'house '+y)
 }
}
// Lost churches beyond the centre: place, years, clear of houses, streets, rails and water.
if(part(2)){
 const {parishes}=load('parishes'),{churchesAt,footprints,clash}=load('whitetown'),{lineDistance,waterAt}=load('fortifications'),{historyPlace,placeForKey}=load('placeHistory'),{pickPlan}=load('pickLot')
 const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]]),middle=a=>pairs(a).reduce(([x,z],v)=>[x+v[0]/4,z+v[1]/4],[0,0])
 // The points of the plans of 1896 and 1901, the wall of the surviving church, the plot.
 const known={armenian:[1773,1936,825,713],michael:[1772,1936,1834,955],presentation:[1826,1954,2305,92],green:[1831,2013,-1894,2149]}
 assert.deepEqual(parishes.map(c=>c.id),Object.keys(known))
 for(const c of parishes){
  const [from,to,x,z]=known[c.id],page=historyPlace('site-'+c.id)
  assert(c.from===from&&c.to===to&&Math.hypot(c.at[0]-x,c.at[1]-z)<6&&c.guess&&c.place&&[c.source,...c.look].every(u=>u.startsWith('https://')),c.id)
  assert(page.church.text&&page.church.before&&page.church.after&&page.church.from===from&&page.church.to===to,c.id)
  for(const y of new Set([from-1,from,1793,1817,1831,1858,1896,1905,1912,1925,1927,1931,1935,1936,1942,1953,1954,1958,1975,1985,2007,2012,2013,2026])){
   const all=buildingsAt(y,D),own=all.filter(b=>b.style===c.id&&b.kind==='church'),here=y>=from&&y<to
   assert.equal(own.length,here?footprints(c,y).length:0,c.id+' '+y)
   if(!here)continue
   const roads=roadsAt(y,D),wet=waterAt(y,D),rails=tracksAt(y)
   for(const {a,site} of own){
    assert.equal(site,'site-'+c.id);assert.equal(pickPlan(all,...middle(a),()=>[],()=>true)?.site,site)
    for(const b of all)if(b.kind!=='church')assert(!clash(a,b.a),[y,c.id,b.key,b.kind].join('/'))
    for(const v of pairs(a)){
     assert(!wet(...v),y+' '+c.id+' water')
     for(const [w,,p] of roads)assert(lineDistance(...v,pairs(p))>w/2,y+' '+c.id+' road')
     for(const p of rails)assert(lineDistance(...v,pairs(p))>4,y+' '+c.id+' track')
    }
   }
  }
 }
 assert.equal(historyPlace('site-presentation'),placeForKey(4634))
 // The two built anew: one mesh each, on the card of the church before them, clear of houses.
 const {rebuilt}=load('rebuilt')
 for(const [id,from,site,h] of [['annunciation-new',2026,'site-annunciation',50],['green-new',2022,'site-green',20]]){
  const c=rebuilt.find(r=>r.id===id),page=historyPlace(site)
  assert(c&&c.from===from&&c.height===h&&c.site===site&&c.guess&&c.place&&page.church.sources.includes(c.source),id)
  assert(!churchesAt(from-1).some(b=>b.id===id)&&churchesAt(2026).some(b=>b.id===id),id)
  const all=buildingsAt(2026,D),own=all.filter(b=>b.style===id)
  assert.equal(own.length,c.rects.length);assert(own.every(b=>b.site===site))
  for(const {a} of own){
   for(const b of all)if(b.kind!=='church')assert(!clash(a,b.a),id+' '+b.key)
   for(const [w,,p] of roadsAt(2026,D))for(const v of pairs(a))assert(lineDistance(...v,pairs(p))>w/2,id+' road')
  }
 }
 // Houses that satellite pictures show gone by October 2025.
 for(const i of [12754,12755,4685,12540])assert(buildingsAt(2007,D).some(b=>b.key===i)&&!buildingsAt(2026,D).some(b=>b.key===i),'gone '+i)
 // The ice palace took the ground of the unfinished river station.
 assert(!buildingsAt(2007,D).some(b=>b.key===21512)&&buildingsAt(2026,D).some(b=>b.key===21512))
 // The houses of today come back after the church.
 const near=(y,[x,z])=>buildingsAt(y,D).filter(b=>b.kind!=='church'&&Math.hypot(middle(b.a)[0]-x,middle(b.a)[1]-z)<30).length
 assert(near(1942,parishes[1].at)>near(1925,parishes[1].at))
}
// Streets of Mahalla and Kriusha 1871–1957, two churches and the houses beyond the plan of 1871.
if(part(2)){
 const {kriusha,kriushaAt}=load('kriusha'),{churchesAt,footprints}=load('whitetown'),{inside,lineDistance,waterAt}=load('fortifications'),{crossing}=load('temples'),{crossingsAt}=load('dated')
 const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]]),ours=r=>r[5]<=-20000,count={}
 const along=(p,step)=>p.slice(1).flatMap((v,i)=>{const u=p[i],n=Math.ceil(Math.hypot(v[0]-u[0],v[1]-u[1])/step)||1;return Array.from({length:n+1},(_,j)=>[u[0]+(v[0]-u[0])*j/n,u[1]+(v[1]-u[1])*j/n,Math.atan2(v[1]-u[1],v[0]-u[0])])})
 for(const s of kriusha.streets)assert(s.name&&kriusha.sources[s.source]&&['verified','inferred'].includes(s.status)&&(s.path||s.osm.every(i=>D.r[i]))&&[1871,1896,1903,1909,1925].includes(s.from),s.name)
 for(const y of [1870,1961,1975,2026])assert.equal(roadsAt(y,D).filter(ours).length,0)
 for(const y of [1871,1880,1896,1903,1912,1925,1936,1957]){
  const roads=roadsAt(y,D),rows=roads.filter(ours),rest=roads.filter(r=>!ours(r)),wet=waterAt(y,D),names=new Set(rows.map(r=>r[4]))
  const houses=buildingsAt(y,D,roads).map(b=>({key:b.key,a:pairs(b.a)})).filter(({a:[[x,z]]})=>x>-700&&x<2000&&z>300&&z<1700)
  count[y]=[rows.length,names.size]
  for(const [w,bridge,p,,name] of rows){
   const line=pairs(p),l=Math.min(...line.map(v=>v[0])),r=Math.max(...line.map(v=>v[0])),t=Math.min(...line.map(v=>v[1])),b=Math.max(...line.map(v=>v[1]))
   assert.equal(bridge,0)
   // No house or church on the carriageway, no carriageway on the water.
   for(const {key,a} of houses)if(a.some(([x,z])=>x>l-60&&x<r+60&&z>t-60&&z<b+60)){
    for(const v of along([...a,a[0]],1))assert(lineDistance(...v,line)>w/2,[y,name,key].join('/'))
    for(const v of line)assert(!inside(...v,a),[y,name,key].join('/'))
   }
   for(const [x,z,g] of along(line,2))for(const e of [-w/2,0,w/2])assert(!wet(x-e*Math.sin(g),z+e*Math.cos(g)),[y,name,Math.round(x),Math.round(z),'water'].join('/'))
   // One carriageway: nothing else runs on the same axis.
   const near=rest.filter(([,,q])=>{const v=pairs(q);return Math.min(...v.map(e=>e[0]))<r+1&&Math.max(...v.map(e=>e[0]))>l-1&&Math.min(...v.map(e=>e[1]))<b+1&&Math.max(...v.map(e=>e[1]))>t-1})
   const same=along(line,2).filter(([x,z,g])=>near.some(([,over,q])=>!over&&pairs(q).slice(1).some((v,i)=>{const u=pairs(q)[i];return Math.abs(Math.sin(Math.atan2(v[1]-u[1],v[0]-u[0])-g))<.05&&lineDistance(x,z,[u,v])<.5})))
   assert(same.length<4,[y,name,same.length*2,'m twice',same[0]?.slice(0,2).map(Math.round)].join('/'))
  }
  // The bridges keep the deck they had.
  for(const c of crossingsAt(y))assert.equal(crossing(c,roads).over,crossing(c,rest).over,y+' '+c.id)
 }
 const has=(y,n)=>kriushaAt(y,D).some(r=>r[4]===n)
 for(const [n,from] of [['Крестовая',1871],['Екатерининская',1871],['Собачий переулок',1896],['4-я Бакалдинская',1896],['Короткий переулок',1903],['5-я Бакалдинская',1909],['Мало-Бутковская',1925]])for(const [y,here] of [[1870,false],[from-1,false],[from,true],[1960,true],[1961,false]])assert.equal(has(y,n),here,n+' '+y)
 for(const [id,from,to] of [['trinity',1797,1937],['elijah',1834,1960]])for(const [y,here] of [[from-1,false],[from,true],[1871,true],[to-1,true],[to,false],[2026,false]]){
  assert.equal(churchesAt(y).some(c=>c.id===id),here,id+' '+y)
  assert.equal(buildingsAt(y,D).some(b=>b.kind==='church'&&b.style===id),here,id+' '+y)
 }
 for(const c of kriusha.churches)assert.equal(footprints(c,1900).length,c.rects.length)
 const keys=y=>new Set(buildingsAt(y,D).map(b=>b.key)),gone=kriusha.away.flatMap(a=>a[2])
 assert.equal(gone.length,16)
 for(const [y,n] of [[1871,0],[1880,0],[1896,15],[1908,15],[1909,16]]){const all=keys(y);assert.equal(gone.filter(k=>all.has(k)).length,n,'houses '+y)}
 console.log({kriusha:count,returned:gone.length})
}
// Landing stages: afloat, clear of each other, their gangways on dry land, light.
if(part(2)){
 const {piers,piersAt,hulls,floating,arch,on,landings,samolyot,samolyotAt}=load('piers'),{waterAt,inside}=load('fortifications'),{Kit}=load('figures'),T=require('three')
 assert.equal(new Set(piers.map(p=>p.id)).size,piers.length)
 for(const p of piers)assert(p.name&&p.source&&p.years[0]<p.years[1],p.id)
 const at=(p,x,z)=>[p.x+x*Math.cos(p.yaw)+z*Math.sin(p.yaw),p.z-x*Math.sin(p.yaw)+z*Math.cos(p.yaw)],report={}
 for(const y of [1870,1880,1896,1900,1912,1925,1975,1985,2007]){
  const wet=waterAt(y,D),afloat=[]
  const float=(p,list)=>{for(const [x,z,a,b] of list){
   const ring=[[-a,-b],[a,-b],[a,b],[-a,b]].map(([u,v])=>at(p,x+u,z+v))
   for(const q of [...ring,at(p,x,z)])assert(wet(...q),y+' '+p.id+' aground')
   for(const [id,other] of afloat)if(id!==p.id)assert(!ring.some(q=>inside(...q,other))&&!other.some(q=>inside(...q,ring)),y+' '+p.id+' meets '+id)
   afloat.push([p.id,ring])
  }}
  for(const p of piersAt(y)){float(p,hulls(p));assert(!wet(...at(p,p.l*.18,4)),y+' '+p.id+' gangway')}
  if(on(samolyot,y)){const [x,z]=samolyotAt(y);float({id:'samolyot',x,z,yaw:samolyot.yaw},[[0,-6,24,9]])}
  if(on(floating,y))float({...floating,id:'floating'},[[0,-floating.w/2-3,floating.l/2+1.5,floating.w/2+.8]])
  if(on(arch,y)){
   const p=piers[0],spots=[[-7.5,arch.z],[0,arch.z],[7.5,arch.z],[0,20]].map(q=>at(p,...q))
   for(const b of buildingsAt(y,D)){const a=b.a.flatMap((x,i)=>i%2?[]:[[x,b.a[i+1]]]);assert(!spots.some(q=>inside(...q,a)),y+' arch inside '+b.key)}
   assert(spots.every(q=>!wet(...q)),y+' arch in water')
  }
  const k=new Kit(new T.Group());landings(k,y)
  report[y]=Object.values(k.parts).reduce((n,m)=>n+m.count*(m.geometry.index?.count||m.geometry.attributes.position.count)/3,0);k.dispose()
  assert(report[y]<50000,y+': '+report[y]+' triangles')
 }
 assert.deepEqual([1870,1880,1896,1900,1912,1925].map(y=>piersAt(y).length),[0,1,14,42,9,0])
 console.log({landings:piers.length,triangles:report})
}
// People of 1896-1900: on land, clear of houses, walls, rails, streets and posed figures.
if(part(2)){
 const {groups,members,floor,folk,passer,harnessed}=load('folk'),{roles}=load('people'),{inside,lineDistance,waterAt,watersAt,defensesAt}=load('fortifications')
 const {network,exclusion}=load('railway'),{Kit}=load('figures'),T=require('three')
 const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]]),count={}
 assert.equal(new Set(groups.map(g=>g.id)).size,groups.length)
 for(const g of groups)assert(g.years[0]>=1896&&g.years[1]<=1900&&g.place&&g.who&&g.source&&[g.role].flat().every(r=>r===null||roles[r]),g.id)
 // Signs are painted on a canvas. Their picture does not matter here.
 const blank=new Proxy(function(){},{get:(t,key)=>key===Symbol.toPrimitive?()=>10:key==='width'||key==='height'?10:blank,set:()=>true,apply:()=>blank,construct:()=>blank})
 const posed=y=>{
  const out=[],m=new T.Matrix4(),box=new T.Box3(),page=globalThis.document
  globalThis.document={createElement:()=>blank}
  for(const id of ['parade','nikolskaya','kosa','river']){
   const k=new Kit(new T.Group()),f=load(id);(f[id]||f.riverbank)(k,y,D)
   for(const [shape,part] of Object.entries(k.parts))if(shape!=='s'){
    part.geometry.computeBoundingBox()
    for(let i=0;i<part.count;i++){
     part.getMatrixAt(i,m);const {min:a,max:b}=box.copy(part.geometry.boundingBox).applyMatrix4(m)
     // Paving, roofs and wires do not block. Slanted decks have empty box corners.
     if(b.y>.2&&a.y<1.9&&b.x-a.x<4&&b.z-a.z<4)out.push([a.x,a.z,b.x,b.z])
    }
   }
   k.dispose()
  }
  globalThis.document=page;return out
 }
 for(const y of [1896,1900]){
  const roads=roadsAt(y,D),wet=waterAt(y,D),shores=watersAt(y,D).flatMap(w=>w.rings).map(a=>pairs(a)),onTrack=exclusion(network(y))
  const near=(a,r=60)=>groups.some(g=>a.some(([x,z],i)=>Math.min(lineDistance(g.x,g.z,[a[i?i-1:a.length-1],[x,z]]))<r))
  const houses=buildingsAt(y,D,roads).map(b=>[b.key,pairs(b.a)]).filter(b=>near(b[1])),walls=defensesAt(y).curtain,things=posed(y),taken=[]
  count[y]=[0,0]
  for(const g of groups.filter(g=>y>=g.years[0]&&y<=g.years[1])){
   const mine=[];count[y][0]++;count[y][1]+=g.count
   for(let t=0;t<(g.form==='haul'?60:1);t+=1)for(const p of members(g,t))for(const [x,z,r] of floor(p)){
    const say=[y,g.id,p.what,Math.round(x),Math.round(z)].join(' ')
    assert(!wet(x,z)&&shores.every(a=>lineDistance(x,z,[...a,a[0]])>r),say+' water')
    for(const [key,a] of houses)assert(!inside(x,z,a)&&lineDistance(x,z,[...a,a[0]])>r,say+' house '+key)
    for(const w of walls)assert(lineDistance(x,z,[w.a,w.b])>3+r,say+' wall')
    assert(!onTrack(x,z,r),say+' rails')
    // Beyond the lane of carts and the two rows of walkers.
    for(const [w,,a,,name] of roads)assert(lineDistance(x,z,pairs(a))>w/2+.7+r,say+' '+name)
    for(const [l,b,R,f] of things)assert(x+r<l||x-r>R||z+r<b||z-r>f,say+' posed figure')
    if(!t||g.form==='haul')mine.push([x,z,r])
   }
   for(const [x,z,r] of mine)for(const [X,Z,q,id] of taken)assert(Math.hypot(x-X,z-Z)>r+q-.15,[y,g.id,'meets',id].join(' '))
   taken.push(...mine.map(a=>[...a,g.id]))
  }
 }
 // Porters go where they look, at the pace of their steps.
 for(const g of groups.filter(g=>g.form==='haul'))for(let t=0;t<60;t+=.37)members(g,t).forEach((p,i)=>{
  if(p.what!=='person')return
  const q=members(g,t+.01)[i],d=q.steps-p.steps,dx=q.x-p.x,dz=q.z-p.z
  assert(d>0&&Math.abs(Math.hypot(dx,dz)-d)<1e-3&&dx*Math.cos(p.heading)-dz*Math.sin(p.heading)>.99*d,g.id)
 })
 const eye={x:1867,y:3,z:300},drawn=(y,cp=eye,seen=()=>true)=>{const k=new Kit(new T.Group());folk(k,y,3,cp,seen);assert.equal(k.depth,0);const n=Object.values(k.parts).reduce((a,p)=>a+p.count,0);k.dispose();return n}
 assert(drawn(1896)>200&&drawn(1900)>200)
 for(const y of dates.filter(y=>y<1896||y>1900))assert.equal(drawn(y),0,'people of 1896 in '+y)
 assert.equal(drawn(1896,{x:1867,y:3,z:900}),0);assert.equal(drawn(1896,eye,()=>false),0)
 let camels=0,cast=0,home=0,cabs=0
 for(let n=0;n<6000;n++){
  camels+=harnessed(1896,n,n%2===1).animal==='camel'
  cast+=!!passer(1896,'Соборная',n);home+=!!passer(1896,'Бело-Мечетная и Кирочная',n,300)
  for(const y of [1808,1862,1895,1901,2026])assert(passer(y,'Соборная',n)===null&&harnessed(y,n,true)===undefined)
  cabs+=harnessed(1809,n,n%2===1).load==='droshky'
  for(const y of [1810,1858])assert(harnessed(y,n,true).animal==='horse'&&!harnessed(y,n,true).driver)
 }
 assert(Math.abs(cabs/6000-.6)<.03)
 assert(Math.abs(camels/6000-1/6)<.02&&Math.abs(cast/6000-1/4)<.02&&Math.abs(home/6000-1/2)<.03)
 console.log({folk:count,camels:camels/6000})
}
if(part(4)){
 const {plates,pose,cameraFrame}=load('plateViews')
 const {trail}=load('volgaWalk'),{network}=load('railway')
 assert.equal(plates.length,3)
 let n=0
 for(const plate of plates){
  const [ys,id]=plate.key.split('-'),scene=trail.find(t=>t.id===id).scenes.find(s=>s.year===+ys)
  assert.deepEqual(scene.focus,pose(plate))
  assert.equal(scene.pic,plate.pic)
  assert(fs.existsSync('docs/img/'+plate.pic+'.webp'))
  const [W,H,l,t,w,h]=plate.crop,[U,V,eye,a,f,cx,cy]=plate.lens
  assert(l>=0&&t>=0&&l+w<=W&&t+h<=H)
  const frame=cameraFrame(plate,{x:0,y:0,w,h})
  assert(Math.abs(frame.x+frame.w/2-cx)<.001&&Math.abs(frame.y+frame.h/2-cy)<.001)
  const point=(u,v,z)=>{
   const d=(U-u)*Math.sin(a)+(V-v)*Math.cos(a)
   assert(d>0)
   return [cx+f*((u-U)*Math.cos(a)-(v-V)*Math.sin(a))/d,cy+f*(eye-z)/d]
  }
  for(const [u,v,z,X,Y] of plate.checks){
   const [x,y]=point(u,v,z)
   assert(Math.hypot(X-x,Y-y)/w<.031,plate.key+' '+[u,v,z])
   n++
  }
  if(plate.key==='1912-street'){
   const lines=network(1912),line=lines.find(r=>r.row.bend!=null)
   assert.equal(line.row.id,'graz')
   const {x,z}=line.pose(line.row.start).motor
   const c=Math.cos(.631),s=Math.sin(.631)
   const position=point((x+3)*c+(z+324)*s,(z+324)*c-(x+3)*s,0)[0]/w
   assert(Math.abs(position-.38)<.03)
   assert(lines.some(r=>r.row.path.slice(0,4).join()==='-3,-324,167,-587'))
   const main=lines.find(r=>r.row.path[0]===-322)
   assert(line.parts.some(p=>p.x===main.row.path.at(-2)&&p.z===main.row.path.at(-1)))
   console.log({streetcarPosition:Math.round(1000*position)/10})
  }
 }
 console.log({plates:plates.length,controlPoints:n})
}

// The visit counter: what the receiver lets in, how pages become visits, and which pages count.
if(part(4)){
 const {clean,agent,default:receiver}=await import('./src/stats/worker.js')
 const {visitsOf,sourceOf,summary,top,factsOf,plainKey}=await import('./src/stats/count.js')
 const good={id:'a'.repeat(24),seq:2,path:'/en/',lang:'en',ref:'t.me',tag:'афиша <b>',active:12.4,ready:900,city:'ready',facts:{'y:1912':[1,12],'o:walk-1912-wall':[1,3],'<script>':[1,1],'y:1':'x'}}
 const got=clean(JSON.stringify(good))
 assert.deepEqual(got.facts,{'y:1912':[1,12],'o:walk-1912-wall':[1,3]});assert.equal(got.tag,'афиша b');assert.equal(got.active,12)
 for(const bad of ['','{','null','[]',JSON.stringify({...good,id:'x'}),JSON.stringify({...good,path:'https://x'})])assert.equal(clean(bad),null)
 assert.equal(clean(JSON.stringify({...good,active:-5,ref:'a b'})).active,0)
 assert.deepEqual(agent('Mozilla/5.0 (Linux; Android 14; SM-G996B) AppleWebKit/537.36 SamsungBrowser/31.0 Chrome/130 Mobile Safari/537.36'),{device:'phone',os:'Android',browser:'Samsung Browser',app:''})
 // The report needs the key, and a message from another site is not stored.
 const env={KEY:'k',DB:{prepare(){throw Error('stored')}}},ask=(path,init)=>receiver.fetch(new Request('https://count.namre.app'+path,init),env)
 assert.equal((await ask('/data')).status,401);assert.equal((await receiver.fetch(new Request('https://count.namre.app/data',{headers:{authorization:'Bearer '}}),{})).status,401)
 assert.equal((await ask('/v',{method:'POST',body:JSON.stringify(good),headers:{origin:'https://example.com','user-agent':'Mozilla'}})).status,204)
 const row=(visitor,start,more={})=>({visitor,start,last:start+6e4,ref:'',tag:'',path:'/',active:60,stage:'ready',ready:4000,facts:'{}',...more})
 const visits=visitsOf([row('a',0,{ref:'m.vk.com',facts:'{"o:walk-1896-wall":[1,5]}'}),row('a',9e5,{path:'/nansen/',stage:'',facts:'{"o:walk-1912-wall":[1,7]}'}),row('a',9e6),row('b',5,{tag:'share',active:3,stage:'building',ready:0})])
 assert.deepEqual(visits.map(v=>v.source),['ВКонтакте','Кнопка «Поделиться»','Напрямую или неизвестно'])
 assert.deepEqual(top(visits,v=>factsOf(v,'o:')),[{key:'walk-wall',visits:1,seconds:12}])
 const s=summary(visits);assert.deepEqual([s.visits,s.people,s.time,s.wait],[3,2,60,4]);assert.equal(s.opened,2/3)
 assert.equal(sourceOf({ref:'org.telegram.messenger',tag:''}),'Telegram');assert.equal(sourceOf({ref:'www.example.ru',tag:''}),'example.ru');assert.equal(plainKey('o:event-bell1'),'o:event-bell1')
 for(const lang of ['','en/'])for(const page of ['index','archive','nansen/index','promo/index'])assert.equal(read('docs/'+lang+page+'.html').split('src="/visit.js?v=').length,2,lang+page)
 for(const page of ['speed','stats'])assert(!read('docs/'+page+'/index.html').includes('/visit.js'))
 assert(fs.statSync('docs/visit.js').size<5000);const names=json('docs/stats/names.json')
 for(const s of stories)assert(names['o:'+s.id]);assert(!Object.values(names).some(n=>typeof n!=='string'||n.includes('undefined')))
}
// Both static editions must work without third-party translation or speech services.
if(part(4)){
 const {runInNewContext}=await import('node:vm')
 const {latin}=await import('./locales/addresses.js')
 assert.equal(latin('Никольская улица 7/12'),'Nikolskaya Street 7/12')
 assert.equal(latin('улица Фиолетова / Никольская улица'),'Fioletova Street / Nikolskaya Street')
 const source=read('locales/language.js')
 function destination(primary, path='/', saved=null, press=false) {
  let lang=path.startsWith('/en/')?'en':'ru', result=path, button={dataset:{}}
  const move=u=>{result=u.pathname+u.search+u.hash}
  const location={href:'https://astrakhan.namre.app'+path,replace:move,assign:move}
  const document={documentElement:{lang},querySelector:()=>null,getElementById:()=>button,addEventListener:(_,fn)=>fn()}
  const localStorage={getItem:()=>saved,setItem:(_,v)=>{saved=v}}
  runInNewContext(source,{URL,document,location,navigator:{languages:[primary,'ru'],language:primary},localStorage,window:{}})
  if(press)button.onclick()
  return [result,saved]
 }
 for(const l of ['ru','RU-ru','ru-KZ'])assert.deepEqual(destination(l),['/',null])
 for(const l of ['de','fr','en-US','it','tr','zh-CN','rue',''])assert.deepEqual(destination(l),['/en/',null])
 assert.deepEqual(destination('ru','/promo/','en'),['/en/promo/','en'])
 assert.deepEqual(destination('ru','/en/archive.html#123','ru'),['/en/archive.html#123','ru'])
 assert.deepEqual(destination('de','/?lang=ru#1912','en'),['/?lang=ru#1912','en'])
 assert.deepEqual(destination('de','/en/#life-kustodiev',null,true),['/?lang=ru#life-kustodiev','ru'])
 assert.deepEqual(destination('ru','/?lang=ru#nik-1912-seven',null,true),['/en/#nik-1912-seven','en'])
 for(const lang of ['ru','en']){
  const dir=lang==='ru'?'docs':'docs/en'
  for(const name of ['index.html','archive.html','promo/index.html']){
   const page=read(dir+'/'+name)
   assert(page.includes('<html lang="'+lang+'">') && page.includes(source))
   assert.equal(page.match(/id="language"/g)?.length,1)
  }
  const home=read(dir+'/index.html'),app=home.match(/app\.js\?v=(\w+)/g)
  assert.deepEqual(app,['app.js?v='+createHash('sha256').update(read(dir+'/app.js')).digest('hex').slice(0,12)])
  for(const [name,image] of [['index.html','city'],['archive.html','archive']]){
   const page=read(dir+'/'+name),content=k=>page.match(new RegExp('<meta (?:name|property)="'+k+'" content="([^"]+)"'))?.[1]
   const canonical=page.match(/<link rel="canonical" href="([^"]+)"/)[1]
   assert.equal(content('og:url'),canonical)
   assert(page.includes('hreflang="'+lang+'" href="'+canonical+'"'))
   assert.equal(/[а-яё]/i.test(content('description')+content('og:title')),lang==='ru')
   assert.equal(content('og:image'),'https://astrakhan.namre.app/share/'+image+'-'+lang+'.jpg')
   assert(fs.statSync('docs/share/'+image+'-'+lang+'.jpg').size<300000)
   assert(page.includes(lang==='ru'?'href="/promo/?lang=ru"':'href="/en/promo/"'))
   assert(read('docs/sitemap.xml').includes('<loc>'+canonical+'</loc>'))
  }
  for(const file of ['astrakhan.mp4','short.mp4','cover.jpg',lang+'.vtt','subtitles-'+(lang==='ru'?'en':'ru')+'.vtt']){
   assert(fs.statSync(dir+'/promo/'+file).size>100)
   assert(read(dir+'/promo/index.html').includes(file))
  }
 }
 for(const name of ['wide','narrow'])assert(fs.statSync('docs/start/'+name+'.webp').size<100000,name)
 const mp3=folder=>fs.readdirSync(folder).filter(f=>f.endsWith('.mp3')).sort()
 assert.deepEqual(mp3('docs/en/people'),mp3('docs/people'))
 const library=JSON.parse(read('docs/en/archive.html').split('let library=')[1].split(';records=library.rows;')[0])
 const catalog=json('catalog.json')
 const translations=json('locales/catalog.en.json')
 const dictionary=json('locales/en.json')
 assert.deepEqual(Object.keys(translations).sort(),catalog.map(x=>x.id).sort())
 assert.equal(library.rows.length,catalog.length)
 for(const [i,source] of catalog.entries()){
  const copy=translations[source.id],entry=library.rows[i]
  assert.deepEqual(entry,{...source,kind:dictionary[source.kind],...copy})
  for(const key of ['url','direct','local','page','id'])assert.equal(entry[key],source[key])
  for(const key of ['title','author','note','place','rights','date']){
   assert.equal(Boolean(entry[key]),Boolean(source[key]),source.id+'/'+key)
   // Fabricius gives three Russian search strings for locating passages in the original.
   const text=entry[key].replace(source.id==='fab'&&key==='note'?/“[а-яё ]+”/gi:/$/,'')
   assert(!/[а-яё]/i.test(text),source.id+'/'+key)
  }
  if(source.date.startsWith('До '))assert.equal(entry.date,'Before '+source.date.slice(3))
  if(source.note.includes('Дата съёмки может отличаться'))assert.match(entry.note,/photograph may have been taken at a different time/i)
 }
 for(const [id,part] of [['stre','Jan Janszoon Struys'],['sh90','entertainment pavilion'],['sh105','Samolyot'],['sh156','seine net'],['electric-last','Route 3'],['ad-iron','Kitayev'],['4691a74daa','c. 1719'],['book3a27','Léon Decroze']]){
  assert(Object.values(translations[id]).some(value=>value.includes(part)),id)
 }
 console.log({languages:['ru','en'],records:catalog.length,englishTracks:mp3('docs/en/people').length})
}

// A tour stop must retain its photo, both languages, master ID and matching media.
if(part(4)){
 const guide=json('src/nansen/guide.json'), labels=json('src/nansen/labels.json')
 assert.deepEqual(guide.map(r=>r.n),[224,225,226,227,228,230,231,232,233,234,235,236,237,238,239])
 const motion=read('src/nansen/motion.js')
 const masks=Array.from(motion.matchAll(/^ (2\d\d):\[/gm),m=>Number(m[1]))
 assert.deepEqual(masks,guide.map(s=>s.n))
 const clips=fs.readdirSync('docs/nansen/motion').filter(f=>f.endsWith('.mp4')).map(f=>Number(f.slice(0,-4)))
 assert(clips.includes(226)&&clips.every(n=>masks.includes(n)))
 const entries=library.filter(r=>r.author==='Фритьоф Нансен')
 assert.equal(entries.length,guide.length)
 for(const [index,lang] of ['ru','en'].entries()){
  const page=read((lang==='en'?'docs/en':'docs')+'/nansen/index.html')
  assert(page.includes('<html lang="'+lang+'">')&&page.includes(read('locales/language.js')))
  const data=JSON.parse(page.split('id="data">')[1].split('</script>')[0])
  assert.equal(data.labels.date,index?'13 July 1925':'13 июля 1925')
  assert.equal(data.labels.original,labels.original[index])
  assert(page.includes(motion)&&page.includes('id="ripples"')&&page.includes('id="film"'))
  assert.equal(data.labels.clipInfo,labels.clipInfo[index])
  assert.equal(data.labels.motionInfo,labels.motionInfo[index])
  for(const id of ['scanMode','monoMode','colorMode']){
   assert(page.includes('id="'+id+'"'))
   assert.equal(data.labels[id],labels[id][index])
  }
  assert(fs.statSync('docs/nansen/roll-colour.webp').size>10000)
  assert.equal(data.shots.length,guide.length)
  assert(!page.includes('cityData')&&!page.includes('id="divider"'))
  assert(page.includes('id="atlas"')&&page.includes('id="mapOpen"'))
  assert(fs.statSync('docs/nansen/plan-1925.jpg').size>100000)
  assert.deepEqual(data.places.flatMap(p=>p.shots).sort((a,b)=>a-b),guide.map(g=>g.n))
  assert.deepEqual(data.places.filter(p=>!p.xz).flatMap(p=>p.shots),[227,234])
  for(const area of data.places){
   assert(area.name&&area.note&&data.labels[area.kind])
   if(area.kind==='unknown'){
    assert(!area.xz&&!area.plan&&!area.label&&!area.line)
   }else{
    assert(area.xz.length===2&&area.span>0&&area.line.length>=2)
    assert(area.trace.length>=2&&area.plan&&area.label)
    for(const [x,y] of [area.plan,area.label,...area.trace])assert(x>=0&&x<=963&&y>=0&&y<=1250)
   }
  }
  for(const [i,s] of data.shots.entries()){
   const row=entries.find(x=>x.id===s.id)
   assert(row.url.endsWith('6d'+s.n+'.jpg')&&row.note.includes('13 июля 1925'))
   assert.equal(s.n,guide[i].n)
   assert.deepEqual(s.copy,guide[i][lang])
   assert(s.copy.length===3 && s.copy.every(Boolean))
   assert(!/на снимке|в кадре|на фотографии|in the (?:photo|picture|frame)|you can see/i.test(s.copy[1]))
   assert(s.pages.length && s.pages.every(p=>[134,135,136,137,138,139,140,147].includes(p)))
   assert(s.camera.length===3&&s.camera[2]>1&&s.camera.slice(0,2).every(x=>x>0&&x<1))
   assert(s.focus.length===2 && s.focus.every(x=>x>0 && x<1))
   assert(s.aspect>.89&&s.aspect<1.04)
   assert.equal(s.video,clips.includes(s.n))
   assert.equal(s.track,'read-'+lang+s.n+'.mp3')
   const files=['img/'+s.id+'.webp','nansen/scans/'+s.n+'.jpg','nansen/colour/'+s.n+'.webp','nansen/small/'+s.n+'.webp','nansen/'+s.track]
   if(s.n===226)files.push('nansen/kutum.mp4')
   if(s.video)files.push('nansen/motion/'+s.n+'.mp4')
   for(const f of files)assert(fs.statSync('docs/'+f).size>10000,f)
  }
 }
 console.log({tour:'Nansen',frames:guide.length,languages:2,narrations:30,located:13,motionMasks:masks.length,animatedClips:clips.length})
}
if(part(4)){
 const {sharpness,ratios}=load('sharpness')
 assert.deepEqual(ratios(1,1440,900),[1,1]);assert.deepEqual(ratios(1.6,1440,900),[1.6,1.6])
 assert.deepEqual(ratios(3,390,844),[1.6,2.5]);assert.deepEqual(ratios(2,1440,900),[1.6,2])
 assert.deepEqual(ratios(2,3840,2160),[1.6,1.6])
 assert.deepEqual(ratios(3,430,932,true),[1.6,2.5]);assert.deepEqual(ratios(2,820,1180,true),[1.6,1.6])
 const still={x:0,z:0,yaw:0,angle:.2,d:260,h:28}
 let ratio,t=0,view=still
 const start=()=>{const s=sharpness(n=>ratio=n);s.fit(3,390,844);view=still;return s}
 const run=(s,n,gap,o={})=>{let wait;while(n--)wait=s.step(t+=gap,{view,world:2026,held:false,loop:true,...o});return wait}
 let s=start()
 run(s,1,50);assert.equal(ratio,1.6);run(s,4,50);assert.equal(s.state,'settling');run(s,1,50);assert.equal(ratio,2.5)
 run(s,200,50);assert.equal(s.state,'still')
 s.skip();run(s,1,600000);run(s,40,50);assert.equal(s.state,'still','a hidden tab is not a slow frame')
 run(s,1,50,{world:1912});run(s,1,4000,{world:1912});run(s,40,50,{world:1912});assert.equal(s.state,'still','a new year is not a slow frame')
 view={...still,x:1};run(s,1,50);assert.equal(ratio,1.6);run(s,20,50,{held:true});assert.equal(s.state,'moving')
 run(s,8,50);assert.equal(ratio,2.5);s.hold();assert.equal(ratio,1.6)
 run(s,8,50);run(s,40,90);assert.equal(s.state,'barred');assert.equal(ratio,1.6)
 s.fit(3,844,390);run(s,50,50);assert.equal(ratio,1.6)
 s=start();run(s,1,90);run(s,60,90);assert.equal(s.state,'still','an evenly slow phone is not blamed on sharpness')
 // Without repeating street life one delayed frame is enough.
 s=start();assert(run(s,1,50,{loop:false})>0);assert.equal(run(s,1,260,{loop:false}),0);assert.equal(ratio,2.5)
 // The graphics context was lost in full view: the finer picture never comes back.
 s=start();run(s,1,90);s.bar();s.fit(3,390,844);run(s,60,40);assert.equal(s.state,'barred');assert.equal(ratio,1.6)
 s=sharpness(n=>ratio=n);s.fit(1.5,1440,900);assert.equal(run(s,1,50,{loop:false}),0);run(s,40,50);assert.equal(ratio,1.5)
}

// Every year from 1809 to 1925 has streets with carts, and none before.
if(part(4)){
 const {hasCarts}=load('streets'),on=y=>roadsAt(y,D).filter(r=>!r[1]&&r[0]*(y<1817?.52:1)>=6&&hasCarts(y,r[4])).length
 for(const y of [1810,1817,1838,1858,1862,1896,1925])assert(on(y)>0,'no carts in '+y)
 for(const y of [1722,1793,1808,1930,1950])assert.equal(on(y),0,'carts in '+y)
 assert(!hasCarts(1925,'Соборная')&&hasCarts(1912,'Соборная')&&!hasCarts(1858,''))
}
// Every cart can be drawn, with and without a passenger.
if(part(4)){
 const {Kit,cart}=load('figures'),T=require('three')
 for(const y of [1810,1858,1896])for(const load of ['sacks','bales','barrel','melons','carriage','droshky'])for(let id=1;id<9;id++){
  const k=new Kit(new T.Group());cart(k,id,y,3,2,true,true,{load});assert.equal(k.depth,0);assert(Object.values(k.parts).some(p=>p.count));k.dispose()
 }
}
// A planted foot stays where it is, whoever walks and whatever the year.
if(part(4)){
 const {Kit,person,animal,eraOf}=load('figures'),T=require('three')
 const slide=(draw,sole)=>{
  const k=new Kit(new T.Group());let feet=[],last=[],worst=0,planted=0
  const at=new T.Vector3(),part=k.part
  k.part=function(shape,x,y,z,...rest){
   if(sole(shape,...rest))feet.push(at.set(x,y,z).applyMatrix4(this.stack[this.depth]).toArray())
   part.call(this,shape,x,y,z,...rest)
  }
  for(let d=0;d<4;d+=.02){
   k.reset();feet=[];k.push(d,0,0);draw(k,d);k.pop()
   assert.equal(k.depth,0)
   feet.forEach(([x,y],i)=>{
    if(last[i]&&Math.abs(y-.05)<.0005&&Math.abs(last[i][1]-.05)<.0005){planted++;worst=Math.max(worst,Math.abs(x-last[i][0]))}
   })
   last=feet
  }
  k.end();k.dispose();assert(planted>100);return worst
 }
 for(const year of [1558,1793,1858,1896,1925,1958,1985,2007,2026])for(let id=0;id<9;id++)
  assert(slide((k,d)=>person(k,id,year,d,d),(shape,w,h,d)=>shape==='r'&&w===.244&&d===.118)<.001,'feet slide in '+year)
 assert.deepEqual([1558,1799,1859,1896,1925,1958,1985,2007,2026].map(eraOf),[0,1700,1800,1860,1918,1930,1960,1992,2010])
 console.log({eras:9,gait:'planted'})
}

// Heights by storeys against the same city with the heights of the map alone.
function storeyHeights(F,storeys,bare,{temples,nik}){
 const osm=json('register/osm.json').contours,floors=storeys(F),before=load('layers',{...bare,storeys:''}),after=load('layers',bare),{heightOf,tall}=load('register',bare),{frontViews}=load('stops')
 assert.deepEqual([1,2,3,5,9,12].map(tall),[4,8,11,17,31,40])
 // Where OpenStreetMap knows both, the rule gives the height the map already has.
 const known=Object.entries(osm).filter(([,o])=>o.levels>=1&&!o.height&&!o.construction)
 assert(known.filter(([i,o])=>Math.abs(D.b[i][0]-tall(o.levels))<=1).length>known.length*.97)
 let changed=0
 for(const [i,n] of floors.entries()){
  if(heightOf(i,D)===D.b[i][0])continue
  // A landmark drawn from photographs brings the height with it.
  if(temples.get(i)?.h){assert.equal(heightOf(i,D),temples.get(i).h);continue}
  changed++
  assert(n&&heightOf(i,D)===tall(n)&&D.b[i][0]<=12,'height of '+i)
  assert(!temples.has(i)&&!nik.has(i)&&!frontViews.has(i)&&![2685,3178,3576,3890,15396].includes(i),'has its own height '+i)
  const {height}=osm[i]||{};assert(!height||Math.abs(height-D.b[i][0])>1,'height in OpenStreetMap '+i)
 }
 // The same houses in the same years. Assumed and photographed ones keep their heights.
 const moved={}
 for(const y of [1744,1800,1817,1838,1864,1900,1925,1957,1975,1985,2007,2011,2026]){
  const a=before.buildingsAt(y,D),b=after.buildingsAt(y,D);assert.deepEqual(b.map(b=>b.key),a.map(b=>b.key),String(y))
  moved[y]=b.filter((b,i)=>{
   assert.deepEqual([b.a,b.kind],[a[i].a,a[i].kind])
   if(b.h===a[i].h)return false
   assert(b.key>=0&&b.h===heightOf(b.key,D)&&['heritage','home','building','dated','place'].includes(b.kind),y+' '+b.key);return true
  }).length
 }
 // From 1795 one of them is the Moscow trading house.
 assert.deepEqual([moved[1744],moved[1800],moved[1817]],[0,1,1])
 console.log({storeys:floors.filter(Boolean).length,changed,moved})
}

// What the corrections say about the last years, against the plain dataset.
function recentChanges(found,{pin,buildingsAt:plain,houses}){
 const {filler}=load('whitetown'),{laterHouse}=load('childhood'),{meet}=load('satellite'),osm=json('register/osm.json'),real=load('layers',houses),{stageAt}=load('register',houses),now=new Map(real.buildingsAt(2026,D).map(b=>[b.key,b]))
 assert.equal(osm.geometry,pin,'run register/osm.py again')
 const value=(h,k)=>h.set[k]?.value,sites=[...found].filter(([,h])=>value(h,'status')==='construction').map(([i])=>i)
 // A site in OpenStreetMap is either a correction or known to be finished. 10553 has a
 // year there as well, so it stays a house.
 for(const [i,o] of Object.entries(osm.contours))if(o.construction&&+i!==10553)assert(found.get(+i)?.set.status,'corrections.json: contour '+i+' is a building site in '+o.id+', give it a "status"')
 for(const i of sites){
  assert(osm.contours[i]?.construction,'corrections.json: record ('+found.get(i).address+'), field "status": OpenStreetMap no longer calls it a building site')
  assert.deepEqual([now.get(i).kind,now.get(i).h],['site',2.1])
 }
 assert.equal([...now.values()].filter(b=>b.kind==='site').length,sites.length)
 // Every year: nothing before its time, nothing after its end, all else untouched. Only the
 // houses that fill the gaps of the White Town follow their neighbours.
 for(const y of [1896,1925,1957,1975,1985,2007,2011,2023,2026]){
  const lots=real.buildingsAt(y,D),before=new Map(plain(y,D).map(b=>[b.key,b])),keys=new Set(lots.map(b=>b.key))
  for(const [i,h] of found){
   const from=value(h,'year'),end=value(h,'demolished')
   if(Number.isInteger(from)&&y<from||sites.includes(i)&&y<2026)assert(!keys.has(i)||lots.find(b=>b.key===i).kind==='context','too early '+h.address+' '+y)
   if(end)assert.equal(keys.has(i),before.has(i)&&y<end,h.address+' '+y)
   if(Number.isInteger(from)&&y>=from)assert(keys.has(i)||laterHouse(i,y),'missing '+h.address+' '+y)
  }
  for(const b of lots)if(b.key>=0&&!found.has(b.key))assert.deepEqual(b,before.get(b.key),y+' '+b.key)
  // An assumed mass may return where a later tower no longer stands.
  // An assumed house of an old plan gives way to a house that a correction dates.
  const fixed=lots.filter(b=>found.has(b.key))
  for(const [k,b] of before)assert(keys.has(k)||found.has(k)||filler(k)||k<0&&fixed.some(c=>meet(b.a,c.a)),y+' lost '+k)
 }
 for(const [i,h] of found)if(value(h,'demolished'))assert.equal(stageAt(i,2026,D),'demolished')
 // A house without a roof keeps its place and its outline, only its look changes.
 const bare=[...found].filter(([,h])=>value(h,'roofless')),{ruinParts}=load('ruins'),flat=a=>{let s=0;for(let i=0;i<a.length;i+=2){const j=(i+2)%a.length;s+=a[i]*a[j+1]-a[j]*a[i+1]}return Math.abs(s)/2}
 assert.equal(bare.length,6)
 for(const [i,h] of bare)for(const y of [2011,2023,2026]){
  const b=real.buildingsAt(y,D).find(b=>b.key===i)
  assert(b,'missing '+h.address+' '+y)
  assert.equal(b.style==='ruin',y>=value(h,'roofless'),h.address+' '+y)
  if(b.style==='ruin')assert(Math.abs(ruinParts(b).reduce((s,[a])=>s+flat(a),0)-flat(b.a))<flat(b.a)*.03,h.address+' parts')
 }
 console.log({corrections:found.size,sites:sites.length})
}
// From 1975 on houses follow the years of how-old-is-this.house, and the undated
// ones in 1985-2010 the satellite class of their place.
if(part(3)){
 const {files,readBase,builtIn,...register}=await import('./register/register.mjs'),F=files()
 // The counts below hold without corrections and monuments, so neither fails them.
 const ready=register.compile(F),alone={...F,corrections:{houses:[]},monuments:{houses:[]}},bare=register.compile(alone).houses
 const {firstBuilt,satelliteYear,occupied,free,TOWER}=load('satellite'),{houseNote,buildingsAt}=load('layers',bare),{yearOf,heightOf}=load('register',bare),mapped=load('layers',{...bare,storeys:''}),BEFORE=1917,{onPhoto,planMass}=load('blocks')
 const wsf=json('src/wsf.json'),clash=json('src/clash.json'),blocks=json('src/blocks.json')
 const pin=createHash('sha256').update(JSON.stringify(D.b.map(b=>b[2]))).digest('hex').slice(0,16)
 assert.deepEqual([wsf.geometry,clash.geometry,wsf.contours],[pin,pin,D.b.length],'run src/satellite.py again')
 // Every message names the record and the field.
 assert.deepEqual([...register.checkBase(F),...register.readCorrections(F).wrong],[])
 assert.deepEqual([F.meta.features,F.meta.records,F.meta.version,F.meta.license],[44658,40256,'2023-11-18','ODbL 1.0'])
 const again='run npm run build'
 assert.deepEqual(json('src/houses.json'),ready.houses,again)
 assert.deepEqual(JSON.parse(gunzipSync(fs.readFileSync('docs/data/houses.bin'))),ready.more,again)
 assert(!fs.readdirSync('docs',{recursive:true}).some(f=>String(f).endsWith('base.tsv')),'visitors do not need the full register')
 // The dataset alone, before our own evidence.
 const built=Array(D.b.length).fill(0)
 for(const row of readBase(F))for(const m of row.contours?.split(' ')||[]){const i=parseInt(m),y=builtIn(row,D.b[i][0]);if(y)built[i]=y==='<1917'?BEFORE:y}
 for(const [i,y] of built.entries()){const r=yearOf(i,D);if(r.by==='dataset')assert.equal(r.value,y);else if(y)assert(!['satellite',undefined].includes(r.by),'lost year '+i)}
 assert.deepEqual([built.filter(y=>y===BEFORE).length,built.filter(y=>y>BEFORE).length],[3475,13908])
 // The year of an old house at the same address does not go to a new block.
 for(const [i,y] of built.entries())assert(!(D.b[i][0]>=17&&y===BEFORE)&&!(D.b[i][0]>=25&&y&&y<1960),'tall '+i)
 assert.deepEqual([wsf.license,wsf.attribution,clash.license],['CC BY 4.0','© DLR','ODbL 1.0'])
 const classes=D.b.map((b,i)=>firstBuilt(i))
 assert(classes.every(y=>y===Infinity||y>=1985&&y<=2010)&&firstBuilt(D.b.length)===undefined)
 assert(classes.filter(y=>y===Infinity).length>500)
 assert.deepEqual([1984,1985,2010,2011].map(satelliteYear),[false,true,true,false])
 // 1970 changed on purpose: the old railway station stood until 1972. 1957 changed on purpose with the plan of 1942. 2026 is what it was before the two datasets. 1975 and 2011 changed on
 // purpose: 1975 gained the houses dated by then and lost the assumed ones in their
 // place, 2011 lost the houses dated 2012-2023. Heights by storeys have their own check.
 // 1957, 1970 and 1975 changed again with the theatre of leisure.js, the only new house.
 // All six changed with research/after-1991: the forms of the opera house, the waterworks and
 // the pavilion by the lake, and the years of the houses corrected on 2026-12-30.
  // 1957 and 1970 changed on purpose with St Nicholas of the Merchant Court, which stood into the 1970s.
 // 1970, 1975 and 2011 changed once more with the vanished houses of gone.json: +3, +3 and +1.
 // 1957-2011 changed with parishes.js: the timber mosque, the only new rows.
 // And with the houses that got their own names, the waterworks at its real place among them.
 // 1957, 1970 and 1975 lost the assumed houses on the ground of the monuments (monuments20.js).
 // Once more with landmarks20.js: 3083, 12 and 23171 have forms of their own, the station
 // stands in 1957-1975.
 // Once more with survivors.js: 727 and 1615 have their years, 1813 is a temple by kind.
 // And with soviet20.js: 1480, 156 and 17167 have forms and heights of their own, 17167 is gone
 // from 2024, the summer cinema takes the place of four or five assumed houses in 1970 and 1975.
 // 1957 alone changed with the rows of the White Town by the plan of 1942: 138 assumed houses out, 102 in.
 // 1957 once more with oblupinskaya.js: the house of 1936 on the square, one house in.
 // 1970 and 1975 changed with after1960() of whitetown.js: the dated and the plausibly old houses of the White Town.
 // 1957, 1970 and 1975 changed with childhood.js: the gate of the park, «Луч» in the place of two
 // assumed houses, «Лотос», and two blocks on Tatishcheva dated by photographs of 1962.
 // 1970 and 1975 once more with savushkina.js: «Призыв» and «Дом природы» in the place of their contours.
 // 2011, 2023 and 2026 changed after research/satellite: the shell of the river station in the place of
 // the ice palace, the new Green mosque from 2022, the new cathedral of the convent in 2026.
 for(const [y,hash] of [[1957,'aa90bd71e1e420ae'],[1970,'c161379436cb63e3'],[1975,'da3a4a47c4fa7d50'],[2011,'feff5b24860b2dc7'],[2023,'f9a11c0ff7968dbe'],[2026,'86a6f066684e0742']])
  assert.equal(createHash('sha256').update(JSON.stringify(mapped.buildingsAt(y,D))).digest('hex').slice(0,16),hash,y+' has changed')
 const sited=new Set(blocks.sites.flatMap(s=>s[2])),listed=new Map(A.houses.map(a=>[a[0],a[3]]))
 const {temples}=load('dated'),{laterHouse}=load('childhood')
 const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]]),houses={}
 const {inside}=load('fortifications'),area=a=>Math.abs(pairs(a).reduce((s,[x,z],i,p)=>{const [X,Z]=p[(i+1)%p.length];return s+x*Z-X*z},0))/2
 // A point of the outline's own interior, to ask for the house at an address.
 const inner=a=>{
  const p=pairs(a),x=p.reduce((s,v)=>s+v[0],0)/p.length,z=p.reduce((s,v)=>s+v[1],0)/p.length
  return inside(x,z,p)?[x,z]:[]
 }
 // Shared area by samples of 1 m, enough for the limits of satellite.py.
 const common=(a,b)=>{
  const A=pairs(a),B=pairs(b),lo=k=>Math.max(Math.min(...A.map(v=>v[k])),Math.min(...B.map(v=>v[k]))),hi=k=>Math.min(Math.max(...A.map(v=>v[k])),Math.max(...B.map(v=>v[k])))
  let n=0
  for(let x=lo(0)+.5;x<hi(0);x++)for(let z=lo(1)+.5;z<hi(1);z++)if(inside(x,z,A)&&inside(x,z,B))n++
  return n
 }
 // The ground for hiding undated towers.
 const nik=new Set(load('nikolskayaLots').nikSites(2026,D).map(b=>b.key)),own0=i=>temples.get(i)?.from||listed.get(i)||([3618,16536,3673,3576].includes(i)&&1885)||nik.has(i),own=i=>own0(i)||D.b[i][1],towers=D.b.map((b,i)=>[heightOf(i,D),own(i)||built[i]]).filter(([h,y])=>h>=TOWER&&y)
 assert.deepEqual([towers.length,towers.filter(([,y])=>y>2007).length],[86,70])
 // 1985 lost one: the house on the ground of «Луч» comes after the cinema (childhood.js).
 // Two dated houses less in 1975-1991 and one in 2003-2010: «Призыв» and «Дом природы» have models (savushkina.js).
 let last=new Set()
 // One undated less in 2003-2011: the ice palace came after the shell of the river station (landmarks20.js).
 // One dated and up to three undated less: the four schools have models (schools.js).
 // 23 in 1975: the plausibly old outlines of the White Town, see part 2 (21, and 2 that a correction dates).
 for(const [y,n,m] of [[1975,23,10159],[1985,7429,10975],[1991,7981,11516],[2003,8685,13096],[2005,null],[2007,8843,14043],[2010,9067,14651]]){
  const all=buildingsAt(y,D),keys=new Set(all.map(b=>b.key)),places=all.filter(b=>b.kind==='place'||b.kind==='dated'),loose=places.filter(b=>b.kind==='place'),dated=places.filter(b=>b.kind==='dated')
  assert.equal(keys.size,all.length)
  if(m)assert.deepEqual([loose.length,dated.length],[n,m],String(y))
  assert(loose.every(b=>b.h<TOWER))
  houses[y]=all.length
  for(const b of loose)assert(classes[b.key]<=(y===1975?1985:y)&&!built[b.key]&&!sited.has(b.key),y+' '+b.key)
  for(const b of dated)assert(built[b.key]&&built[b.key]<=y&&b.h===heightOf(b.key,D),y+' '+b.key)
  // A house built later is absent. An old plan or a photograph may keep its place.
  for(const b of all)if(b.key>=0&&!own(b.key)&&built[b.key]>y)assert(b.style==='photo'||b.kind==='context'&&(onPhoto(b.key)||planMass(b.key,D)),y+' too early '+b.key)
  for(let i=0;i<D.b.length;i++)if(built[i]&&built[i]<=y&&!own(i)&&!sited.has(i)&&!A.skip.includes(i)&&free(i,y)&&!laterHouse(i,y))assert(keys.has(i),y+' missing '+i)
  for(const b of places){
   assert(!own(b.key),y+' '+b.key)
   assert.equal(b.a,footprint(D,b.key))
  }
  // A known year wins over the class, in both directions.
  for(const [i,from] of listed)assert.equal(keys.has(i),y>=from)
  for(let i=0;i<D.b.length;i++)if(D.b[i][1]>y&&!listed.has(i)&&!sited.has(i))assert(!keys.has(i),y+' too early '+i)
  const shown=new Set(places.map(b=>b.key))
  for(const i of last)assert(keys.has(i),i+' is gone by '+y)
  last=shown
  // No assumed mass and no neighbour under a new house.
  const at=occupied(places),grid=new Map()
  for(const b of all){
   const xs=b.a.filter((_,i)=>!(i%2)),zs=b.a.filter((_,i)=>i%2),e=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]
   if(b.key<0&&b.key!==-200000&&b.key!==-200001){
    const p=pairs(b.a),cx=p.reduce((s,v)=>s+v[0],0)/p.length,cz=p.reduce((s,v)=>s+v[1],0)/p.length
    // Shared walls are fine, so step off the outline.
    for(const [x,z] of [...p,[cx,cz]])assert(!at(x+(cx-x)*.01,z+(cz-z)*.01),y+' assumed '+b.key)
   }
   for(let i=Math.floor(e[0]/90);i<=e[2]/90;i++)for(let j=Math.floor(e[1]/90);j<=e[3]/90;j++){const k=i+' '+j;(grid.get(k)||grid.set(k,[]).get(k)).push([b,e])}
  }
  let pairsChecked=0
  for(const list of grid.values())for(const [b,e] of list)if(b.kind==='place'||b.kind==='dated')for(const [c,f] of list){
   if(b===c||(c.kind==='place'||c.kind==='dated')&&c.key<b.key||f[0]>=e[2]||f[2]<=e[0]||f[1]>=e[3]||f[3]<=e[1])continue
   const small=Math.min(area(b.a),area(c.a)),over=common(b.a,c.a)
   assert(over<=26||over<=.3*small,[y,b.key,c.key,c.kind,over.toFixed(1),small.toFixed(1)].join('/'));pairsChecked++
   if(c.key<0&&c.key!==-200000&&c.key!==-200001)assert(over<1,y+' '+b.key+' '+c.key)
  }
  assert(pairsChecked>100)
  // Clear of the axis of every open road and of the tracks.
  const roads=roadsAt(y,D).filter(r=>!r[1])
  for(const [w,,p] of roads)for(let i=0;i<p.length-2;i+=2){
   const n=Math.ceil(Math.hypot(p[i+2]-p[i],p[i+3]-p[i+1])/3)
   for(let j=0;j<=n;j++)assert(!at(p[i]+(p[i+2]-p[i])*j/n,p[i+1]+(p[i+3]-p[i+1])*j/n,w/4-.3),y+' house on a road')
  }
  for(const p of tracksAt(y))for(let i=0;i<p.length-2;i+=2){
   const n=Math.ceil(Math.hypot(p[i+2]-p[i],p[i+3]-p[i+1])/2)
   for(let j=0;j<=n;j++)assert(!at(p[i]+(p[i+2]-p[i])*j/n,p[i+1]+(p[i+3]-p[i+1])*j/n,3.6),y+' house on the rails')
  }
 }
 assert.deepEqual([1975,1985,2007].map(y=>houses[y]),[14589,22535,26654])
 const now=new Set(buildingsAt(2026,D).map(b=>b.key))
 assert(built.every((y,i)=>!y||now.has(i)||own(i)||i===3161||A.skip.includes(i)||laterHouse(i,2026)),'nothing dated is missing today')
 // What the house card says.
 let told=0
 for(const b of buildingsAt(2007,D).filter(b=>b.kind==='place'||b.kind==='dated').filter((b,i)=>i%40===0)){
  const [x,z]=inner(b.a);if(x===undefined)continue
  const r=houseNote(2007,D,x,z),y=built[b.key];assert.deepEqual([r.key,r.year.by,r.note],[b.key,y?'dataset':'satellite',y===BEFORE?'before':y?'dated':'place']);if(y)assert.equal(r.year.value,y);told++
  assert.equal(houseNote(2011,D,x,z).note,y===BEFORE?'before':y?'dated':'undated')
 }
 assert(told>300)
 for(const [i] of listed){const [x,z]=inner(D.b[i][2]);if(x!==undefined)assert.equal(houseNote(2007,D,x,z),null)}
 for(const [dir,line] of [['docs','how-old-is-this.house'],['docs/en','how-old-is-this.house']]){
  const app=read(dir+'/app.js').replace(/\\u([\da-f]{4})|\\x([\da-f]{2})/gi,(_,a,b)=>String.fromCharCode(parseInt(a||b,16)));assert(app.includes(line)&&app.includes('© DLR'),dir)
  // Ordinary houses carry no text.
  for(const extra of ['Год постройки: ','Год постройки дома неизвестен','Условный дом','Этажей','Квартир:'])assert(!app.includes(extra),extra)
 }
 // The register with an invented correction and a new field. Nothing here is a fact.
 {
  const example=json('register/example.json'),id=227,copy=x=>JSON.parse(JSON.stringify(x)),G={...F,schema:copy(F.schema),corrections:example}
  const wrong=x=>register.readCorrections({...G,corrections:{houses:x}}).wrong.join('\n')
  assert.match(register.readCorrections({...F,corrections:example}).wrong[0],/record 1 \(улица Епишина 38\), field "material" is not in schema\.json/)
  G.schema.fields.material={type:'enum',values:{brick:{ru:'кирпич',en:'brick'}},card:{ru:'Стены',en:'Walls'}}
  assert.deepEqual([register.checkSchema(G.schema),register.readCorrections(G).wrong],[[],[]])
  const [good]=example.houses,change=(k,v)=>{const h=copy(good);h.set[k]=v;return [h]},source='x'
  for(const [bad,text] of [[change('year',{value:1964}),/record 1 .*field "year" has no "source"/],[change('year',{value:1964,source}),/field "year" needs "checked"/],[change('status',{value:'construction',source}),/so "year" and "demolished" must wait/],[change('demolished',{value:1950,source}),/"demolished" is earlier than "year"/],[change('year',{value:'60s',source}),/field "year" must be a whole number or "<1917"/],[change('year',{value:3000,source}),/must be between 1550 and 2035, not 3000/],[change('material',{value:'straw',source}),/field "material" must be one of: brick/],[change('floors',{value:2,source,by:'me'}),/unknown key "by"/],[change('heritage',{value:'no',source}),/must be a link/],[change('yearText',{value:'1964',source}),/correct another field/],
   [[{...good,at:[48.5,46.1]}],/record 1 .*field "at" lies in no contour/],[[{...good,at:[46.3,48]}],/no contour/],[[{...good,at:0}],/field "at" must be/],[[good,good],/record 2 .*same house as an earlier record/],[[{...good,set:{}}],/field "set" is empty/],[[{at:good.at,set:good.set}],/field "address" is missing/]])assert.match(wrong(bad),text)
  assert.match(register.checkBase({...F,tsv:F.tsv.replace('Епишина','Епишинa')})[0],/edited by hand/)
  assert.match(register.checkSchema({fields:{a:{type:'colour'}}})[0],/field "a" has the type "colour"/)
  const {houses,more}=register.compile(G),R=load('register',houses),L=load('layers',houses),{house,addFields}=R,at=(y,i)=>L.buildingsAt(y,D).find(b=>b.key===i)
  assert.equal(built[id],1982)
  addFields(more)
  const h=house(id,D)
  assert.deepEqual(h.year,{state:'known',value:1964,by:'correction',source:'https://example.org/house-passport'})
  assert.deepEqual([h.material.value,h.material.source,h.architect.state],['brick','Invented for the tests','unknown'])
  // It counts in every year on the scale, the dataset only from 1975 on.
  assert.deepEqual([1957,1970,1975,2026].map(y=>!!at(y,id)),[false,true,true,true])
  assert.deepEqual([1970,1975,1985].map(y=>buildingsAt(y,D).some(b=>b.key===id)),[false,false,true])
  const [x,z]=inner(D.b[id][2]),note=L.houseNote(1975,D,x,z);assert.deepEqual([note.key,note.note,note.year.by],[id,'dated','correction'])
  // Our catalogue wins over a correction, a correction over OpenStreetMap, null over the dataset.
  const osm=D.b.findIndex((b,i)=>b[1]&&!own0(i)&&!A.skip.includes(i)),[old]=A.houses[0],other=load('register',{...houses,corrected:{[osm]:{year:['<1900','x']},[old]:{year:[2000,'x']},[id]:{year:[null,'x']}}}).yearOf
  assert.deepEqual([osm,old,id].map(i=>other(i,D)).map(r=>[r.state,r.value,r.by]),[['before',1900,'correction'],['known',A.houses[0][3],'project'],heightOf(id,D)<TOWER&&classes[id]<Infinity?['place',classes[id],'satellite']:['unknown',undefined,undefined]])
  // The life of a house: site, standing, gone. Nothing of it reaches the years before.
  const life=load('layers',{...houses,corrected:{[id]:{status:['construction','x','2026-12-29']},[id+1]:{}}}),torn=load('layers',{...houses,corrected:{[id]:{demolished:[2007,'x']}}})
  const show=(L,y)=>L.buildingsAt(y,D).find(b=>b.key===id)
  assert.deepEqual([1957,1975,1985,2007,2011,2023,2026].map(y=>show(life,y)?.kind||''),['','','','','','','site'])
  assert.deepEqual([1975,1985,2006,2007,2026].map(y=>show(torn,y)?.kind||''),['','dated','dated','',''])
  // Without the example everything comes from the base.
  const plain=load('register',bare);plain.addFields(ready.more)
  assert(!/жилой дом\t|\tбул\. Победы/i.test(ready.more.name))
  assert.deepEqual([plain.house(id,D).year.value,plain.house(id,D).floors],[1982,undefined])
  // What a correction cannot change here: these years and scenes have their own file.
  for(const [i,h] of register.readCorrections(F).found)assert(!h.set.year||!own0(i),'corrections.json: record ('+h.address+'), field "year" is already set in src/atlas.json, src/dated.js, src/register.js or src/nikolskayaLots.js, change it there')
 }
 storeyHeights(alone,register.storeys,bare,{temples,nik})
 recentChanges(register.readCorrections(F).found,{pin,buildingsAt,houses:{...ready.houses,monuments:[]}})
 // HOITH=extract.json.gz,extra.json.gz npm test also repeats the import.
 if(process.env.HOITH){
  const dir=fs.mkdtempSync(require('node:os').tmpdir()+'/register-')
  require('node:child_process').execFileSync('python3',['register/import.py',...process.env.HOITH.split(','),dir])
  for(const f of ['base.tsv','base.json'])assert.equal(read(dir+'/'+f),read('register/'+f),f+' differs after a new import')
  fs.rmSync(dir,{recursive:true})
 }
 console.log({satellite:houses,told})
}
// The protected houses of register/monuments.json: the data, the cards and their place in the old city.
if(part(1)){
 const {files,readBase,cards,number,compile}=await import('./register/register.mjs'),F=files(),{houses,license,geometry}=F.monuments,ofCatalogue=F.facts.houses
 const pin=createHash('sha256').update(JSON.stringify(D.b.map(b=>b[2]))).digest('hex').slice(0,16),base=new Map(readBase(F).map(r=>[+r.fid,r])),listed=new Map(A.houses.map(a=>[a[0],a])),ours=new Set([...listed.keys(),...A.skip])
 assert.deepEqual([geometry,license],[pin,'ODbL 1.0'])
 assert.equal(new Set(houses.map(h=>h.contour)).size,houses.length)
 const allowed=['contour','fid','year','from','why','date','name','nameEn','address','fact','factEn','source','yearSource','earlier','misnamed']
 for(const h of houses){
  const row=base.get(h.fid),say='monuments.json: contour '+h.contour
  assert(Object.keys(h).every(k=>allowed.includes(k)),say)
  assert(D.b[h.contour]&&!ours.has(h.contour),say+' is not free')
  assert(row?.contours.split(' ').some(m=>parseInt(m)===h.contour)&&row.heritage,say+' has another record')
  assert(Number.isInteger(h.year)&&h.year>=1700&&h.year<=2026,say)
  // A house with a name has a card: a name that says something, and an address. The date is
  // left out where it belongs to another house. A house without a name only has its year.
  assert(h.name?h.nameEn&&h.address&&(h.date||h.from===null)&&(h.fact||!F.notes.nameless.includes(h.name)):!h.date&&!h.fact&&!h.address,say)
  // The year is withheld, wholly or up to a date, only with a reason.
  assert.equal('from' in h,'why' in h,say);assert(!h.from||h.from>h.year,say)
  if(h.yearSource)assert.match(h.yearSource,/^https?:\/\/\S+$/,say)
 }
 for(const h of ofCatalogue)assert(listed.get(h.contour)?.[1]===h.id&&h.fact,'facts.json: contour '+h.contour)
 assert.equal(new Set(ofCatalogue.map(h=>h.id)).size,ofCatalogue.length)
 // A story has both languages and a source, and nothing in it is older than the house: a
 // house cannot appear later than what happened in it. `earlier` says why it is no mistake.
 for(const h of [...houses.filter(h=>h.fact||h.factEn||h.source),...ofCatalogue]){
  const say='contour '+h.contour+' ',start=h.year||listed.get(h.contour)[3],years=t=>[...t.matchAll(/(?<!\d)(1[5-9]\d\d|20\d\d)(?!\d)/g)].map(m=>+m[1])
  assert(h.fact&&h.factEn&&/[а-яё]/i.test(h.fact)&&!/[а-яё]/i.test(h.factEn),say+'needs its story in both languages')
  assert.match(h.source||'',/^https?:\/\/\S+$/,say+'has a story without a source')
  assert.deepEqual(new Set(years(h.fact)),new Set(years(h.factEn)),say+'has other years in English')
  const first=Math.min(...years(h.fact))
  assert.equal(first<start,!!h.earlier,say+'stands from '+start+', its story speaks of '+first)
 }
 const read=name=>JSON.parse(gunzipSync(fs.readFileSync(name))),ru=cards(F),en=cards(F,true),{inside,waterAt}=load('fortifications')
 assert.deepEqual([read('docs/data/monuments.bin'),read('docs/en/data/monuments.bin')],[ru,en],'run npm run build')
 assert.equal(Object.keys(ru.houses).length,houses.filter(h=>h.name).length)
 assert.equal(Object.keys(en.facts).length,ofCatalogue.length)
 const pairs=a=>a.flatMap((x,i)=>i%2?[]:[[x,a[i+1]]])
 for(const [id,row] of Object.entries(en.houses)){
  assert(/^\d{5,9}$/.test(id),id+' looks like a number of the catalogue')
  assert(!/[а-яё]/i.test(row.slice(3,7).join())&&/[а-яё]/i.test(ru.houses[id][3]),id)
  assert(inside(row[1],row[2],pairs(D.b[row[0]][2])),id)
 }
 // Without them the city is what it was. With them only assumed houses in their way are gone.
 const compiled=compile(F).houses,L=load('layers',compiled),R=load('register',compiled),bare=load('layers',{...compiled,monuments:[]}),{occupied,meet}=load('satellite'),{clash,filler}=load('whitetown')
 const year=new Map(houses.filter(h=>h.from!==null).map(h=>[h.contour,Math.max(h.year,h.from||0)]))
 for(const [i] of year)assert.equal(R.yearOf(i,D).by==='monument',!['project','correction','scene','photo'].includes(R.yearOf(i,D).by))
 const own=new Set([...year.keys()].filter(i=>R.yearOf(i,D).by==='monument')),counts={}
 for(const y of dates){
  const now=L.buildingsAt(y,D),was=bare.buildingsAt(y,D),keys=new Map(now.map(b=>[b.key,b])),old=new Set(was.map(b=>b.key)),mine=now.filter(b=>own.has(b.key)&&b.kind==='heritage')
  assert.equal(keys.size,now.length)
  // Before its year the plot may hold the assumed house of an old plan, as it did.
  for(const i of own)assert.equal(keys.get(i)?.kind==='heritage',y>=year.get(i)&&R.stageAt(i,y,D)!=='demolished',i+' in '+y)
  for(const b of now)assert(old.has(b.key)||b.kind==='heritage'&&own.has(b.key)||filler(b.key),y+' gained '+b.key)
  const gone=was.filter(b=>!keys.has(b.key))
  for(const b of gone)assert(own.has(b.key)||filler(b.key)||b.key<0&&mine.some(m=>(b.kind==='plan'?clash:meet)(b.a,m.a)),y+' lost '+b.key)
  counts[y]=[mine.filter(b=>!old.has(b.key)).length,gone.filter(b=>b.key<0).length]
  if(y>=1975)continue
  // Not in water, on the rails or in the roadway: 1 m of its edge may be covered.
  const at=occupied(mine),wet=waterAt(y,D)
  for(const b of mine)for(const [x,z] of pairs(b.a))assert(!wet(x,z),b.key+' in water in '+y)
  const along=(p,step,r,what)=>{for(let i=0;i<p.length-2;i+=2){const n=Math.ceil(Math.hypot(p[i+2]-p[i],p[i+3]-p[i+1])/step);for(let j=0;j<=n;j++){const hit=at(p[i]+(p[i+2]-p[i])*j/n,p[i+1]+(p[i+3]-p[i+1])*j/n,r);assert(!hit,hit?.key+' '+what+' in '+y)}}}
  for(const [w,,p,,name] of roadsAt(y,D))along(p,2,Math.max(.1,w*(y<1817?.31:.5)-1),'on '+name)
  for(const p of tracksAt(y))along(p,2,3,'on the rails')
  // A neighbour may share 26 m² or three tenths of the smaller one, as from 1975 on.
  for(const b of mine)for(const c of now){
   if(b===c||Math.abs(b.a[0]-c.a[0])>200||Math.abs(b.a[1]-c.a[1])>200||!meet(b.a,c.a))continue
   const [m,n]=[b,c].map(v=>pairs(v.a)),lo=k=>Math.max(Math.min(...m.map(v=>v[k])),Math.min(...n.map(v=>v[k]))),hi=k=>Math.min(Math.max(...m.map(v=>v[k])),Math.max(...n.map(v=>v[k])))
   let common=0;for(let x=lo(0)+.5;x<hi(0);x++)for(let z=lo(1)+.5;z<hi(1);z++)if(inside(x,z,m)&&inside(x,z,n))common++
   assert(c.key<0&&c.key>-600000&&c.key!==-200000&&c.key!==-200001?common<=1:common<=26,[y,b.key,c.key,common].join('/'))
  }
 }
 // No saved view of the old city looks into one of them.
 const {trail,angles,nikRoute}=load('volgaWalk'),{places}=load('cityLife'),{portraits}=load('portraits'),views=[]
 const add=(y,id,x,z,h,yaw,angle,d)=>{if(y<1975&&dates.includes(y))views.push([y,id,[x+Math.sin(yaw)*d*Math.cos(angle),Math.sin(angle)*d+h,z+Math.cos(yaw)*d*Math.cos(angle)],[x,h,z]])}
 for(const s of trail)for(const v of s.scenes)for(const a of angles(s,v))add(v.year,s.id,...a)
 for(const s of nikRoute)for(const v of s.scenes)for(const a of [v.focus,v.other])add(v.year,s.id,...a)
 for(const r of places)if(!r.outside)add(r.year,r.id,r.x,r.z,r.h,r.yaw,r.angle,r.d)
 for(const [id,p] of Object.entries(portraits))add(p.year,id,p.x,p.z,(p.y||0)+.985,p.yaw,.105,3.34)
 for(const s of stories)if(s.x!=null)add(s.y,s.id,s.x,s.z,s.h*.56,s.place==='Волга'?-2.13:s.id==='rail'?-1.84:.76,s.h>35?.25:.47,s.id==='wood'||s.id==='stone'?680:s.place==='Волга'?580:s.id==='rail'?131:311)
 const through=(lots,C,P)=>lots.filter(b=>{const p=pairs(b.a),n=Math.ceil(Math.hypot(C[0]-P[0],C[2]-P[2])*2)||1;for(let i=0;i<n*.93;i++){const [x,h,z]=C.map((c,k)=>c+(P[k]-c)*i/n);if(h<b.h+1.5&&inside(x,z,p))return true}})
 for(const [y,id,C,P] of views)for(const b of through(L.buildingsAt(y,D).filter(b=>own.has(b.key)),C,P))assert(through(bare.buildingsAt(y,D),C,P).some(c=>c.key<0),b.key+' hides '+id+' in '+y)
 // Nor into a house assumed on a block of the old plans.
 for(const [y,id,C,P] of views)if(y>=1777&&y<1926)assert.deepEqual(through(L.buildingsAt(y,D).filter(b=>b.kind==='plan'||filler(b.key)),C,P).map(b=>b.key),[],id+' in '+y)
 assert(views.length>200)
 console.log({monuments:houses.length,cards:compiled.cards.length,stories:houses.filter(h=>h.fact).length+ofCatalogue.length,withYear:own.size,views:views.length,counts:Object.fromEntries([1817,1858,1880,1896,1900,1912,1925].map(y=>[y,counts[y]]))})
}
{
 // The speed page drives the city from outside. These are the parts it holds on to.
 const page=read('docs/speed/index.html'),city=read('docs/index.html')
 assert.equal(page,read('src/speed.html'));assert(page.includes('content="noindex"'))
 for(const id of ['city','home'])assert(page.includes("'#"+id+"'")&&city.includes('id="'+id+'"'))
 assert(page.includes('[data-mode=walk]')&&city.includes('data-mode="walk"'))
 for(const part of ['openCity','data-city'])assert(page.includes(part)&&read('src/start.js').includes(part.replace('data-','')))
 assert(read('docs/app.js').includes('__THREE_DEVTOOLS__'),'the diagnosis gets the scene through it')
 const eras=load('stories').eras.map(e=>e[0]);for(const y of JSON.parse(page.match(/YEARS=(\[[\d,]+\])/)[1]))assert(eras.includes(y))
}
if(part(1)){
 // The Back button: layers only grow, a list below a card stays, closing goes under everything.
 const {step,LAYER:{city,mode,list,card,archive}}=load('steps')
 const same=(stack,want,push,go,next)=>assert.deepEqual(step(stack,want),{push,go,stack:next},stack+' > '+want)
 same([city],card,true,0,[city,card]);same([city,list],card,true,0,[city,list,card])
 same([city,list,card],card,false,0,[city,list,card]);same([city,list,card],list,false,-1,[city,list])
 same([city,list,card],city,false,-2,[city]);same([city,mode,card],mode,false,-1,[city,mode])
 same([card],city,false,0,[city]);same([city,card],archive,true,0,[city,card,archive])
 // A walk never begins inside a house, and there is room to look ahead wherever the map leads.
 const {walkStart}=load('walkStart'),{occupied}=load('satellite')
 for(const y of [1858,2026]){
  const lots=buildingsAt(y,D),at=occupied(lots)
  for(const b of lots.filter((_,i)=>i%Math.ceil(lots.length/25)===0)){
   const s=walkStart({x:b.a[0],z:b.a[1],yaw:0},lots)
   assert(!at(s.x,s.z,3)&&!at(s.x-Math.sin(s.yaw)*4,s.z-Math.cos(s.yaw)*4,3),y+' '+b.key)
  }
 }
 // Only settle() may write entries of the city's history. The archive link cleans its own address.
 assert.equal(read('src/app.js').match(/history\.(push|replace)State/g).length,3)
}

if(part(4)){
 const {readViewHash,viewHash}=load('viewLink')
 const {trail,angles,nikRoute}=load('volgaWalk')
 const id='nik-1912-seven',link=(camera,opts)=>viewHash(id,camera,opts)
 const verify=(r,v,opts={})=>{
  const hash=viewHash(r,v,opts),got=readViewHash('#'+hash)
  assert.equal(got.id,r)
  assert(got.view,hash)
  for(const k of ['x','z','h','d','yaw','angle'])assert(Math.abs(got.view[k]-v[k])<.001,hash+' '+k)
  assert.equal(viewHash(r,got.view,got),hash)
  assert.deepEqual(readViewHash(encodeURIComponent(hash)),got)
  return got
 }
 for(const s of [...trail,...nikRoute])for(const entry of s.scenes){
  const pair=entry.other?[entry.focus,entry.other]:angles(s,entry)
  pair.forEach(([x,z,h,yaw,angle,d],i)=>{
   const key=(entry.other?'nik-':'walk-')+entry.year+'-'+s.id
   const got=verify(key,{x,z,h,yaw,angle,d},{locked:true,walkAngle:i})
   assert(got.locked&&got.walkAngle===i)
  })
 }
 const v={x:125,z:-321,h:0,yaw:0,angle:1.57078,d:170,map:true,walk:false}
 assert.deepEqual(verify('address-1912-125.-321.0',v).view,v)
 const w={...v,x:7799,z:-7800,d:0,map:false,walk:true,angle:-.114,yaw:Math.PI}
 assert(verify('house-3010032002-1912',w).view.walk)
 assert.equal(verify('walk-1912-bank',{...v,map:false,angle:0},{lens:{key:'1912-bank'}}).lens,'1912-bank')
 assert.equal(readViewHash(link({...v,yaw:Math.PI*200})).view.yaw,0)
 assert.equal(readViewHash('#'+id).id,id)
 for(const bad of ['%','<script>','%00','?','a'.repeat(999)])assert.equal(readViewHash('#'+bad).id,'')
 for(const bad of ['m,0,0,0,0,NaN,1','m,0,0,0,0,1,1e9','m,0,0,0,0,1,-1','f,0,0,0,0,0,0','w,0,0,0,0,1,100','m,0,0,0,0,2,12','m,7801,0,0,0,1,12','x,0,0,0,0,0,1','m,,,0,0,0,171','m,0,0,0,0,0,2,9','m,0,0,0,0,0,2,1,<x>']){
  const got=readViewHash('#'+id+'~'+bad)
  assert(got.view===null&&got.id===id)
 }
 assert.equal(link({...v,d:Infinity}),id)
}

if(part(4)){
 const {historyPlaces,historyPlace,placeForKey,addressPlace,archivePlace}=load('placeHistory')
 const {trail,nikRoute}=load('volgaWalk'),mini=json('src/small.json'),photos=new Set()
 assert.equal(new Set(historyPlaces.map(p=>p.id)).size,historyPlaces.length)
 assert.equal(historyPlaces.filter(p=>p.house).length,A.houses.length)
 for(const p of historyPlaces){
  assert(p.name&&Number.isFinite(p.x)&&Number.isFinite(p.z),p.id)
  assert.equal(historyPlace(p.id),p)
  assert.equal(addressPlace(D,p.x,p.z),p,p.id)
  if(p.key!=null)assert(D.b[p.key]&&placeForKey(p.key)===p,p.id)
  assert.deepEqual(p.years,[...new Set(p.years)].sort((a,b)=>a-b))
  assert.equal(p.years.at(-1),2026)
  for(const date of [...p.scenes,...p.people,...p.events,...p.stories])assert(p.years.includes(date.year??date.y),p.id)
  for(const id of p.refs){
   assert(ids.has(id)&&mini[id],p.id+' '+id)
   if(archivePlace(id)){assert(archivePlace(id).refs.includes(id));photos.add(id)}
  }
 }
 for(const s of trail)assert.equal(historyPlace('walk-'+s.id).walk.id,s.id)
 for(const s of nikRoute)assert.equal(historyPlace('nik-'+s.id).nik.id,s.id)
 for(const [key,code] of A.houses)assert.equal(historyPlace('house-'+code).house[0],key)
 const corner=historyPlace('nik-seven'),theatre=historyPlace('walk-bank')
 assert.equal(theatre,historyPlace('nik-grigoriev'))
 assert.equal(theatre,historyPlace('house-3010032002'))
 assert.equal(theatre,placeForKey(3890))
 assert(theatre.years.includes(1991)&&theatre.people.some(p=>p.id==='gaidai'))
 assert.equal(corner,placeForKey(29685))
 assert(corner.years.includes(2015)&&mini['nik-view0'][4]==='2015'&&mini['nik-view0'][3])
 for(const address of ['Никольская 13','Адмиралтейская 25','семь окон','seven windows'])assert(corner.aliases.includes(address))
 for(const ref of ['pv196701','nik-view0'])assert.equal(archivePlace(ref),corner)
 assert.equal(archivePlace('8c94fb0f78'),undefined) // General plan, multiple sites
 for(const x of [128,130])assert.equal(addressPlace(D,x,-248),corner)
 assert.equal(addressPlace(D,4,-366),theatre) // Address in a courtyard
 assert.equal(addressPlace(D,-61,-415),undefined) // Different outline with the same street number
 assert.equal(addressPlace(D,56,-372),undefined)
 assert.equal(addressPlace(D,20000,20000),undefined)
 console.log({historyPlaces:historyPlaces.length,archiveLinks:photos.size})
}

if(part(4)){
 const {pickPlan,pickCity}=load('pickLot'),T=require('three')
 // Faces without area are not drawn, so the ends of the houses count only the drawn ones.
 {
  const {Batch}=load('model'),b=new Batch(),ends=[]
  b.quad([0,0,0],[1,0,0],[1,0,1],[0,0,1],0xffffff);ends.push(b.n)
  b.tri([5,0,5],[5,0,5],[6,0,5],0xffffff);b.tri([5,0,5],[6,0,5],[6,0,6],0xffffff);ends.push(b.n)
  assert.equal(b.mesh(undefined,ends).geometry.index.count,9);assert.deepEqual(ends,[2,3])
 }
 const a=[-3,-3,3,-3,3,3,-3,3],lot={key:0,a,h:6},rear={key:8,a,h:6},unknown={key:-1,a,h:6}
 const plan=(x,z,top)=>pickPlan([rear,top],x,z,k=>k===0?[[-1,-1,1,-1,1,1,-1,1]]:[],()=>true)
 assert.equal(plan(0,0,lot),rear) // Courtyard
 assert.equal(plan(2,0,lot),lot)
 assert.equal(plan(2,0,unknown),null)
 assert.equal(plan(4,4,lot),null)
 const camera=new T.PerspectiveCamera(48,1,.25,500)
 camera.setViewOffset(620,720,-460,0,1080,720)
 const mesh=(z,lot)=>{
  const m=new T.Mesh(new T.BoxGeometry(6,6,6))
  m.position.set(0,3,z);m.updateMatrixWorld()
  return {m,lot}
 }
 const back=mesh(-18,rear),front=mesh(0,lot)
 const pick=(grid,extras=[])=>pickCity(grid,extras,camera,2*770/1080-1,0)
 camera.position.set(0,3,21);camera.lookAt(0,3,0);camera.updateMatrixWorld()
 assert.equal(pick([back,front]),lot)
 assert.equal(pick([front,back]),lot)
 assert.equal(pick([back,mesh(0,unknown)]),null)
 assert.equal(pick([back,mesh(0,null)]),null)
 front.m.visible=false
 assert.equal(pick([back,front]),rear)
 // The batch of the lost churches knows them by their outlines, the rest of it is a wall.
 const parish={key:-790000,a,h:6,site:'site-green'}
 assert.equal(pick([back,{...mesh(0),lot:undefined,sites:[parish]}]),parish)
 assert.equal(pick([back,{...mesh(0),lot:undefined,sites:[]}]),null)
 assert.equal(pick([back],[lot]),lot) // Station facade
 camera.position.set(0,30,0);camera.lookAt(0,0,0);camera.updateMatrixWorld()
 assert.equal(pick([],[lot]),lot) // Roof
 front.m.visible=true
 // Two lots in a batch. Hit the upper face (triangles 4 and 5).
 front.arr=[[rear],[lot]];front.ends=new Uint32Array([4,12])
 assert.equal(pick([front]),lot)
 assert.equal(pickCity([front],[],camera,0,0),null) // Outside the shifted view
}
if(part(4)){
 const {archive,names}=JSON.parse(gunzipSync(fs.readFileSync('docs/data/search.bin')))
 const translations=json('locales/catalog.en.json')
 assert.deepEqual(archive.map(([id,ru,en])=>[id,ru[0],en[0]]),library.map(r=>[r.id,r.title,translations[r.id].title]))
 const {makeIndex,queryOf,findRows,addressList,findAddresses}=load('search')
 const {historyPlaces}=load('placeHistory'),add=makeIndex(names)
 const index=historyPlaces.map(p=>add(p.id,[p.name,p.address,...p.aliases]))
 for(const term of ['Гурболиковых','Семь окон','Никольская, 13','Адмиралтейская 25','13 Nikolskaya St','Gurbolikov House']){
  assert.equal(findRows(index,queryOf(term),true)[0]?.item,'nik-seven',term)
 }
 assert(!findRows(index,queryOf('Никольская, 25'),true).some(r=>r.item==='nik-seven'))
 const tram=load('railway').fleet.map(r=>add(r.id,[r.name]))
 for(const word of ['КТМ-1','KTM-1'])assert.equal(findRows(tram,queryOf(word),true)[0]?.item,'ktm1')
 const map=addressList(D,false)
 assert.equal(map.length,D.n.length+D.s.length+D.a.length)
 for(const name of ['Никольская, 13','Admiralteyskaya 25'])assert(findAddresses(map,queryOf(name)).some(([,x,z])=>x===128&&z===-248))
 // Every former name leads to a real house on a street that exists today, in both languages.
 const {formerStreets,findFormer}=load('search'),formerNames=json('src/formerNames.json').streets
 for(const en of [false,true]){
  const old=formerStreets(D,en),doors=new Set(addressList(D,en).map(r=>r.slice(0,3).join('|')))
  assert.equal(old.length,Object.values(formerNames).flat().length)
  for(const r of old){
   assert(doors.has(r.door.join('|')),r.name)
   assert(!r.from||!r.to||r.from<r.to,r.name)
   assert(r.from||r.to,r.name)
   assert(findFormer(old,queryOf(r.name)).includes(r),r.name)
  }
  assert.equal(findFormer(old,queryOf('ул. Халтурина')).length,1)
  assert.equal(findFormer(old,queryOf('Братская, 10')).length,0)
 }
 assert(!findAddresses(map,queryOf('Никольская, 25')).some(([,x,z])=>x===128&&z===-248))
}
if(part(4)){
 const {makeBook,contains}=load('addressBook'),{addressList}=load('search')
 const ru=addressList(D,false),en=addressList(D,true)
 const a=makeBook(D,ru),b=makeBook(D,en)
 let matched=0
 for(const [name,x,z] of ru){
  const spot=a.at(x,z,name)
  assert.equal(spot,a.read(spot.id))
  const other=b.read(spot.id)
  assert(other&&other.x===x&&other.z===z&&other.key===spot.key,spot.id)
  if(spot.key!=null){assert(contains(spot.key,D,x,z));matched++}
 }
 assert(matched>0)
 for(const i of [0,3890,29685,D.b.length-1]){
  const spot=a.parcel(i)
  assert.equal(a.read(spot.id).key,i)
  assert.equal(b.read(spot.id).key,i)
 }
 for(const id of ['address-0.0.-1','address-0.0.1_extra','parcel--2','parcel-NaN','parcel-'+D.b.length])assert.equal(a.read(id),undefined)
 console.log({mapEntries:ru.length,matched})
}
if(part(4)){
 const loadCards=path=>JSON.parse(gunzipSync(fs.readFileSync(path+'/data/monuments.bin')))
 const {names}=JSON.parse(gunzipSync(fs.readFileSync('docs/data/search.bin')))
 const {makeIndex,queryOf,findRows}=load('search')
 for(const path of ['docs','docs/en']){
  const {historyPlaces,addMonument,historyPlace,placeForKey}=load('placeHistory')
  const {houses,facts}=loadCards(path),before=historyPlaces.length
  for(const [id,[key,x,z,name,date,street,fact]] of Object.entries(houses)){
   const card={id,key,x,z,name,date,street,fact}
   const spot=addMonument(card)
   assert.equal(spot,historyPlace('house-'+id))
   assert.equal(spot,placeForKey(key))
   assert.equal(spot,addMonument(card))
   assert(spot.aliases.includes(name))
   assert(spot.card.fact===fact)
  }
  for(const id of Object.keys(facts))assert(historyPlace('house-'+id).house)
  const bank=historyPlace('nik-azov')
  assert.equal(bank,placeForKey(1848))
  assert.equal(bank,placeForKey(1856))
  assert.equal(historyPlaces.length,before+Object.keys(houses).length-1)
  const add=makeIndex(names),index=historyPlaces.map(p=>add(p.id,[p.name,...p.aliases]))
  for(const q of ['Октябрь','Oktyabr'])assert(findRows(index,queryOf(q)).some(r=>r.item==='house-185236'))
  console.log({path,sitesWithRegister:historyPlaces.length})
 }
}
if(part(4)){
 // The register point is in the east hall. The foyer and the doors on the
 // northwest corner must pick the same house on both maps.
 const {cinemaBlock,cinemaForm,cinemaKey}=load('cinemaSite'),{cinemaModel}=load('oktyabr')
 const {pickPlan,pickCity}=load('pickLot'),{PerspectiveCamera}=require('three')
 const {cinemaHistory}=load('cinemaHistory')
 assert.equal(cinemaModel(1908),null)
 const before=buildingsAt(1908,D)
 assert.equal(cinemaBlock(before,1908),before)
 assert(!before.some(b=>b.key===cinemaKey))
 const shapes=new Map()
 for(const [year,shape] of [[1909,'modern'],[1954,'modern'],[1955,'portico'],[1972,'portico'],[1973,'garden'],[1985,'garden'],[2026,'garden']]){
  assert.equal(cinemaForm(year),shape)
  const lots=cinemaBlock(buildingsAt(year,D),year),block=lots.filter(b=>b.key===cinemaKey)
  assert.equal(block.length,1)
  assert(!lots.some(b=>[1816,1817,1823,1826,-204,-215,-200746].includes(b.key)))
  for(const [x,z] of [[693,-30],[711,-23],[737,-14],[770.5,-4.5]])
   assert.equal(pickPlan(lots,x,z,()=>[],()=>true)?.key,cinemaKey,year+' at '+x+','+z)
  const g=cinemaModel(year)
  assert(g.p.length===g.c.length&&g.p.length%9===0&&g.p.every(Number.isFinite)&&g.c.every(Number.isFinite))
  assert(g.p.length/9<6000)
  const m=g.mesh(),camera=new PerspectiveCamera(48,1,.52,260)
  camera.position.set(679.3,6.17,-69.5);camera.lookAt(705.5,8.6,-33);camera.updateMatrixWorld()
  assert.equal(pickCity([{m,lot:block[0]}],[],camera,0,0)?.key,cinemaKey,year+' from the crossroads')
  m.geometry.dispose()
  shapes.set(shape,g.p.length)
  assert(cinemaHistory(year).sources.some(([url])=>url.startsWith('https://pastvu.com/p/')))
 }
 assert.equal(new Set(shapes.values()).size,3)
}
if(part(3)){
 // Each game has a story to open it from and a file of its own in both languages.
 const {games,gameOf}=load('games'),{bazaar,nogai,plain}=load('bazaar')
 const files=fs.readdirSync('src/games').filter(f=>!['shell.js','stage.js'].includes(f)).sort()
 assert.deepEqual(files,Object.keys(games).map(id=>id+'.js').sort())
 for(const [id,game] of Object.entries(games)){
  assert(stories.some(s=>s.id===game.story)&&still.has(game.story)&&game.button,id)
  assert.equal(gameOf(game.story),id)
 }
 for(const [id,place] of [['alchiki',bazaar],['falconry',nogai],['coins',plain]]){const s=stories.find(s=>s.id===id);assert.deepEqual([s.x,s.z],place)}
 for(const root of ['docs/','docs/en/']){
  assert.deepEqual(fs.readdirSync(root+'games').sort(),files)
  const stamp=createHash('sha256');for(const f of files)stamp.update(fs.readFileSync(root+'games/'+f))
  const app=read(root+'app.js')
  assert(app.includes('"'+stamp.digest('hex').slice(0,12)+'"'),root+' asks for another build of the games')
  assert(!app.includes('data-again'),'the games are fetched on demand')
 }
 for(const f of files)assert(!/[А-Яа-яЁё]/.test(read('docs/en/games/'+f)),f+' is not fully in English')
 // Every game ends by themselves, and ten hits out of ten bring three more torpedoes.
 globalThis.document??={baseURI:'file:///nowhere/',createElement:()=>({})}
 const media=globalThis.matchMedia;globalThis.matchMedia??=()=>({matches:true})
 const run=(id,act)=>{
  let end=null;const ui={stage:{h:844,w:390},calm:true,count(){},tip(){},buzz(){},finish(...a){end=a}}
  const game=load('games/'+id).play(ui);game.start()
  for(let i=0;i<60*400&&!end;i++){act(game);game.step(1/60)}
  assert(end,id+' never ends');return end
 }
 const lost=run('alchiki',g=>g.key('Enter'));assert(lost[0]>0&&lost[0]<=lost[1]&&lost[1]===21)
 // Two knocked out at once give another throw from where the bat fell, and it costs no bat.
 let kept=0,was=null;run('alchiki',g=>{const now=g.look();if(now.again&&now.phase==='aim'&&!was?.again){assert(now.left===was.left&&now.score>=2);kept++}was=now;g.key('Enter')});assert(kept>0)
 const blind=run('boy',g=>g.key(' '));assert(blind[0]<=10&&blind[1]===10)
 const sharp=run('boy',g=>{
  const {phase,pan,fleet,run}=g.look();if(phase!=='aim')return
  const at=fleet.filter(s=>!s.sink).map(s=>s.x+s.v*run).find(x=>Math.abs(x)<1.1)
  if(at===undefined)return
  Math.abs(at-pan)<.05?g.key(' '):g.key(at<pan?'ArrowLeft':'ArrowRight')
 })
 assert.deepEqual(sharp.slice(0,2),[13,13])
 // A finger of ordinary speed catches most of the birds, an idle one hardly any.
 let to={x:0,y:3.6}
 const chase=run('falcon',g=>{
  const b=g.look().birds.find(b=>b.state==='free');if(!b)return
  const dx=b.x-to.x,dy=b.y-to.y,k=Math.min(1,5/60/(Math.hypot(dx,dy)||1));to={x:to.x+dx*k,y:to.y+dy*k};g.steer(to.x,to.y)
 })
 assert(chase[1]===24&&chase[0]>=18,'the falcon catches '+chase[0])
 assert(run('falcon',()=>{})[0]<12)
 // A tap at the ring takes everything, taps at random miss a lot, and nothing comes by itself.
 const ahead=g=>{const {next,speed}=g.look();return next&&[next.side,-next.z/speed]}
 const neat=run('ride',g=>{const n=ahead(g);if(n&&n[1]<.26)g.lean(n[0])});assert.deepEqual(neat.slice(0,2),[24,24])
 let beats=0;const wild=run('ride',g=>{if(++beats%50===0)g.lean(beats%100?1:-1)});assert(wild[0]<18,'random taps take '+wild[0])
 assert.equal(run('ride',()=>{})[0],0)
 // Chunki: steering around what is on the ice wins, a rider who does not push still sees the end.
 const racer=every=>{let t=0,side=1;return g=>{
  const {me,blocks,clock}=g.look();if(clock<t)return
  const b=blocks.find(b=>b.s>me.s-.5&&b.s<me.s+9),to=b?b.x+(b.x>0?-1:1)*(b.r+.9):0,off=to-me.x-me.vx*.5
  side=off>.4?-1:off<-.4?1:-side;g.push(side);t=clock+every
 }}
 const race=run('chunki',racer(.24));assert(race[2]==='Первое место'&&race[3]>150&&race[3]<400,'chunki '+race)
 assert.deepEqual(run('chunki',()=>{}).slice(2),['Четвёртое место',0])
 // Skates: twelve friends can be gathered in a minute, and nobody comes by himself.
 const chain=run('skates',g=>{
  const {me,loose,crowd}=g.look(),far=o=>Math.hypot(o.x-me.x,o.z-me.z),f=loose.filter(f=>!f.shy).sort((a,b)=>far(a)-far(b))[0],c=crowd.find(c=>far(c)<2.6)
  if(c)g.go(me.x*4-c.x*3,me.z*4-c.z*3);else if(f)g.go(f.x,f.z)
 });assert(chain[0]>=9&&chain[1]===12,'skates '+chain)
 // The ice of a winter story lies on real water around the spot of the story.
 {
  const {winters}=load('winter'),{watersAt}=load('fortifications'),{inside}=load('pickLot')
  for(const [id,{at}] of Object.entries(winters)){
   const s=stories.find(s=>s.id===id);assert.deepEqual([s.x,s.z],at)
   assert.equal(watersAt(s.y,D).filter(w=>inside(w.rings[0],...at)).length,1,id+' is not on the water')
  }
 }
 globalThis.matchMedia=media
 // The window of a game: loading may fail or be left, and only one game is open.
 const {gameRoom}=load('games')
 let failed=0;const room=gameRoom({icon(){},changed(){},failed(){failed++}})
 await room.start('nothing');assert(!failed&&!room.on)
 await room.start('alchiki');assert(failed===1&&!room.on)
 const late=room.start('alchiki');room.leave();await late;assert(failed===1&&!room.on)
}
