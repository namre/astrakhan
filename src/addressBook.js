// Store a position, not a translated name or a row number in the global list.
// Two entrances can share coordinates. Their local order is the same in RU and EN.
import {footprint,yards} from './layers'

import {inside} from './pickLot'

export function contains(i,D,x,z){
 return inside(footprint(D,i),x,z)&&!yards(i).some(a=>inside(a,x,z))
}
export function makeBook(D,rows){
 const locations=new Map(),lots=new Map(),cell=v=>Math.floor(v/64)
 // Index once on first use. A building spanning more than one cell goes into each.
 for(let i=0;i<D.b.length;i++){
  const a=footprint(D,i)
  let x=a[0],z=a[1],X=x,Z=z
  for(let n=2;n<a.length;n+=2){
   x=Math.min(x,a[n]);X=Math.max(X,a[n]);z=Math.min(z,a[n+1]);Z=Math.max(Z,a[n+1])
  }
  for(let u=cell(x);u<=cell(X);u++)for(let v=cell(z);v<=cell(Z);v++){
   const k=u*8192+v
   if(!lots.has(k))lots.set(k,[])
   lots.get(k).push(i)
  }
 }
 function unique(x,z){
  const found=lots.get(cell(x)*8192+cell(z))?.filter(i=>contains(i,D,x,z))
  return found?.length===1?found[0]:undefined
 }
 const byKey=new Map()
 for(const [n,[name,x,z]] of rows.entries()){
  const pos=x+'.'+z
  if(!locations.has(pos))locations.set(pos,[])
  const at=locations.get(pos),key=n<D.n.length+D.s.length?undefined:unique(x,z)
  const entry={id:'address-'+pos+'.'+at.length,name,x,z,key}
  at.push(entry)
  if(key!=null){
   if(!byKey.has(key))byKey.set(key,entry)
   else if(byKey.get(key)?.name!==name)byKey.set(key,null)
  }
 }
 function at(x,z,name){
  const list=locations.get(x+'.'+z)
  return name==null?list?.[0]:list?.find(r=>r.name===name)
 }
 function parcel(i){
  if(!Number.isInteger(i)||i<0||i>=D.b.length)return
  const known=byKey.get(i)
  if(known)return known
  // No unambiguous street number. Anchor the marker inside the outline.
  const a=footprint(D,i)
  let x=0,z=0
  for(let j=0;j<a.length;j+=2){x+=a[j];z+=a[j+1]}
  x*=2/a.length;z*=2/a.length
  if(!contains(i,D,x,z)){x=a[0];z=a[1]}
  return {id:'parcel-'+i,key:i,x,z}
 }
 function read(id){
  const match=/^address-(-?\d+)\.(-?\d+)\.(\d+)$/.exec(id)
  if(match)return locations.get(match[1]+'.'+match[2])?.[+match[3]]
  const lot=/^parcel-(\d+)$/.exec(id)
  if(lot)return parcel(+lot[1])
 }
 return {at,read,parcel}
}
