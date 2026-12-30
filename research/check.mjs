// Findings of research/*/finds.json against the format of README.md.
// `node research/check.mjs` checks all, `node research/check.mjs volga` one folder.
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
const dir=fileURLToPath(new URL('.',import.meta.url))
const json=f=>JSON.parse(fs.readFileSync(dir+f,'utf8'))
export const {districts}=json('districts.json')
const known=new Set(districts.map(d=>d.id))
export const local=([lon,lat])=>[(lon-48.031)*76879.9,(46.35-lat)*111160.1]
export function districtAt(x,z){
 return districts.find(({ring})=>{
  let odd=false
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   const [a,b]=ring[i],[c,d]=ring[j]
   if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)odd=!odd
  }
  return odd
 })?.id
}
const precision=['house','street','district','city'],trust=['proven','single','disputed','guess'],use=['free','permission','link'],site=['new','fixes','present']
const text=v=>typeof v==='string'&&v.trim()!=='',link=v=>/^https?:\/\/\S+$/.test(v||''),day=v=>/^20\d\d-\d\d-\d\d$/.test(v||'')
const year=v=>Number.isInteger(v)&&v>=1500&&v<=2035
const fields=['id','title','place','from','to','when','change','sources','trust','images','site','contour','note']
export function problems(f,folder){
 const bad=[],need=(ok,say)=>{if(!ok)bad.push(say)}
 for(const k in f)need(fields.includes(k),'лишнее поле '+k)
 need(new RegExp('^'+folder+'-[a-z0-9-]+$').test(f.id),'id: латиница, цифры и дефис, начинается с «'+folder+'-»')
 need(text(f.title),'title пуст')
 need(text(f.change),'change пуст')
 const p=f.place||{}
 need(precision.includes(p.precision),'place.precision: '+precision.join(', '))
 need(p.at||text(p.address)||p.district||p.precision==='city','place: нужны at, address или district')
 if(p.at)need(Array.isArray(p.at)&&p.at.length===2&&p.at[0]>47.5&&p.at[0]<48.7&&p.at[1]>45.9&&p.at[1]<46.8,'place.at: [долгота, широта]')
 if(p.district)need(known.has(p.district),'place.district: нет в districts.json')
 const start=typeof f.from==='string'&&/^<\d{4}$/.test(f.from)?+f.from.slice(1):f.from
 need('from' in f&&(f.from===null||year(start)),'from: год, "<1917" или null')
 need('to' in f&&(f.to===null||f.to==='now'||year(f.to)),'to: год, "now" или null')
 if(year(start)&&year(f.to))need(start<=f.to,'from позже to')
 if(f.from===null&&f.to===null)need(text(f.when),'годы неизвестны: напишите в when, что сказано в источнике')
 need(Array.isArray(f.sources)&&f.sources.length>0,'sources пуст')
 for(const s of f.sources||[]){
  need(text(s.title)&&(link(s.url)||text(s.where)),'источник: нужны title и url, для бумажного where')
  need(day(s.checked),'источник: checked в виде 2026-12-30')
 }
 need(trust.includes(f.trust),'trust: '+trust.join(', '))
 if(f.trust==='disputed'||f.trust==='guess')need(text(f.note),'note: в чём спор или на чём основана догадка')
 for(const i of f.images||[]){
  need(link(i.url)&&text(i.rights),'изображение: нужны url и rights')
  need(use.includes(i.use),'изображение: use: '+use.join(', '))
 }
 need(site.includes(f.site),'site: '+site.join(', '))
 return bad
}
export function readFinds(only){
 const all=[],errors=[],ids=new Set()
 for(const folder of fs.readdirSync(dir).sort()){
  if(only&&folder!==only||!fs.existsSync(dir+folder+'/finds.json'))continue
  let list
  try{list=json(folder+'/finds.json')}catch(e){errors.push(folder+': '+e.message);continue}
  if(!Array.isArray(list)){errors.push(folder+': нужен список находок');continue}
  for(const [n,f] of list.entries()){
   const name=folder+' · '+(f.id||'№ '+(n+1))
   for(const say of problems(f,folder))errors.push(name+': '+say)
   if(ids.has(f.id))errors.push(name+': id повторяется')
   ids.add(f.id);all.push({...f,folder})
  }
 }
 return {all,errors}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const only=process.argv[2],{all,errors}=readFinds(only)
 if(only&&!fs.existsSync(dir+only+'/finds.json'))errors.push('Нет файла research/'+only+'/finds.json')
 if(errors.length){console.error(errors.join('\n'));process.exit(1)}
 console.log('Находок: '+all.length+', ошибок нет')
}
