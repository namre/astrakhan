// Shared geographic anchors, in the same grid as the buildings. A photograph
// can locate a boarding area, but seldom the precise front-door position.
// Names marked landmark refer to a square, market or junction in a route
// description. They are not transcriptions of an official timetable.
import {person,hash,clamp,PI} from './figures'

const plan='https://commons.wikimedia.org/wiki/File:Astrakhan_plan_1903.jpg'
const rules='https://history.astrakhan.ws/razvitie19-20_3.php'
const nikol='https://commons.wikimedia.org/wiki/File:Астрахань_Перекресток_Эспланадной_ул_Никольской_ул.jpg'
const history='https://astrakhan-electro.narod.ru/lines.html'
const article=n=>'https://arbuztoday.ru/po-sledam-astraxanskogo-tramvaya-chast-'+n+'/'
const trans=n=>'https://transphoto.org/photo/'+n+'/'
const past=n=>'https://pastvu.com/p/'+n
const cache=new WeakMap()

function nearest(line,x,z){
 let d=0,dist=Infinity
 for(const p of line.parts){
  const dx=p.X-p.x,dz=p.Z-p.z
  const u=clamp(((x-p.x)*dx+(z-p.z)*dz)/(p.len*p.len))
  const r=(p.x+u*dx-x)**2+(p.z+u*dz-z)**2
  if(r<dist){d=p.at+u*p.len;dist=r}
 }
 return {d,dist:Math.sqrt(dist)}
}

function scene(line){
 if(cache.has(line))return cache.get(line)
 const data={stops:[],places:[],passengers:[],bounds:[]}
 cache.set(line,data)
 const {row,along}=line,{id,year}=row
 if(!row.anchors||row.staticOnly)return data
 const ring=id==='608k'||id==='608km'
 // The last four arguments describe the picture, not a city-wide surface:
 // crowd on near/far sides, colour of road at rails, radius of observation.
 function add(key,x,z,name,source,n,m=0,tone=null,radius=0,extra={}){
  let {d,dist}=nearest(line,x,z)
  if(dist>18)return
  const p=along(d)
  const a={key,d,...p,name,source,n,m,tone,radius,...extra}
  data.places.push(a)
  if(name)data.stops.push(a)
  function pad(side,w,depth,h){
   const {x,z}=along(d,side*4.13)
   data.bounds.push({key,x,z,a:p.a,w,depth,h})
  }
  if(key==='marx')for(let side of [-1,1])pad(side,24,1.8,.118)
  if(key==='circus'&&ring){
   pad(1,22,1.8,.118)
   const {x,z}=along(d,4.87)
   data.bounds.push({key:'roof',x,z,a:p.a,w:9.2,depth:2.98,h:3.3})
  }
 }
 // The Astrakhansky Vestnik notice allows requests at crossroads. No
 // shelters, fixed stop signs, or invented names of scheduled stops.
 const request={request:true,rules,plan}
 if(id==='graz'){
  add('garden',-156,309,'Александровская у Кремлёвского сада',plan,2,1,null,0,request)
  add('cathedral',225,41,'Соборная площадь',past(210042),5,3,0xb69a75,98,request)
 }
 if(id==='early'){
  add('kosa',-66,-363,'Продольная и Никольская',plan,2,0,null,0,request)
  add('nikol',-3,-324,'Никольская и Скаржинская',plan,2,1,null,0,request)
 }
 if(year<1910){
  add('junction',141,-223,'Никольская и Старо-Агарянская',nikol,3,2,0x897762,65,request)
  add('demidov',262,-398,'Большая Демидовская и Старо-Агарянская',plan,2,1,null,0,request)
 }
 const landmark={landmark:true}
 if(id==='xm'){
  add('october',-184,2,'Октябрьская площадь',past(208685),4,2,null,0,landmark)
  add('unions',1372,-69,'',past(962746),3,1,0x867e73,67)
  add('market',1734,289,'Большие Исады',history,4,3,null,0,landmark)
 }
 if(id==='ural'){
  // Service approach only. Keep the worker clear of the moving gate leaves.
  add('depot',2234,-282,'',trans(1428566),1,0)
 }
 if(['ktm2','605'].includes(id)||ring)
  add('station',1797,-1160,'Железнодорожный вокзал',article(ring?5:2),5,3,null,0,landmark)
 if(['ktm1','ktm2','605'].includes(id)||ring){
  add('selena',1208,-1321,'Селенские Исады',article(id==='ktm1'?1:ring?5:2),year>=1985?7:3,2,null,0,landmark)
  // Two dated slide captions. Do not project their names onto the 1960s.
  if(year>=1985){
   add('hotel',196,-439,'Гостиница «Астраханская»',trans(743167),ring?3:8,3,ring?null:0x8f7b68,ring?0:50)
   add('rose',-23,-294,'Улица Розы Люксембург',trans(744263),2,1,ring?null:0x9e8b76,ring?0:57)
  }else{
   add('sverdlova',170,-455,'',trans(1058302),3,1)
  }
  add('lake',-518,475,'Лебединое озеро',trans(444681),4,2,year<=1965?0x8f8579:null,year<=1965?64:0)
 }
 if(['xm','ktm1','ktm2','605'].includes(id)||ring)
  add('freedom',-571,809,'Площадь Свободы',ring?trans(302379):year<=1961?history:article(id==='605'?2:1),
   ring?6:4,3,ring?0x666460:null,ring?61:0)
 if(id==='ktm1')add('volga',-411,1293,'',past(226638),2,1,0xa79175,77)
 if(id==='605a'||ring){
  add('marx',2014,-449,'Площадь Карла Маркса',ring?article(5):past(213052),ring?5:11,ring?3:6,0x9a8874,72,
   {also:[past(213074),article(3),trans(119798)]})
  add('circus',1984,-116,'Цирк',ring?trans(302360):article(3),ring?5:3,2,ring?0x807364:null,ring?51:0)
  // North approach, not on the bridge deck. The stop name is attested
  // in the account of route 3 on the shared section of Pobedy.
  add('red',1963,181,'Красный мост',article(3),4,3)
 }
 if(ring){
  add('fork',1414,-1307,'',trans(302380),2,1,0x8e7d6b,60)
  add('fioletova',-166,-82,'',trans(302364),1,1,0x9e896c,85)
  add('third',1824,562,'',trans(302393),2,2,0x6d6861,47)
 }
 data.stops.sort((a,b)=>a.d-b.d)
 return data
}
export const stopsFor=line=>scene(line).stops
export const platformBounds=line=>scene(line).bounds
export function surfaceAt(line,d){
 for(const p of scene(line).places)if(p.tone!==null&&Math.abs(p.d-d)<p.radius)return p.tone
 return null
}

// Low boarding islands on Pobedy, with a narrow pale kerb on the track side.
function island(k,p,side,length){
 k.push(p.x,0,p.z,p.a)
 k.box(0,.029,4.13*side,length,.162,1.8,0x998e7e)
 for(let j=0;j<length;j++){
  const x=j+.5-length/2
  k.box(x,.055,3.32*side,.989,.126,.18,j%3===0?0xc4b6a1:0xb7ab9b)
  if(j%3===0)k.box(x,.112,4.19*side,.019,.003,1.55,0x80776c)
 }
 k.pop()
}

// Ymtram, 17 Sep 2003, and G. Krasnikov, 18 Apr 2007. Pebble facing,
// open metalwork, a continuous red fascia and a small raised central roof.
// There is no legible name board in either image.
function shelter(k,p){
 const iron=0x416564,lip=0xb65a58,trim=0xe8c6ad
 k.push(p.x,0,p.z,p.a)
 k.box(0,.032,5.531,8.4,.149,1.14,0x8d897d)
 k.box(0,.503,5.858,8.24,.792,.341,0x5a5550)
 k.box(0,.93,5.858,8.3,.073,.403,iron)
 const stone=[0x927155,0xa6987a,0xb6b2a3,0x827866,0xada696,0x75675e]
 for(let s of [-1,1])for(let r=0;r<4;r++)for(let j=0;j<35;j++){
  const n=r*37+j+1
  k.egg((j-17)*.232+(r%2-.5)*.073,.211+.19*r+.021*hash(n),5.858+s*.169,
   .18+.073*hash(n*2),.155+.044*hash(n*3),.076,stone[Math.floor(hash(n*4)*stone.length)],hash(n)*.56-.28)
 }
 for(let j=-4;j<=4;j++){
  const x=j*1.015
  k.box(x,1.768,5.856,.078,1.76,.078,iron)
  if(j===4)continue
  k.box(x+.507,1.414,5.856,1.02,.039,.046,iron)
  for(let i=0;i<4;i++){
   const a=x+i*.254
   k.rod([a,.96,5.856],[a+.127,1.4,5.856],.028,iron)
   k.rod([a+.127,1.4,5.856],[a+.254,.96,5.856],.028,iron)
  }
 }
 for(let s of [-1,1]){
  const x=4.069*s
  // The side walls stop well before the edge so there is room to board.
  k.box(x,.498,5.214,.301,.783,1.276,0x675f52)
  k.box(x,.93,5.207,.353,.073,1.325,iron)
  for(let row=0;row<4;row++)for(let j=0;j<6;j++)
   k.egg(x+s*.146,.212+row*.193,4.686+.211*j,.078,.171,.206,stone[(j+row*2)%6])
  for(const z of [4.64,5.27])k.box(x,1.789,z,.109,1.736,.112,iron)
 }
 k.box(0,2.615,4.87,9.17,.153,2.96,0x8f5b51)
 for(let s of [-1,1]){
  k.box(0,2.655,4.87+s*1.456,9.19,.271,.066,lip)
  k.box(0,2.796,4.87+s*1.461,9.19,.025,.068,trim)
  k.box(s*4.562,2.655,4.87,.069,.27,2.95,lip)
 }
 for(let i=0;i<23;i++){
  const w=2.811*(1-i/23)
  k.box(0,2.705+.024*i,4.87,w,.028,w,0xe0cbb4)
 }
 for(let s of [-1,1])for(let u of [-1,1])k.rod([0,3.253,4.87],[s*1.41,2.705,4.87+u*1.41],.032,trim)
 k.pop()
}

function clear(buildings,x,z,r){
 for(const {a} of buildings){
  if(Math.abs(a[0]-x)>210||Math.abs(a[1]-z)>210)continue
  let inside=false
  for(let j=0,i=a.length-2;j<a.length;i=j,j+=2){
   const u=a[i]-x,v=a[i+1]-z,dx=a[j]-a[i],dz=a[j+1]-a[i+1]
   if((v>0)!==(v+dz>0)&&u>v*dx/dz)inside=!inside
   const t=clamp(-(u*dx+v*dz)/(dx*dx+dz*dz||1))
   if((u+dx*t)**2+(v+dz*t)**2<r*r)return false
  }
  if(inside)return false
 }
 return true
}

function populate(line,data,p,k,buildings){
 const {year,anchors}=line.row,{key,d}=p
 const both=key==='marx',roof=key==='circus'&&year===2003
 const wet=year===2003&&['circus','freedom','fioletova','fork','third'].includes(key)
 const track=line.row.double?3.12:1.64
 const people=[],poles=[]
 for(let j=0;j<anchors.length;j+=3){
  const at=anchors[j]/10
  if(Math.abs(at-d)>25)continue
  for(let s of [-1,1]){
   const v=anchors[j+(s<0?1:2)]/10
   if(v)poles.push(line.along(at,s*v))
  }
 }
 const open=(pt,r)=>clear(buildings,pt.x,pt.z,r)&&
  poles.every(q=>(q.x-pt.x)**2+(q.z-pt.z)**2>(r+.29)**2)
 if(both)for(const s of [-1,1])island(k,p,s,24)
 if(roof){island(k,p,1,22);shelter(k,p)}
 // A row of seats can be seen on the far side of Sverdlova in slide 743167.
 if(key==='hotel'&&year===1985){
  const b=line.along(d-4,-6.1)
  if(open(b,1.75)){
   k.push(b.x,0,b.z,b.a)
   for(const x of [-1.21,1.21])for(const z of [-.18,.18])k.box(x,.193,z,.084,.59,.069,0x525346)
   for(let j=0;j<4;j++)k.box(0,.488,-.19+.13*j,3,.049,.114,0x77543b)
   for(let j=0;j<2;j++)k.box(0,.733+.155*j,-.235,3,.128,.058,0x936d49)
   for(const x of [-1.21,1.21])k.box(x,.713,-.282,.059,.475,.063,0x50534a)
   k.pop()
   for(let i=0;i<3;i++)people.push({x:b.x+(i-1)*.82*Math.cos(b.a),z:b.z-(i-1)*.82*Math.sin(b.a),
    a:b.a-PI/2,y:.01,id:244+i,scale:.99,pose:'sit'})
  }
 }
 // Surface variation stays local to the dated views, including the wet
 // street on 17 September. Use thin ovals below the running head.
 const count=wet?11:year<=1903&&p.tone?13:both?25:0
 for(let i=0;i<count;i++){
  const seed=i+Math.floor(d)
  const s=i%2?1:-1
  const v=wet&&i%4!==0?.42*hash(seed):track-(both?.53:0)-.18*hash(seed)
  const pt=line.along(d+hash(seed*2)*24-12,s*v)
  const w=wet?.42+1.28*hash(seed*3):.087+.22*hash(seed+2)
  const z=wet?.107+.184*hash(seed*4):.063+.098*hash(seed*3)
  k.push(pt.x,pt.y-.052,pt.z,pt.a)
  k.egg(0,0,0,w,.009,z,wet?0x56585a:i%2?0x8e7b68:0xb39d82)
  if(wet)k.egg(.04,.003,0,w*.88,.009,z*.78,i%2?0x808d91:0x667274)
  k.pop()
 }
 for(let side of [1,-1]){
  const count=side>0?p.n:p.m
  const raised=both||roof&&side>0
  for(let j=0;j<count;j++){
   const seed=Math.floor(d*.7)+j*11+(side<0?151:0)
   const id=key==='rose'?151+j*6:seed+37
   // Reuse the same passengers after pausing, changing view and scrubbing.
   for(let attempt=0;attempt<8;attempt++){
    const v=seed+attempt*29
    const u=(hash(v)-.5)*(count>5?13:9)
    const edge=raised?3.739+hash(v*2)*(roof?.38:.881):track+.69+hash(v*2)*1.06
    const pt=line.along(d+u,side*edge)
    if(!open(pt,.51)||nearest(line,pt.x,pt.z).dist<track+.44)continue
    if(people.some(q=>(q.x-pt.x)**2+(q.z-pt.z)**2<.732))continue
    const sub=key==='depot'?'work':p.request&&side>0&&!j?'wave':j%6===3?'trade':''
    const scale=.916+hash(v*3)*.116
    const a=pt.a+side*PI/2+(hash(v*4)-.5)*1.54
    const bag=!sub&&year>=1958&&(j%3===1||key==='rose'||key==='freedom')
    people.push({...pt,id,a,scale,pose:sub,y:raised?.111:-.008,bag})
    break
   }
  }
 }
 data.passengers.push({x:p.x,z:p.z,people})
}
export function addPlatforms(k,line,buildings=[]){
 const data=scene(line)
 data.passengers.length=0
 for(const p of data.places)populate(line,data,p,k,buildings)
}

export function platformLife(k,line,t,cameraPosition,visible){
 const cp=cameraPosition
 for(const group of scene(line).passengers){
  if((group.x-cp.x)**2+(group.z-cp.z)**2>166**2)continue
  for(const p of group.people){
   if(!visible(p.x,p.z))continue
   const r=(p.x-cp.x)**2+(p.z-cp.z)**2
   if(cp.y<3&&r<.69)continue
   const detail=r<46**2
   k.push(p.x,p.y,p.z,p.a,p.scale)
   person(k,p.id,line.row.year,t,null,p.pose,detail)
   if(p.bag){
    const side=p.id%2?1:-1
    k.part('r',.056,.653,.302*side,.314,.294,.135,p.id%3?0x5d3f32:0x324251)
    if(detail)for(let s of [-1,1])k.rod([.061,.945,.278*side],[.055+s*.091,.779,.3*side],.019,0x422e26)
   }
   k.pop()
  }
 }
}
