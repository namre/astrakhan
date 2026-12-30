// What the model stands on, district by district, for every year of the scale.
// `node research/coverage.mjs` rewrites the tables in COVERAGE.md between the marks,
// `--check` only compares. Run it after a change of houses, plans or years.
//   dated    the house itself has a year from a source, or is traced on a plan or photograph
//   block    a source says that the place was built up, the house is assumed
//   assumed  neither: density and place are ours
//   hidden   the register dates a surviving house by that year, the model does not show it
import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
import {districts,districtAt} from './check.mjs'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const require=createRequire(import.meta.url),{buildSync}=require('esbuild')
function load(entry){
 const code=buildSync({entryPoints:['src/'+entry+'.js'],bundle:true,write:false,platform:'node',format:'cjs'}).outputFiles[0].text,m={exports:{}}
 Function('module','exports','require',code)(m,m.exports,require)
 return m.exports
}
const {buildingsAt,roadsAt}=load('layers'),{yearOf}=load('register'),{eras,stories}=load('stories'),{PLANT}=load('city1942')
const files=fs.readdirSync('docs/data').filter(f=>/^geo\d+\.bin$/.test(f)).sort((a,b)=>+a.slice(3,-4)-b.slice(3,-4))
const D=JSON.parse(gunzipSync(Buffer.concat(files.map(f=>fs.readFileSync('docs/data/'+f)))))
const years=eras.map(e=>e[0]),today=years.at(-1)
const centre=a=>{let x=0,z=0;for(let i=0;i<a.length;i+=2){x+=a[i];z+=a[i+1]}return [2*x/a.length,2*z/a.length]}
const home=D.b.map(b=>districtAt(...centre(b[2])))
export function levelOf(b,year){
 if(b.key<0){
  if(b.kind==='church')return 'dated'
  if(b.kind==='timber')return 'assumed'
  if(b.key<=PLANT&&b.key>PLANT-100000)return 'dated'
  // The small ranges at the ends of Nikolskaya in 1852-1896 are typological.
  return b.key<=-600002&&b.key>-800000&&b.key!==-600008&&b.key!==-600009?'assumed':'block'
 }
 if(year===today||b.style==='photo')return 'dated'
 const {state,value}=yearOf(b.key,D)
 return state==='scene'||(state==='known'||state==='before')&&value<=year?'dated':'block'
}
export function coverage(){
 const rows=Object.fromEntries(districts.map(d=>[d.id,years.map(()=>({dated:0,block:0,assumed:0,hidden:0,roads:0,stories:0}))]))
 years.forEach((year,n)=>{
  const roads=roadsAt(year,D),shown=new Set()
  for(const b of buildingsAt(year,D,roads)){
   shown.add(b.key)
   const d=b.key>=0?home[b.key]:districtAt(...centre(b.a))
   if(d&&b.kind!=='site')rows[d][n][levelOf(b,year)]++
  }
  D.b.forEach((_,i)=>{
   const {state,value}=yearOf(i,D)
   if(home[i]&&!shown.has(i)&&(state==='known'||state==='before')&&value<=year)rows[home[i]][n].hidden++
  })
  for(const [,,p] of roads)for(let i=2;i<p.length;i+=2){
   const d=districtAt((p[i-2]+p[i])/2,(p[i-1]+p[i+1])/2)
   if(d)rows[d][n].roads+=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1])/1000
  }
  for(const s of stories)if(s.y===year){const d=districtAt(s.x,s.z);if(d)rows[d][n].stories++}
 })
 return rows
}
// Years between which plans show the district built up, looked at by eye on 30.12.2026
// in docs/img: c692391692 (1777), 768fc5b76b (1820), a403a67366 (1871). The village on
// the island is on the plan of 1871 and not on that of 1896. The plan of 1744 also shows
// houses beyond the walls, but it was not laid over the map.
export const settled={kosa:[1777],isady:[1777],makhalla:[1777],kriusha:[1777],'za-kutumom':[1777],vokzal:[1777],yug:[1777],sever:[1820],'za-tsarevom':[1820],forpost:[1820],island:[1871,1895]}
const FEW=10
const seen=(d,year)=>{
 const [from,to=today-1]=settled[d]||[Infinity],y=year===1817?1820:year
 return y>=from&&y<=to
}
export function signOf(d,year,c){
 // Walls, gates and churches of the kremlin have their own models, not in the count.
 if(d==='kremlin'&&year<today)return year<1582?'○':'◐'
 const all=c.dated+c.block+c.assumed
 if(all<FEW&&seen(d,year)||c.hidden>Math.max(all,FEW))return '✕'
 if(all<FEW&&year<today)return '·'
 if(c.assumed>all/2)return '○'
 return c.dated>=all*2/3?'●':'◐'
}
const line=a=>'| '+a.join(' | ')+' |'
const table=(rows,cell)=>[line(['Район',...years]),line(['---',...years.map(()=>':-:')]),...districts.map(d=>line([d.name,...years.map((y,n)=>cell(d.id,y,rows[d.id][n]))]))].join('\n')
export function tables(rows=coverage()){
 const scenes=Object.fromEntries(districts.map(d=>[d.id,stories.filter(s=>districtAt(s.x,s.z)===d.id).length]))
 const old=Object.fromEntries(districts.map(d=>[d.id,D.b.filter((_,i)=>{const {state,value}=yearOf(i,D);return home[i]===d.id&&(state==='known'||state==='before')&&value<=1917}).length]))
 return {
  signs:table(rows,signOf),
  counts:table(rows,(d,y,c)=>{const all=c.dated+c.block+c.assumed;return all?all+' / '+c.dated:'·'}),
  hidden:[line(['Район','Домов до 1917 года в реестре','Показано в 1912','Не показано в 1925','Не показано в 1942','Историй на карте']),line(['---','--:','--:','--:','--:','--:']),...districts.map(d=>{const at=y=>rows[d.id][years.indexOf(y)],n=at(1912);return line([d.name,old[d.id],n.dated+n.block+n.assumed,at(1925).hidden,at(1942).hidden,scenes[d.id]])})].join('\n')
 }
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const file='research/COVERAGE.md',before=fs.readFileSync(file,'utf8')
 let text=before
 for(const [name,body] of Object.entries(tables())){
  const mark=new RegExp('(<!-- '+name+' -->\\n)[^]*?(<!-- /'+name+' -->)')
  if(!mark.test(text))throw Error('В COVERAGE.md нет меток '+name)
  text=text.replace(mark,(_,a,b)=>a+'\n'+body+'\n\n'+b)
 }
 if(process.argv.includes('--check')){
  if(text!==before){console.error('Таблицы устарели: node research/coverage.mjs');process.exit(1)}
 }else fs.writeFileSync(file,text)
 console.log('Таблицы '+(text===before?'не изменились':'обновлены'))
}
