// Writes the names of stories, people and places for /stats/, where visits only carry their ids.
import {readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {buildSync} from 'esbuild'
const entry="export {stories} from './stories';export {places,groups} from './cityLife';export {historyPlaces} from './placeHistory';export {trail,nikRoute} from './volgaWalk';export {fleet} from './railway';export {games} from './games';export {plates} from './plateViews'"
const code=buildSync({stdin:{contents:entry,resolveDir:'src'},bundle:true,write:false,platform:'node',format:'cjs'}).outputFiles[0].text
const m={exports:{}};Function('module','exports',code)(m,m.exports)
const {stories,places,groups,historyPlaces,trail,nikRoute,fleet,games,plates}=m.exports,json=f=>JSON.parse(readFileSync(f,'utf8')),names={}
const add=(rows,id,name)=>rows.forEach(r=>{names[id(r)]=name(r)})
add(stories,s=>'o:'+s.id,s=>s.title+', '+s.y)
add(json('src/chronicle.json'),e=>'o:event-'+e.id,e=>e.title+', '+e.year)
add(groups,g=>'o:life-'+g.id,g=>'Список: '+g.title)
add(places,p=>'o:life-'+p.id,p=>p.title)
add(historyPlaces,p=>'o:spot-'+p.id,p=>p.name)
add(trail,s=>'o:walk-'+s.id,s=>'Прогулка: '+s.name)
add(nikRoute,s=>'o:nik-'+s.id,s=>'Никольская: '+s.name)
add(plates,p=>'o:plate-'+p.key,p=>'Старый снимок в городе: '+p.key)
add(fleet,r=>'o:ride-'+r.id,r=>'Поездка: '+r.name+(r.number?' № '+r.number:''))
add(Object.entries(games),([id])=>'o:game-'+id,([,g])=>stories.find(s=>s.id===g.story).title)
add(json('catalog.json'),r=>'r:'+r.id,r=>r.title)
add(json('src/nansen/guide.json'),s=>'n:'+s.n,s=>s.ru[0])
writeFileSync(join(process.argv[2],'stats/names.json'),JSON.stringify(names))
