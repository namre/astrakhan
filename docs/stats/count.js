// Turns page rows into visits. A visit is the pages of one visitor with pauses under half an hour.
const pause=18e5
const families=[
 [/(^|\.)(vk\.(com|ru)|vkontakte)/,'ВКонтакте'],[/^(t\.me|web\.telegram\.org|org\.telegram\.)/,'Telegram'],[/(^|\.)ok\.ru$|odnoklassniki/,'Одноклассники'],
 [/(^|\.)(dzen\.ru|zen\.yandex)/,'Дзен'],[/(^|\.)(ya\.ru|yandex\.)/,'Яндекс'],[/(^|\.)google\.|googlequicksearchbox/,'Google'],[/(^|\.)bing\.com$/,'Bing'],[/duckduckgo/,'DuckDuckGo'],
 [/(^|\.)mail\.ru$/,'Mail.ru'],[/(^|\.)(facebook\.com|fb\.me)$|facebook/,'Facebook'],[/instagram/,'Instagram'],[/whatsapp/,'WhatsApp'],[/(^|\.)(youtube\.com|youtu\.be)$/,'YouTube'],
 [/(^|\.)(t\.co|twitter\.com|x\.com)$/,'X'],[/(^|\.)reddit\.com$/,'Reddit'],[/(^|\.)github\.com$/,'GitHub'],[/chatgpt|openai/,'ChatGPT'],[/claude\.ai|perplexity/,'Другие ИИ']]
export const direct='Напрямую или неизвестно'
export function sourceOf({ref,tag}){
 if(tag==='share')return 'Кнопка «Поделиться»'
 if(tag)return 'Метка: '+tag
 return ref?families.find(([r])=>r.test(ref))?.[1]||ref.replace(/^www\./,''):direct
}
// The same place in different years is one place here.
export const plainKey=k=>k.replace(/^o:(spot|address|parcel|nik|walk)-\d{4}-/,'o:$1-').replace(/^o:walls-\d{4}$/,'o:walls')
export function visitsOf(rows){
 const open=new Map(),visits=[]
 for(const r of [...rows].sort((a,b)=>a.start-b.start)){
  let v=open.get(r.visitor)
  if(!v||r.start-v.last>pause){
   v={start:r.start,last:r.last,visitor:r.visitor,ref:'',tag:'',country:r.country,town:r.city,device:r.device,os:r.os,browser:r.browser,active:0,paths:new Set(),city:[],facts:{}}
   open.set(r.visitor,v);visits.push(v)
  }
  v.last=Math.max(v.last,r.last);v.active+=r.active
  if(!v.ref&&!v.tag){v.ref=r.ref;v.tag=r.tag}
  v.paths.add(r.path)
  if(r.stage)v.city.push({stage:r.stage,ready:r.ready})
  for(const [k,[n,s]] of Object.entries(typeof r.facts==='string'?JSON.parse(r.facts):r.facts)){
   const f=v.facts[plainKey(k)]||=[0,0];f[0]+=n;f[1]+=s
  }
 }
 for(const v of visits)v.source=sourceOf(v)
 return visits
}
// Rows for one table: in how many visits something was seen, and for how long in all.
export function top(visits,keysOf){
 const all=new Map()
 for(const v of visits)for(const [key,s=0] of keysOf(v)){
  const row=all.get(key)||{key,visits:0,seconds:0};row.visits++;row.seconds+=s;all.set(key,row)
 }
 return [...all.values()].sort((a,b)=>b.visits-a.visits||b.seconds-a.seconds)
}
export const factsOf=(v,start)=>Object.entries(v.facts).filter(([k])=>k.startsWith(start)).map(([k,[,s]])=>[k.slice(start.length),s])
export function median(list){const a=[...list].sort((x,y)=>x-y);return a.length?a.length%2?a[a.length>>1]:(a[a.length/2-1]+a[a.length/2])/2:null}
export function summary(visits){
 const n=visits.length,city=visits.flatMap(v=>v.city)
 return {visits:n,people:new Set(visits.map(v=>v.visitor)).size,time:median(visits.map(v=>v.active)),
  brief:n?visits.filter(v=>v.active<10).length/n:null,
  opened:city.length?city.filter(c=>c.stage==='ready').length/city.length:null,failed:city.filter(c=>c.stage==='failed').length,wait:median(city.filter(c=>c.ready).map(c=>c.ready/1000))}
}
