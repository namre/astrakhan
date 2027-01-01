import {kinds,typeAt,contact} from './rolling'
import {tram} from './transit'
import {suspension} from './wire'
import {tracksAt,corridors,doubleTrack,anchors,late} from './layers'
import {tableAt,LEVEL} from './bridges'
import {turnAt,turnPath,turnAnchors} from './turn'
import routes from './fleet.json'

export const fleet=routes.map(a=>({...a,...(a.shared?{path:routes.find(b=>b.id===a.shared).path,anchors:routes.find(b=>b.id===a.shared).anchors}:{})}))
export const byCar=id=>fleet.find(a=>a.id===id)
const {PI,atan2,cos,sin,hypot}=Math
const TAU=2*PI,clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
// The track lies .058 above the street, and a little more above the deck of a bridge,
// so that the bed of the rails does not sink into it on the vertical curves.
function level(deckAt,x,z){
 const h=deckAt(x,z)
 return h===null?.058:.058+h-LEVEL+.02*clamp((h-LEVEL)/.3,0,1)
}
// Extra points where the line runs over a bridge. A leg elsewhere stays whole.
function bridgeApproaches(coords,decks){
 const path=coords.slice(0,2)
 for(let j=2;j<coords.length;j+=2){
  const [x,z,X,Z]=coords.slice(j-2,j+2),len=hypot(X-x,Z-z)
  if(len>3)for(let d=2;d<len-.2;d+=2){
   const u=x+(X-x)*d/len,v=z+(Z-z)*d/len
   if(decks.near(u,v,2.1))path.push(u,v)
  }
  path.push(X,Z)
 }
 return path
}
export function lineFor(row){
 const decks=tableAt(row.year),path=bridgeApproaches(row.path,decks)
 const loop=path[0]===path.at(-2)&&path[1]===path.at(-1)
 let parts=[],length=0
 for(let j=2;j<path.length;j+=2){
  let [x,z,X,Z]=path.slice(j-2,j+2),len=hypot(X-x,Z-z)
  if(len<.01)continue
  let a=atan2(z-Z,X-x),last=parts.at(-1)
  if(last)a+=Math.round((last.a-a)/TAU)*TAU
  parts.push({x,z,X,Z,len,a,at:length,y:level(decks.at,x,z),Y:level(decks.at,X,Z)})
  length+=len
 }
 const wrap=d=>loop?((d%length)+length)%length:clamp(d,0,length)
 // Use the bisector at each joint for the two rail edges and for the wire.
 function along(m,offset=0){
  let f=wrap(m),lo=0,hi=parts.length
  while(lo+1<hi){
   const mid=(lo+hi)>>1
   if(parts[mid].at<=f)lo=mid
   else hi=mid
  }
  const p=parts[lo],u=f-p.at
  let a=p.a
  const foot=(p,q,d)=>q?.a!=null?atan2(sin(q.a-p.a),cos(q.a-p.a))*.5*(1-clamp(d/Math.min(3,p.len/2),0,1)):0
  a+=foot(p,parts[lo-1]||(loop?parts.at(-1):null),u)
  a+=foot(p,parts[lo+1]||(loop?parts[0]:null),p.len-u)
  let x=p.x+u*cos(p.a)+offset*sin(a),z=p.z-u*sin(p.a)+offset*cos(a)
  return {x,z,a,y:p.y+(p.Y-p.y)*u/p.len}
 }
 // The origin of the rigid body is halfway between its two axles or truck pivots.
 function body(d,offset,key){
  const half=kinds[key][3]
  let reach=half,front,back
  for(let i=0;i<3;i++){
   front=along(d+reach,offset);back=along(d-reach,offset)
   reach+=half-.5*hypot(front.x-back.x,front.z-back.z)
  }
  let a=atan2(back.z-front.z,front.x-back.x)
  return {x:(back.x+front.x)*.5,z:(back.z+front.z)*.5,y:(back.y+front.y)/2,a,pitch:atan2(front.y-back.y,2*half),turn:[back.a-a,front.a-a]}
 }
 function pose(d,dir=1,key=row.id){
  const offset=row.double?1.564*dir:0
  const motor=body(d,offset,key)
  const gap=kinds[key][4]
  let trailer=null
  if(gap){
   let span=gap
   for(let j=0;j<3;j++){
    trailer=body(d-span*dir,offset,key)
    span+=gap-hypot(trailer.x-motor.x,trailer.z-motor.z)
   }
  }
  if(dir<0)for(let p of [motor,trailer].filter(Boolean)){p.a+=PI;p.pitch*=-1;p.turn.reverse()}
  return {motor,trailer}
 }
 const rowKey=row.id
 return {row,decks,parts,length,wrap,along,pose,loop,margin:kinds[rowKey][0]*.5+.72+(kinds[rowKey][4]||0)}
}
// The line of the station joined Tatishcheva at the corner of Barbyusa. It is laid where the
// scene of turn.js stands, the moving cars keep off it.
const bendLine=y=>lineFor({path:turnPath,anchors:turnAnchors,year:y,id:'ktm2',turn:true,double:true,staticOnly:true,wire:'bellSpan',lights:false,sections:[]})
export function network(y,ride){
 return !ride&&turnAt(y)?[...linesOf(y),bendLine(y)]:linesOf(y,ride)
}
function linesOf(y,ride){
 const rows=fleet.filter(a=>a.year===y)
 if(y===2003){
  // The Tatishcheva branch joins A here. Reuse the same curve as in 1965.
  const source=byCar('ktm1'),end=source.path.findIndex((x,i)=>!(i%2)&&x<1390&&Math.abs(source.path[i+1]+1309)<3)
  const branch=lineFor({...source,path:source.path.slice(0,end+2),staticOnly:true,year:y,wire:'concreteSpan',sections:[]})
  const anchors=source.anchors
  let n=0
  while(n<anchors.length&&anchors[n]<10*(branch.length-29))n+=3
  branch.row.anchors=anchors.slice(0,n)
  return [lineFor(ride||byCar('608k')),branch]
 }
 if(ride)return [lineFor(ride)]
 // 1958: the narrow line is still there, the first broad-gauge lines run beside it.
 // Their dates: Победы 1953, Татищева 1954, Волжская 6.11.1957, see SOVIET.md.
 if(y===1958)return [...rows.map(lineFor),...['volga','tatishcheva','pobedy'].map(area=>lineFor({path:late(area),year:y,id:'ktm1',double:doubleTrack(area),area,wire:'bellSpan',lights:false}))]
 if(rows.length&&y!==1903)return rows.filter(a=>!a.shared).map(lineFor)
 return tracksAt(y).map((path,i)=>{
  const area=corridors(y)[i],twin=doubleTrack(area)
  if(area==='tatishcheva'&&turnAt(y))path=path.slice(0,-2)
  const row={path,year:y,id:typeAt(y),double:twin,area,wire:y===1900?'earlyArm':y<1930?'earlySpan':area==='center'?'streetSpan':y<1990?'bellSpan':'concreteSpan',lights:area==='pobedy',sections:[]}
  if(y===2007&&area==='pobedy')Object.assign(row,{paint:0x4286b3,number:'136',route:'3'})
  if(y===2007&&area!=='pobedy')row.id='608k'
  if(y===1912&&path[0]===-322){
   const market=lineFor(row).parts.find(p=>p.x===225&&p.z===41)
   if(market)row.start=market.at+68
  }
  if(y===1912&&path[0]===-378){
   // Time the first view for the car emerging at the mouth of Nikolskaya.
   // Nothing is painted onto the photo, the tram follows the track.
   const approach=lineFor(row).parts.find(p=>p.x===61&&p.z===-276)
   if(approach){
    row.bend=approach.at+approach.len
    row.start=row.bend+25.15
   }
   row.id='graz'
  }
  return lineFor(row)
 })
}
export function exclusion(lines){
 const cells=new Map()
 const index=(x,z)=>Math.floor(x/36)*8192+Math.floor(z/36)
 for(const line of lines)for(const p of line.parts){
  const half=line.row.double?3.14:1.55
  const dx=(p.X-p.x)/p.len,dz=(p.Z-p.z)/p.len
  for(let i=0;i<=Math.ceil(p.len/17);i++){
   const u=Math.min(i*17,p.len),key=index(p.x+u*dx,p.z+u*dz)
   if(!cells.has(key))cells.set(key,[])
   const a=cells.get(key)
   if(a.at(-1)?.p!==p)a.push({p,dx,dz,half})
  }
 }
 return (x,z,margin=0)=>{
  const key=index(x,z)
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
   const segs=cells.get(key+a*8192+b)
   if(segs)for(const {p,dx,dz,half} of segs){
    const t=clamp((x-p.x)*dx+(z-p.z)*dz,0,p.len)
    if((p.x+dx*t-x)**2+(p.z+dz*t-z)**2<(half+margin)**2)return true
   }
  }
  return false
 }
}
// Houses that a frame or a platform of the line can meet, see facadeDistance and
// clear. The whole city is ten times longer than this list.
export function near(line,buildings){
 const cells=new Set(),cell=v=>Math.floor(v/215)
 for(const p of line.parts)for(let i=0,n=Math.ceil(p.len/100);i<=n;i++){
  const u=cell(p.x+(p.X-p.x)*i/n),v=cell(p.z+(p.Z-p.z)*i/n)
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)cells.add((u+a)*8192+v+b)
 }
 return buildings.filter(b=>cells.has(cell(b.a[0])*8192+cell(b.a[1])))
}
// Intersect the actual street normal with the displayed building footprints.
// Where there is no wall at suspension height, leave a free-standing pole.
function facadeDistance(buildings,p,side){
 const dx=side*sin(p.a),dz=side*cos(p.a)
 let dist=15
 for(const {a,h} of buildings){
  if(h<5.96||Math.abs(a[0]-p.x)>195||Math.abs(a[1]-p.z)>195)continue
  for(let j=0,i=a.length-2;j<a.length;i=j,j+=2){
   const u=a[j]-a[i],v=a[j+1]-a[i+1],bx=a[i]-p.x,bz=a[i+1]-p.z,det=dx*v-dz*u
   if(Math.abs(det)<.00001)continue
   const t=(bx*v-bz*u)/det,r=(bx*dz-bz*dx)/det
   if(r>=0&&r<=1&&t>2&&t<dist)dist=t
  }
 }
 return dist<15?dist:0
}
function addFrame(k,line,d,left,right,index,detail,buildings=[]){
 const {row,along}=line,p=along(d)
 let type=row.wire,lamps=row.lights
 for(let [start,end,t,l] of row.sections)if(d>=start&&d<end){type=t;lamps=l}
 if(row.year===2003&&p.x>1250&&p.x<1600&&p.z< -1200)lamps=true
 k.push(p.x,p.y,p.z,p.a)
 const useWall=type==='streetSpan'||type==='earlySpan'
 const wallLeft=useWall?facadeDistance(buildings,p,-1):0,wallRight=useWall?facadeDistance(buildings,p,1):0
 // On a bridge the poles stand inside its railing.
 const inside=(v,side)=>{while(v>1.9&&line.decks.deck(p.x,p.z)&&!line.decks.deck(p.x+side*v*sin(p.a),p.z+side*v*cos(p.a)))v-=.2;return v}
 suspension(k,type,{left:wallLeft?0:inside(left||4.1,-1),right:wallRight?0:inside(right||4.1,1),wallLeft,wallRight,lamps:lamps&&index%2===0,twin:row.double,detail})
 k.pop()
}
export function layTrack(batch,line,road,buildings){
 let k=batch(0)
 const {parts,along,row,length}=line,g=kinds[row.id][2],twin=row.double
 const sleeper=row.area==='pobedy'||row.id==='ural'
 const beam=(p,q,w,h,top,color)=>{
  const len=hypot(q.x-p.x,q.z-p.z)
  k.box((p.x+q.x)/2,(p.y+q.y)/2+top,(p.z+q.z)/2,len+.032,h,w,color,atan2(q.y-p.y,len),atan2(p.z-q.z,q.x-p.x))
 }
 for(const p of parts){
  k=batch(p.at)
  const bed=sleeper||row.year>=1960&&p.x>1950&&p.x<2050&&p.z<0&&p.z>-891
  const before=along(p.at),after=along(p.at+p.len)
  // Separate roadbed on Pobedy, flush tracks on the old central streets.
  const width=twin?6.29:3.58
  if(row.anchors||bed)road(p,width,bed,Math.min(before.y,after.y)-.057)
  for(const off of twin?[-1.564,1.564]:[0]){
   for(const z of [off-g/2,off+g/2])beam(along(p.at,z),along(p.at+p.len,z),.075,.061,-.03,0x444549)
   beam(along(p.at,off),along(p.at+p.len,off),.032,.032,contact+.016,0x3e3734)
  }
 }
 if(row.anchors){
  for(let i=0;i<row.anchors.length;i+=3){
   const [d,l,r]=row.anchors.slice(i,i+3)
   addFrame(batch(d/10),line,d/10,l/10,r/10,i/3,true,buildings)
  }
 }else if(row.area){
  for(let [i,[x,z,l,r]] of anchors(row.area).entries()){
   const [X,Z]=l||r,side=l?-1:1
   k.push(x,level(line.decks.at,x,z),z,atan2(side*(X-x),side*(Z-z)))
   suspension(k,row.wire,{left:l?hypot(x-l[0],z-l[1]):0,right:r?hypot(x-r[0],z-r[1]):0,lamps:row.lights&&i%2===0,twin,detail:false})
   k.pop()
  }
 }else{
  // The suspension follows the curved rail. The adjacent pale upright
  // is a separate object from the telegraph rack on the corner.
  if(row.bend!=null){
   addFrame(batch(row.bend),line,row.bend-3.1,5,5,0,true,buildings)
   addFrame(batch(row.bend+27),line,row.bend+27,5.15,5.15,0,true,buildings)
  }
  for(let d=8;d<length;d+=30){
   const p=along(d),u=(p.x+3)*.807+(p.z+324)*.590,v=(p.z+324)*.807-(p.x+3)*.590
   if(row.year===1912&&u>-83&&u<220&&Math.abs(v)<65){
    // Stay clear of junctions, anchor the span in masonry when possible.
    if(u>141&&v>-29&&v<16||Math.abs(v)<6&&[0,80,136].some(x=>Math.abs(u-x)<5.4))continue
    addFrame(batch(d),line,d,5.11,5.11,0,true,buildings)
   }else addFrame(batch(d),line,d,3.54,3.54,0,true)
  }
 }
}
// Draw the car and, for coupled sets, a separately oriented trailer on its own axles.
export function train(k,line,d,dir,detail,key=line.row.id){
 const row=key===line.row.id?line.row:byCar(key)
 const {motor,trailer}=line.pose(d,dir,key)
 for(const p of [motor,trailer]){
  if(!p)continue
  k.push(p.x,p.y,p.z,p.a,1,p.pitch)
  tram(k,row.year,d,detail,key,{...row,turn:p.turn,trailer:p===trailer,separate:true})
  k.pop()
 }
 if(trailer){
  const half=kinds[key][0]*.5-.11
  k.rod([motor.x-half*cos(motor.a),motor.y+.411,motor.z+half*sin(motor.a)],
    [trailer.x+half*cos(trailer.a),trailer.y+.411,trailer.z-half*sin(trailer.a)],.11,0x282728)
 }
}
// One car that does not move.
export function standingCar(k,line,d,props){
 const p=line.pose(d).motor
 k.push(p.x,p.y,p.z,p.a,1,p.pitch);tram(k,line.row.year,0,true,line.row.id,{...line.row,number:'',trailerNumber:'',turn:p.turn,separate:true,...props});k.pop()
}
export function service(k,line,t,field,camera,ride){
 const {row,wrap,length,margin,parts,loop}=line
 if(row.staticOnly)return
 const first=parts.find(p=>p.x===215&&p.z===124)
 const step=loop?length:Math.max(1,length-2*margin)
 const count=ride||row.anchors&&!loop?1:loop?2:Math.max(1,Math.floor(step/1115))
 for(let i=0;i<count;i++){
  const dir=!ride&&i%2&&row.double&&!loop?-1:1
  const initial=loop&&i===1?byCar('608km').start:row.start??(first?first.at+48:length*.34)
  const s=(initial+(row.year<1930?3.77:5.21)*t+(loop?0:i*step/count))%step
  const d=ride?ride.d:loop?wrap(s):dir>0?margin+(s+step-margin)%step:length-margin-s
  const p=line.along(d),distance=hypot(camera.x-p.x,camera.z-p.z)
  if(!ride&&(distance>435||!field(p.x,p.z)))continue
  const key=!ride&&row.id==='608k'&&i%2?'608km':row.id
  train(k,line,d,dir,!!ride||distance<69,key)
 }
}
