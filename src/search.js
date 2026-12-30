// Only build search rows when somebody uses the search panel. Keep the forms
// used in the documents as well as today's names and spellings on the map.
import {latin} from '../locales/addresses.js'
import former from './formerNames.json'

export function normal(s){
 let text=String(s).toLowerCase().replaceAll('ё','е').replaceAll('ѣ','е').replaceAll('і','и').replaceAll('ѳ','ф')
 if(/[\u00c0-\u024f]/.test(text))text=text.replace(/\p{Script=Latin}\p{M}*/gu,c=>c.normalize('NFD').replace(/\p{M}/gu,''))
 return text.replace(/[^a-zа-я0-9]+/g,' ').trim()
}
const streetWord=/^(ул|улица|д|дом|st|street|no|house)$/
const clean=text=>normal(text).split(' ').filter(x=>x&&!streetWord.test(x)).join(' ')
export function queryOf(value){
 const t=clean(value)||normal(value)
 const parts=t.split(' ').filter(Boolean)
 // A standalone number needs a boundary. Otherwise no. 1 matches no. 13.
 const test=parts.map(p=>{
  if(!/^\d+$/.test(p))return t=>t.includes(p)
  const exact=new RegExp('(?:^| )'+p+'(?: |$)')
  return t=>exact.test(t)
 })
 const number=parts.some(p=>/^\d+$/.test(p))
 return {text:t,matches:s=>test.every(fn=>fn(s)),number,address:number&&parts.length>1&&!parts.some(p=>/^[12]\d{3}$/.test(p))}
}
// A corner may be numbered independently on each street. Preserve the correspondence
// in both "Nikolskaya / Admiralteyskaya 13/25" and "Nikolskaya 13 / Admiralteyskaya 25".
function corner(text){
 const sides=text.split(/\s*\/\s*(?=[a-zа-яё])/i)
 if(sides.length<2)return [text]
 const tail=sides.at(-1).match(/[ ,]+(\d+[a-zа-яё]?(?:\/\d+[a-zа-яё]?)+)$/i)
 if(tail){
  const numbers=tail[1].split('/')
  if(numbers.length===sides.length){
   sides[sides.length-1]=sides.at(-1).slice(0,tail.index)
   return sides.map((s,i)=>s+' '+numbers[i])
  }
 }
 return sides
}
export function streetNames(name){
 const sides=corner(name)
 return sides.flatMap(s=>/[а-яё]/i.test(s)?[clean(s),clean(latin(s))]:[clean(s)])
}
export function addressList(D,en){
 // Transliterate the street once for the whole block rather than once per door.
 const stems=new Map()
 const code=s=>{
  if(!stems.has(s)){
   const translated=latin(s)
   stems.set(s,[translated,clean(s),clean(translated)])
  }
  return stems.get(s)
 }
 const rows=[...D.n,...D.s].map(([name,x,z])=>{
  const [label,ru,eng]=code(name)
  return [en?label:name,x,z,ru+' '+eng]
 })
 const streets=D.q.map(code)
 for(const [i,num,x,z] of D.a){
  const [street,ru,eng]=streets[i],name=D.q[i]+' '+num
  if(D.q[i].includes('/')){
   rows.push([en?latin(name):name,x,z,streetNames(name).join(' | ')])
  }else{
   const [label,no,latinNo]=code(num)
   rows.push([en?street+' '+label:name,x,z,ru+' '+no+' '+eng+' '+latinNo])
  }
 }
 return rows
}
// One row per former street name. Houses were renumbered, so it leads to the middle of
// the street and never to a door with the same number.
export function formerStreets(D,en){
 const label=s=>en?latin(s):s,houses=new Map(),[until,since]=former.words[en?'en':'ru']
 for(const [i,num,x,z] of D.a){
  const street=D.q[i]
  if(!former.streets[street])continue
  if(!houses.has(street))houses.set(street,[])
  houses.get(street).push([label(street)+' '+label(num),x,z])
 }
 return Object.entries(former.streets).flatMap(([street,names])=>{
  const list=houses.get(street)
  if(!list)return []
  const mid=n=>list.map(r=>r[n]).sort((a,b)=>a-b)[list.length>>1],x=mid(1),z=mid(2)
  const door=list.reduce((a,b)=>Math.hypot(b[1]-x,b[2]-z)<Math.hypot(a[1]-x,a[2]-z)?b:a)
  return names.map(([name,from,to])=>({street:label(street),name:label(name),years:from&&to?from+'–'+to:to?until+to:since+from,from,to,door,words:clean(name)+' '+clean(latin(name))}))
 })
}
export const findFormer=(rows,query)=>query.number?[]:rows.filter(r=>query.matches(r.words))
export function findAddresses(rows,query,skip=new Set()){
 const hits=[],seen=new Set()
 for(const row of rows){
  const [name,x,z,value]=row
  if(!query.matches(value)||seen.has(name)||skip.has(x+','+z))continue
  if(query.number&&value.includes('|')&&!value.split(' | ').some(s=>query.matches(s)))continue
  hits.push(row);seen.add(name)
 }
 return hits.sort((a,b)=>a[0].length-b[0].length)
}

// Display labels are localised by the normal build. Search terms may come
// from the other language, a former name, a caption, or the rest of the text.
export function makeIndex(pairs=[]){
 const other=new Map()
 for(const [ru,en] of pairs){
  other.set(ru,en);other.set(en,ru)
 }
 const both=words=>words.filter(Boolean).flatMap(s=>[s,other.get(s)]).filter(Boolean)
 return (item,names,details=[])=>{
  const labels=[...new Set([...new Set(both(names))].flatMap(s=>streetNames(String(s))).filter(Boolean))]
  const extra=normal(both(details).join(' '))
  return {item,labels,all:labels.join(' ')+' '+extra}
 }
}
export function findRows(index,query,strictAddress=false){
 const hits=[]
 for(const row of index){
  if(!query.matches(row.all))continue
  let score=4
  for(const label of row.labels){
   if(label===query.text){score=0;break}
   if(query.matches(label))score=Math.min(score,label.startsWith(query.text)?1:2)
  }
  // A number from a different street or an unrelated sentence is not an address.
  if(query.address&&strictAddress&&score===4)continue
  if(score===4&&query.matches(row.labels.join(' ')))score=3
  hits.push({item:row.item,score})
 }
 return hits.sort((a,b)=>a.score-b.score)
}
