// Contours without any year in 1985-2010, see register.js for the rest. A contour appears once
// the 30 m cell under it was first marked as built. That dates the place, never the house: the cell also marks
// 172 of 198 houses known to be later than 2007. satellite.py regenerates both files.
// wsf.json: World Settlement Footprint Evolution, © DLR, CC BY 4.0. Kept apart from the
// ODbL geometry and from the CC BY-SA catalogue. clash.json: ODbL, geometry only.
import W from './wsf.json'
import C from './clash.json'
// Most houses of 36 m and more with a known year are later than 2007, so the class
// says nothing for the undated ones. They wait for 2011.
export const TOWER=36
export const satelliteYear=y=>y>=1985&&y<=2010
let first
// First year of the cell, Infinity for the classes that came after 2010 or never.
export function firstBuilt(i){
 if(!first){
  first=[]
  for(const [,k,n] of W.runs.matchAll(/([a-zLN])(\d*)/g))for(let j=+n||1;j--;)first.push(k<'a'?Infinity:1985+k.charCodeAt(0)-97)
 }
 return first[i]
}
const never=new Set([...C.twin,...C.road,...C.photo]),rails=new Set(C.tram)
// Room for the contour between its neighbours, the roads and the trams.
export const free=(i,year)=>!never.has(i)&&!(year<=2007&&rails.has(i))
export const placeOpen=(i,year)=>firstBuilt(i)<=year&&free(i,year)
// Points against outlines, by cells of 64 m.
const box=a=>{
 let x=a[0],z=a[1],X=x,Z=z
 for(let i=2;i<a.length;i+=2){const u=a[i],v=a[i+1];if(u<x)x=u;else if(u>X)X=u;if(v<z)z=v;else if(v>Z)Z=v}
 return [x,z,X,Z]
}
const cell=v=>Math.floor(v/64),key=(i,j)=>i*8192+j
function index(lots){
 const cells=new Map()
 for(const b of lots){
  const e=box(b.a),row=[b,e]
  for(let i=cell(e[0]);i<=cell(e[2]);i++)for(let j=cell(e[1]);j<=cell(e[3]);j++){
   const k=key(i,j),list=cells.get(k);if(list)list.push(row);else cells.set(k,[row])
  }
 }
 return cells
}
function gap(a,x,z){
 let inside=false,best=Infinity
 for(let j=0,i=a.length-2;j<a.length;i=j,j+=2){
  const u=a[i]-x,v=a[i+1]-z,dx=a[j]-a[i],dz=a[j+1]-a[i+1]
  if((v>0)!==(v+dz>0)&&u>v*dx/dz)inside=!inside
  const t=Math.max(0,Math.min(1,-(u*dx+v*dz)/(dx*dx+dz*dz||1)))
  best=Math.min(best,(u+dx*t)**2+(v+dz*t)**2)
 }
 return inside?0:Math.sqrt(best)
}
// Is there a house within r of the point? r stays below the size of a cell.
export function occupied(lots){
 const cells=index(lots)
 return (x,z,r=0)=>{
  for(let i=cell(x-r);i<=cell(x+r);i++)for(let j=cell(z-r);j<=cell(z+r);j++)for(const [b,e] of cells.get(key(i,j))||[]){
   if(x<e[0]-r||x>e[2]+r||z<e[1]-r||z>e[3]+r)continue
   const d=gap(b.a,x,z);if(d===0||d<r)return b
  }
  return null
 }
}
const turn=(a,i,b,j,c,k)=>(b[j]-a[i])*(c[k+1]-a[i+1])-(b[j+1]-a[i+1])*(c[k]-a[i])
export function meet(a,b){
 if(gap(b,a[0],a[1])===0||gap(a,b[0],b[1])===0)return true
 for(let i=0;i<a.length;i+=2)for(let j=0;j<b.length;j+=2){
  const I=(i+2)%a.length,J=(j+2)%b.length
  if(turn(a,i,a,I,b,j)*turn(a,i,a,I,b,J)<0&&turn(b,j,b,J,a,i)*turn(b,j,b,J,a,I)<0)return true
 }
 return false
}
// Assumed masses give way to the real contours. The two rows known from tram
// photographs stay, see blocks.js.
export function yieldTo(lots,added){
 const cells=index(lots.filter(b=>b.key<0&&b.key!==-200000&&b.key!==-200001)),gone=new Set()
 for(const c of added){
  const f=box(c.a)
  for(let i=cell(f[0]);i<=cell(f[2]);i++)for(let j=cell(f[1]);j<=cell(f[3]);j++)for(const [b,e] of cells.get(key(i,j))||[]){
   if(!gone.has(b)&&f[0]<e[2]&&f[2]>e[0]&&f[1]<e[3]&&f[3]>e[1]&&meet(b.a,c.a))gone.add(b)
  }
 }
 return gone.size?lots.filter(b=>!gone.has(b)):lots
}
