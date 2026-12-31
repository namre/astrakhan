// Bridges: what stood where in which year, and the height of every deck.
// One source of heights for the drawing, trams, cars, people and the walker.
// Metres, y up. The water plane is level with the land, so a deck has to rise.
import {crossingsAt} from './dated'
const {hypot,min,max,floor,ceil,abs,atan2,round}=Math

// Street level where a deck begins, and the least room for a person below it.
export const LEVEL=-.01,ROOM=2.4,STEP=.7

// `axis` runs over the deck and its approaches. It is written out because trams
// need it without the map data; check.mjs compares it with `rows`, indices in D.r.
// `path` of a phase: rise of the deck, steepest slope, or knots [metre, height].
// `earth`: stretches on an embankment, [metre, metre]. `guess` names what no source covers.
const cruise='https://cruiseinform.ru/catalog/07/071/astrakhan/',osm='https://www.openstreetmap.org/'
const rg='https://rg.ru/2021/11/01/reg-ufo/v-astrahani-otkryli-otremontirovannyj-po-nacproektu-milicejskij-most.html'
const mk='https://ast.mk.ru/articles/2017/11/02/v-astrakhani-otkryli-kirikilinskiy-most.html'
const slip=(from,width,grade)=>({from,form:'ramp',width,grade,walk:.6,guess:'height and slope follow the bridge it leaves'})
const plan='plan of 1896, sh183',pastvu='https://pastvu.com/p/',today='https://astrakhan.su/news/housing/'
const oldNew='https://astrakhan.su/news/istorija-astrahani/novyj-most-luchshe-staryh-dvuh-istorija-i-perspektivy-astrahanskih-mostov/'
const lovers='https://astrakhanpost.ru/most-vlyublennyx-kak-ix-torgovoj-perepravy-on-prevratilsya-v-simvol-molodyx-semej/'
const rebuilt='rise and spans; the year it was rebuilt in concrete: some time in 1926-1974'
// The crossings of the Kutum and the canal. No source gives a height over the water,
// so every rise is read off photographs or is the default one. `stands`: from this
// year a plan or a photograph shows the bridge, so it is drawn even where the street
// layer has no road over it.
export const table=[
 {id:'commercial',name:'Коммерческий мост',axis:[385,-622,380,-612,345,-536,337,-520],rows:[4191,4188,4190],phases:[
  {from:1867,to:1896,form:'timber',width:7,source:'https://astrakult.ru/volzhskaya-venetsiya/',guess:'the design is of 1867, the year it was built and its look are not known; rise'},
  {from:1897,to:1949,form:'timber',width:7.5,walk:1.6,span:12,struts:true,paved:'stone',rail:'iron',source:pastvu+'2566066',guess:'built anew or strengthened with iron piles in 1897, sources differ; number of spans 5 to 7; rise'},
  {from:1950,form:'beam',width:12,span:22,lamps:true,side:[-10.9,10.9],source:pastvu+'1909190',guess:'"built in the post-war years", the year is not known; rise'}]},
 // Photographs of 1930-1960 call this one both Земляной and Таможенный. The plan of
 // 1896 has two bridges, Таможенный is the one nearer the Volga.
 {id:'customs',name:'Земляной мост',axis:[-594,568,-605,579,-633,610,-639,616],rows:[4330,4121,4123],phases:[
  {from:1817,to:1929,form:'timber',width:7,source:plan,guess:'rise, spans, width'},
  {from:1930,form:'arch',width:12,span:14,rail:'wall',side:[-11.5,11.5],source:pastvu+'216188',guess:'the photograph is dated 1930-1960; whether the arches still stand; rise'}]},
 {id:'varvatsi',name:'Варвациевский мост',axis:[486,494,488,507,493,554,494,560],rows:[4347,4365,4366],phases:[
  {from:1817,to:1957,form:'timber',width:7,source:'view 2e8a640e50',guess:'rise, spans, width, last year'},
  {from:1958,form:'beam',width:12,side:[-7.5,9.5],source:'OpenStreetMap: course and width',guess:rebuilt}]},
 {id:'lovers',name:'мост Влюблённых',axis:[603,-550,603,-547,594,-489,591,-474],rows:[932],phases:[
  {from:1885,to:1967,form:'timber',people:true,width:6,span:12,struts:true,rise:2.6,grade:.12,ease:16,stands:1885,source:'https://gluhovski-igor.livejournal.com/1343819.html',guess:'rise, off photographs of 1900-1917; the timber piers gave way to metal ones in the 1960s'},
  {from:1968,to:2004,form:'foot',width:5,walk:.5,legs:true,span:15,rise:2,grade:.1,ease:16,lamps:true,source:pastvu+'681395',guess:'rise'},
  {from:2005,form:'foot',width:5,walk:.5,legs:true,span:15,rise:2,grade:.1,ease:16,lamps:true,rail:'iron',source:'https://prozhektor.info/culture/kak-stolichnyj-predprinimatel-podaril-astrahanczam-lyubov/',guess:'rise; the spans are taken as before 2005'}]},
 {id:'sapozhnikov',name:'Сапожниковский мост',axis:[919,-397,916,-391,906,-331,903,-312],rows:[3853,3854,3855],phases:[
  {from:1805,to:1888,form:'timber',width:6,source:'Shtylko 1896, sh95',guess:'rise and spans'},
  {from:1889,to:1965,form:'timber',width:6,struts:true,span:7,paved:'stone',source:'https://punkt-a.info/news/glavnoe/fotografii-astrakhani-v-proshlom-i-nastoyashchem-k-300-letiyu-astrakhanskoy-gubernii-chast-4',guess:'rise and spans'},
  {from:1966,form:'beam',width:12,span:12,side:[-8.2,8.2],source:'https://punkt-a.info/news/glavnoe/fotografii-astrakhani-v-proshlom-i-nastoyashchem-k-300-letiyu-astrakhanskoy-gubernii-chast-4',guess:'year: "half a century ago" in 2016; rise'}]},
 {id:'vozdvizhensky',name:'Воздвиженский мост',axis:[1425,-145,1430,-157,1452,-221,1458,-242],rows:[4744],phases:[
  {from:1802,to:1903,form:'timber',width:7,stands:1896,source:oldNew,guess:'another source has the middle of the 18th century; rise and spans'},
  {from:1904,to:1952,form:'timber',width:7,span:7,struts:true,stands:1904,source:pastvu+'197429',guess:'rise and spans'},
  {from:1953,form:'arch',width:10,span:16,haunch:1.5,source:'photograph of 1953, etoretro.ru',guess:'the photograph gives the latest possible year; rise'}]},
 {id:'victory',name:'мост Победы',axis:[1758,74.4,1767,60,1809,5],rows:[1024],phases:[
  {from:1912,to:1957,form:'timber',width:7,source:'https://ast-news.ru/node/istoriya-astrakhanskikh-mostov/',guess:'material, spans, rise, last year'},
  {from:1958,form:'beam',width:12,source:today+'astrahanskie-mosty-v-yamah-i-provalah-nebezopasny-dlya-peshehodov/',guess:rebuilt}]},
 {id:'red',name:'Красный мост',axis:[1860,273.4,1874,268,1925,249,1943,242.6],rows:[1072],phases:[
  {from:1769,to:1907,form:'timber',width:7,stands:1896,source:'https://ast-news.ru/node/istoriya-astrakhanskikh-mostov/',guess:'another source has 1804; the lifting spans of 1769 are left out; rise'},
  {from:1908,to:1957,form:'timber',width:7,span:11,struts:true,source:'https://astrakult.ru/volzhskaya-venetsiya/',guess:'spans off a photograph of 1930, pastvu 198299; rise; last year'},
  {from:1958,form:'beam',width:12,source:'https://astrakhan.aif.ru/city/na_krasnom_mostu_v_astrahani_ustanovili_obratno_upavshee_ograzhdenie',guess:rebuilt}]},
 // No street of the 1896 and 1925 plans and no row of D.r runs over it. The course is
 // that of the bridge on satellite pictures, between the ends of rows 2881 and 3571.
 {id:'yamgurcheev',name:'Ямгурчеевский мост',axis:[1842.4,718.7,1892,754.3],rows:[],phases:[
  {from:1874,to:1945,form:'timber',width:3,stands:1874,source:oldNew,guess:'1874 is the year the duma approved it; the whole look'},
  {from:1946,form:'foot',width:10,walk:.8,traffic:false,stands:1946,source:pastvu+'215778',guess:'a concrete slab in 1946; course and width off satellite pictures of 2016 and 2025; rise and spans'}]},
 {id:'ivanov',name:'Ивановский мост',axis:[1719.3,694.3,1710,706,1685,739,1675.4,750.6],rows:[1602],phases:[
  {from:1925,to:1945,form:'timber',width:7,source:plan,guess:'rise, spans, width'},
  {from:1946,form:'arch',width:12,span:14,haunch:1.2,source:pastvu+'215779',guess:'the photograph gives the latest possible year; rise and spans'}]},
 {id:'admiralty',name:'Адмиралтейский мост',axis:[-105,615,-103,622,-91,665,-90,670],rows:[960,4302,4303],phases:[
  {from:1926,to:1957,form:'timber',width:7,source:'plan of 1925',guess:'the whole look'},
  {from:1958,form:'beam',width:12,side:[-11,11],source:'https://theslim.livejournal.com/7932.html',guess:rebuilt}]},
 {id:'friendship',name:'мост дружбы России и Азербайджана',axis:[-806,629.5,-803,632,-760,668,-757,670.5],rows:[2207],phases:[
  {from:2012,form:'foot',width:5,walk:.5,span:19,lamps:true,source:'https://lotosgtrk.ru/news/v-astrakhani-otprazdnovali-den-mostov/',guess:'rise, spans, look'}]},
 // Over the railway by the station. Trams of the depot line run here.
 {id:'station',name:'Путепровод у вокзала',axis:[2030,-955,2073,-958,2098,-962,2219,-990.5,2254,-999,2352,-1024.5,2375,-1036,2385,-1050],rows:[1664,3473],phases:[
  {from:1958,form:'beam',width:23,knots:[[0,0],[20,0],[150,5.8],[256,5.8],[354,0],[373,0]],ease:36,grade:.065,earth:[[0,185],[237,373]],lanes:[[-11.5,-1],[1,11.5]],source:'OpenStreetMap: course and width',guess:'year, form, spans, length of the approaches; the clearance over the railway sets the rise'}]},
 // Steel spans 2x90+3x148+2x90 over the main river and 2x127+90 over the town arm,
 // a concrete viaduct of 16x24, an embankment on the island. Passage 9.5+2+9.5 with
 // footways of 2.25 m, 16 m of air below the navigable spans.
 {id:'new',name:'Новый мост',rows:[4,3771,2,1],
  axis:[-1700,-2573,-1685,-2564,-1541,-2495,-1462,-2457,-1368,-2413,-1203,-2335,-839,-2164,-437,-1969,-180,-1845,15,-1752,245,-1645,680,-1439,776,-1403,871,-1375,922,-1364,971,-1356,1084,-1344],phases:[
  {from:1988,form:'beam',width:21,walk:2.25,lanes:[[-10.5,-1],[1,10.5]],source:cruise+'astrakhanskiy-avtomobilnyy-most/',
   guess:'the approach over Solyanka, height of the embankment, side of the 90 m span over the town arm; the steel is set where the map has water, though the footways suggest it lies further east',
   ease:60,grade:.04,far:true,span:24,earth:[[263,570],[1374,1783],[1801,2203],[2931,3050]],
   parts:[{from:570,to:1374,form:'plate',piers:[660,750,898,1046,1194,1284]},{from:2203,to:2547,form:'plate',piers:[2293,2420]}],
   knots:[[0,0],[40,0],[205,6.4],[380,7],[730,20.3],[1230,20.3],[1585,6.8],[1860,6.8],[2200,19.1],[2540,19.1],[3020,0],[3050,0]]}]},
 {id:'new-w1',on:'new',name:'съезд',axis:[-1368,-2413,-1399,-2448,-1409,-2467,-1418,-2498,-1451,-2675],rows:[],phases:[slip(1988,7,.05)]},
 {id:'new-w2',on:'new',name:'съезд',axis:[-1368,-2413,-1404,-2416,-1427,-2412,-1476,-2390,-1611,-2314],rows:[],phases:[slip(1988,7,.05)]},
 {id:'new-i1',on:'new',name:'съезд',axis:[-180,-1845,-173,-1836,-170,-1817,-164,-1807,-148,-1798,-127,-1789,-95,-1799],rows:[],phases:[slip(1988,4,.075)]},
 {id:'new-i2',on:'new',name:'съезд',axis:[-180,-1845,-169,-1844,-144,-1857,-132,-1855,-99,-1836,-95,-1817],rows:[],phases:[slip(1988,4,.075)]},
 // Rail inside the trusses, one road lane outside on each. 55+161+230+161+66+4x55 from
 // the west, the 66 m span lifts between two towers. The river of the map begins 55 m
 // after the first support, so the chain starts there.
 {id:'old',name:'Старый мост',rows:[5,5090,5088,5089,119],
  axis:[-3479,1097,-3412,1155,-3384,1180,-3351,1208,-3200,1336,-3124,1398,-3081,1429,-3052.5,1450,-2543,1825.5,-2507,1852,-2358,1962,-2284,2009,-2239,2028],phases:[
  {from:1952,stands:1952,form:'beam',width:15.4,walk:.5,lanes:[[-7.7,-3.7],[3.7,7.7]],bed:[-3.7,3.7],source:cruise+'astrakhanskiy-avto-zheleznodorozhnyy-most/',
   guess:'heights read off photos to 15 %; approaches: rows 313-120 in the west, 4964 and 5085 in the east; the railway ends with the bridge because its line is not on this map',
   ease:60,grade:.044,far:true,earth:[[0,115],[180,268],[1385,1549]],
   parts:[{from:492,to:547,form:'under',piers:[]},{from:547,to:1099,form:'through',piers:[708,938]},{from:1099,to:1165,form:'lift',piers:[]},{from:1165,to:1385,form:'under',piers:[1220,1275,1330]}],
   knots:[[0,0],[30,0],[390,15.6],[1165,15.6],[1518,0],[1549,0]]}]},
 {id:'old-w1',on:'old',name:'съезд',axis:[-3412,1155,-3428,1132,-3432,1122,-3433,1087],rows:[],phases:[slip(1952,14,.055)]},
 {id:'old-w2',on:'old',name:'съезд',axis:[-3200,1336,-3221,1313,-3238,1283,-3243,1256,-3243,1240,-3232,1204,-3163,1064,-3149,1018],rows:[],phases:[slip(1952,14,.048)]},
 {id:'old-e1',on:'old',name:'съезд',axis:[-2284,2009,-2243,2037],rows:[],phases:[slip(1952,12,.06)]},
 {id:'old-east',name:'Старый мост',rows:[17,2029],axis:[-2239,2028,-2163,2062,-1891,2220,-1794,2283,-1700,2350],phases:[
  {from:1952,form:'beam',width:14,source:osm+'way/36852305',guess:'form, spans, rise and year: only the course is mapped',rise:6.6,grade:.042,ease:50,span:24,earth:[[0,83]]}]},
 {id:'old-ramp',on:'old-east',name:'Старый мост',rows:[21],axis:[-1891,2220,-1733,2383,-1699,2417],phases:[
  {from:1952,form:'beam',width:7,span:20,grade:.033,source:osm+'way/36852305',guess:'form, spans, rise and year: only the course is mapped'}]},
 // 196 x 19 m before the rebuilding of 2019-2021, 178 x 18 m after it on the old piers.
 {id:'militia',name:'Милицейский мост',rows:[8],axis:[-1862,2714.5,-1876,2739,-1882,2777,-1880,2954,-1878,2977,-1882,3008,-1897.2,3040.2],phases:[
  {from:1961,to:2020,form:'beam',width:15.5,span:22,rise:4.6,grade:.05,ease:36,source:rg,guess:'year: over sixty years old in 2021; spans and rise'},
  {from:2021,form:'beam',width:14.5,span:22,rise:4.6,grade:.05,ease:36,screen:true,source:rg,guess:'spans and rise'}]},
 {id:'kirikili',name:'Кирикилинский мост',rows:[182],axis:[6080,-5095,5997,-5242,5953.8,-5320.9],phases:[
  {from:1965,to:2016,form:'beam',width:9,walk:1.5,span:21,rise:4.4,grade:.06,ease:30,source:mk,guess:'form, spans and rise of the first bridge'},
  {from:2017,form:'beam',width:9,walk:1.5,span:21,rise:4.6,grade:.06,ease:30,draw:[84,126],source:mk,guess:'spans, rise and place of the 42 m lifting span'}]}
]

// Walkways inside or beside a building. They cross neither water nor a street here.
export const passages=new Set([3881,3882,3886,4112,4992])

const legs=a=>{
 const at=[0]
 for(let i=2;i<a.length;i+=2)at.push(at.at(-1)+hypot(a[i]-a[i-2],a[i+1]-a[i-1]))
 return at
}
const walk=(axis,at)=>s=>{
 let i=1
 while(i<at.length-1&&at[i]<s)i++
 const t=(s-at[i-1])/(at[i]-at[i-1]),j=2*i
 return [axis[j-2]+(axis[j]-axis[j-2])*t,axis[j-1]+(axis[j+1]-axis[j-1])*t]
}
// Average of a broken line over the window c: the vertical curves of the road.
function smooth(knots,c){
 const sum=[0],h=s=>{
  let i=1
  while(i<knots.length-1&&knots[i][0]<s)i++
  const [a,p]=knots[i-1],[b,q]=knots[i],t=max(0,min(1,(s-a)/(b-a)))
  return {i,v:p+(q-p)*t,t}
 }
 for(let i=1;i<knots.length;i++)sum.push(sum[i-1]+(knots[i][0]-knots[i-1][0])*(knots[i][1]+knots[i-1][1])/2)
 const area=s=>{
  const [a,p]=knots[0],[b,q]=knots.at(-1)
  if(s<=a)return (s-a)*p
  if(s>=b)return sum.at(-1)+(s-b)*q
  const {i,v}=h(s);return sum[i-1]+(s-knots[i-1][0])*(knots[i-1][1]+v)/2
 }
 return s=>(area(s+c/2)-area(s-c/2))/c
}
export function profile(L,{rise=2.4,grade=.085,knots,ease}){
 const c=ease||min(L/4,rise>4?60:7)
 if(!knots){
  const top=min(rise,grade*(L/2-c)),run=top/grade
  knots=[[0,0],[c/2,0],[c/2+run,top],[L-c/2-run,top],[L-c/2,0],[L,0]].filter((k,i,a)=>!i||k[0]>a[i-1][0]+1e-6)
 }
 return {h:smooth(knots,c),c}
}

// Stations [x, z, height] along the axis, only as many as the curve needs.
function lay({axis,...rest}){
 const at=legs(axis),L=at.at(-1),{h,c}=profile(L,rest),list=[]
 const point=walk(axis,at)
 const step=min(8,c/7),marks=[...at]
 for(let s=step;s<L;s+=step)if(at.every(a=>abs(a-s)>.4))marks.push(s)
 marks.sort((a,b)=>a-b)
 const all=marks.map(s=>[s,rest.level?rest.level(s,...point(s),h(s)):LEVEL+h(s)]),tol=rest.rise>4||rest.knots?.03:.008
 for(let i=0,j;i<all.length;i=j){
  list.push(all[i]);j=i+1
  while(j<all.length-1&&!at.includes(all[j][0])){
   const [s,p]=all[i],[S,P]=all[j+1]
   if(all.slice(i+1,j+1).some(([u,q])=>abs(p+(P-p)*(u-s)/(S-s)-q)>tol))break
   j++
  }
 }
 return {s:list.map(a=>a[0]),x:list.map(a=>point(a[0])[0]),z:list.map(a=>point(a[0])[1]),h:list.map(a=>a[1]),length:L}
}
// l and r: edges of the deck off the axis, right of the way it runs is positive.
// lanes: carriageways as [from, to] off the axis.
function deck(spec){
 const d={...spec,...lay(spec)},n=d.x.length
 d.nx=[];d.nz=[]
 for(let i=0;i<n;i++){
  const a=i?atan2(d.z[i]-d.z[i-1],d.x[i]-d.x[i-1]):null,b=i<n-1?atan2(d.z[i+1]-d.z[i],d.x[i+1]-d.x[i]):null
  const u=a??b,v=b??a,m=u+atan2(Math.sin(v-u),Math.cos(v-u))/2,k=1/Math.cos(m-u)
  d.nx.push(-Math.sin(m)*k);d.nz.push(Math.cos(m)*k)
 }
 return d
}

// One deck of today for rows that run side by side, wherever the table is silent.
function plain(roads,used){
 const rows=roads.filter(r=>r[1]&&r[5]>=0&&!used.has(r[5])&&!passages.has(r[5])),out=[]
 const joints=new Map(),key=(x,z)=>round(x)+' '+round(z)
 for(const r of roads)for(let i=0;i<r[2].length;i+=2){
  const k=key(r[2][i],r[2][i+1]);if(!joints.has(k))joints.set(k,[]);joints.get(k).push([r,i])
 }
 const taken=new Set()
 for(const row of rows.sort((a,b)=>b[0]-a[0])){
  if(taken.has(row))continue
  taken.add(row)
  let axis=[...row[2]],lanes=[[-row[0]/2,row[0]/2]],l=-row[0]/2,r=row[0]/2
  const [x,z]=axis,[X,Z]=axis.slice(-2),len=hypot(X-x,Z-z),u=(X-x)/len,v=(Z-z)/len
  for(const other of rows)if(!taken.has(other)){
   const p=other[2],m=[(p[0]+p.at(-2))/2,(p[1]+p.at(-1))/2],along=(m[0]-x)*u+(m[1]-z)*v,off=(m[1]-z)*u-(m[0]-x)*v
   const q=hypot(p.at(-2)-p[0],p.at(-1)-p[1]),turn=abs((p.at(-2)-p[0])*u+(p.at(-1)-p[1])*v)/q
   if(turn<.99||abs(off)>18||abs(along-len/2)>len/4)continue
   taken.add(other);l=min(l,off-other[0]/2);r=max(r,off+other[0]/2)
   if(other[0]>=5)lanes.push([off-other[0]/2,off+other[0]/2])
  }
  lanes=lanes.sort((a,b)=>a[0]-b[0]).reduce((a,b)=>{const e=a.at(-1);if(e&&b[0]<e[1]+.5)e[1]=max(e[1],b[1]);else a.push([...b]);return a},[])
  const L=legs(axis).at(-1),big=L>95&&row[0]>=12,foot=row[0]<5
  if(L<6)continue
  // The approaches use the next street up to its first corner.
  for(const end of [0,1]){
   const e=end?axis.slice(-2):axis.slice(0,2),next=(joints.get(key(...e))||[]).filter(([o])=>o!==row&&!row[2].every((c,i)=>c===o[2][i]))
   if(next.length!==1)continue
   const [[o,i]]=next,p=o[2]
   if(o[1]||i&&i<p.length-2)continue
   let left=big?90:15,line=i?p.flatMap((c,j)=>j%2?[]:[[c,p[j+1]]]).reverse():p.flatMap((c,j)=>j%2?[]:[[c,p[j+1]]])
   const add=[]
   for(let j=1;j<line.length&&left>.5;j++){
    const [a,b]=line[j-1],[c,f]=line[j],q=hypot(c-a,f-b),t=min(1,left/q)
    add.push(a+(c-a)*t,b+(f-b)*t);left-=q
    if((joints.get(key(c,f))||[]).length>1)break
   }
   if(end)axis.push(...add)
   else for(let j=0;j<add.length;j+=2)axis.unshift(add[j],add[j+1])
  }
  const side=foot?.2:row[0]<9?.9:1.75
  out.push(deck({id:'row'+row[5],name:'',rows:[row[5]],form:foot?'foot':'beam',axis,lanes,l:l-side,r:r+side,guess:'form, spans and rise',
   ...L<15?{rise:.45,grade:.06}:big?{rise:6,grade:.045}:foot?{rise:1.5,grade:.08}:{}}))
 }
 return out
}
// The canal bridges of 1817-1925 keep their own drawing in temples.js. Only their
// height is needed here. A road along the ground makes them flat, see crossing().
export function overRoad([,x,z,dx,dz,,,width],roads){
 const l=hypot(dx,dz)
 let wide=width,over='arch'
 for(const [w,bridge,p] of roads)for(let i=2;i<p.length;i+=2){
  const [X,Z,U,V]=p.slice(i-2,i+2),q=hypot(U-X,V-Z),t=((x-X)*(U-X)+(z-Z)*(V-Z))/q/q
  if(t<0||t>1||abs((x-X)*(V-Z)-(z-Z)*(U-X))/q>4||abs((U-X)*dx+(V-Z)*dz)/q/l<.9)continue
  if(bridge||over==='arch')over=bridge?'rail':'flat'
  wide=max(wide,w+.4)
 }
 return {over,wide}
}
export const crossingRise=(over,t)=>.1+(over==='arch'?1.15*Math.sin(Math.PI*t):0)
function canal(year,roads,mine){
 return crossingsAt(year).flatMap(c=>{
  const [name,x,z,dx,dz,from,to]=c,{over,wide}=overRoad(c,roads)
  const l=hypot(dx,dz),a=from-2.5,b=to+2.5,L=b-a,under=mine.deck(x,z)
  if(over==='rail'||under){
   // crossing() draws the railing of the stretch between the banks.
   if(under&&over==='rail'){const s=mine.along(x,z),k=mine.along(x+dx/l,z+dz/l)>s?1:-1;under.bare=[min(s+k*(a-12),s+k*(b+12)),max(s+k*(a-12),s+k*(b+12))]}
   return []
  }
  return [deck({id:'canal '+name,name,form:'',rows:[],drawn:true,l:-wide/2,r:wide/2,lanes:[],axis:[x+dx*a/l,z+dz*a/l,x+dx*b/l,z+dz*b/l],ease:3,level:s=>crossingRise(over,s/L),guess:'see dated.js'})]
 })
}

// A lookup over a set of decks: cells of 16 m with the pieces that touch them.
function field(decks){
 const cells=new Map(),put=(i,j,p)=>{const k=i*65536+j;if(!cells.has(k))cells.set(k,[]);cells.get(k).push(p)}
 for(const d of decks)for(let i=1;i<d.x.length;i++){
  const x=d.x[i-1],z=d.z[i-1],X=d.x[i],Z=d.z[i],len=hypot(X-x,Z-z),far=max(-d.l,d.r)+(d.bank||0)
  const p={d,x,z,u:(X-x)/len,v:(Z-z)/len,len,h:d.h[i-1],k:(d.h[i]-d.h[i-1])/len,first:i===1,last:i===d.x.length-1,at:d.s[i-1]}
  for(let a=floor((min(x,X)-far)/16);a<=floor((max(x,X)+far)/16);a++)for(let b=floor((min(z,Z)-far)/16);b<=floor((max(z,Z)+far)/16);b++){
   // Leave out cells beside a slanting deck.
   const cx=a*16+8-x,cz=b*16+8-z,s=cx*p.u+cz*p.v
   if(abs(cz*p.u-cx*p.v)<far+12&&s>-12-far&&s<len+12+far)put(a,b,p)
  }
 }
 // The highest deck over a point. `more` widens it, for trees and poles.
 function find(x,z,more=0){
  const list=cells.get(floor(x/16)*65536+floor(z/16))
  let best=null,h=-1e9
  if(list)for(const p of list){
   const s=(x-p.x)*p.u+(z-p.z)*p.v,o=(z-p.z)*p.u-(x-p.x)*p.v
   if(o<p.d.l-more||o>p.d.r+more)continue
   const e=.2*abs(o)+more
   if(s<(p.first?-more:-e)||s>p.len+(p.last?more:e))continue
   const y=p.h+p.k*max(0,min(p.len,s))
   if(y>h){h=y;best=p;find.s=p.at+max(0,min(p.len,s));find.o=o}
  }
  find.h=h
  return best
 }
 const at=(x,z)=>find(x,z)?find.h:null
 // Earth or a wall down to the ground, so nobody can be below.
 const solid=(x,z)=>{
  const p=find(x,z)
  if(!p)return false
  const s=find.s
  return find.h<ROOM||!!p.d.earth?.some(([a,b])=>s>=a&&s<=b)
 }
 return {decks,at,solid,
  deck:(x,z)=>find(x,z)?.d||null,
  edge:(x,z)=>{const p=find(x,z);return p?min(find.o-p.d.l,p.d.r-find.o):0},
  along:(x,z)=>find(x,z)?find.s:null,
  near:(x,z,more)=>!!find(x,z,more)}
}

// The height a figure of the street layer stands on. `over` is a road that belongs
// to the bridge. A street below a viaduct stays on the ground.
export const stand=(f,x,z,over)=>{const h=f.at(x,z);return h===null||!over&&!f.solid(x,z)?null:h}

// The floor under the walker. The deck counts only when it is one step away from
// the present floor, so passing below a high bridge does not throw anyone on top.
// jump: the walker was put here and did not walk. wet: water at this point.
export function floorAt(now,h,{solid=false,jump=false,wet=false}={}){
 if(h===null)return 0
 if(!jump&&abs(h-now)<=STEP)return h
 if(solid||h<ROOM)return h
 return jump&&wet?h:0
}

const known=new Map(),all=new Map()
const tableDeck=(row,p)=>{
 const w=p.width/2,side=p.walk??(p.form==='timber'?.2:p.width>=9?1.75:1.1),[l,r]=p.side||[-w-side,w+side]
 return deck({...row,...p,l,r,lanes:p.lanes||[[-w,w]]})
}
// A side road that leaves a high deck starts just below its surface and runs down.
function branch(row,p,main){
 const at=legs(row.axis),L=at.at(-1),point=walk(row.axis,at)
 let out=0
 while(out<L-20&&main.at(...point(out))!==null)out++
 const top=main.at(...point(max(0,out-1)))-LEVEL,run=min(top/p.grade,L-out-12),down=smooth([[0,top],[out+5,top],[out+5+run,0],[L+9,0]],10)
 return tableDeck({...row,ease:14,level:(s,x,z)=>s<out?main.at(x,z)-.05:LEVEL+down(s)-.05*max(0,1-(s-out)/9)},{...p,earth:p.form==='ramp'?[[0,L]]:p.earth})
}
// Bridges of the table alone: enough for the rails, which know no map data.
export function tableAt(year){
 if(!known.has(year)){
  const list=[]
  for(const row of table){
   const p=row.phases.findLast(p=>year>=p.from&&year<=(p.to??9999))
   if(p)list.push(row.on?branch(row,p,field(list.filter(d=>d.id===row.on))):tableDeck(row,p))
  }
  known.set(year,field(list))
 }
 return known.get(year)
}
export function bridgesAt(year,roads){
 if(all.has(year))return all.get(year)
 const drawn=tableAt(year).decks.filter(d=>{
  // Only where a street or a track of that year really runs over it.
  if(d.on)return true
  if(d.stands<=year||year>=1975&&roads.some(r=>d.rows.includes(r[5])))return true
  const i=d.x.length>>1,x=(d.x[i]+d.x[i-1])/2,z=(d.z[i]+d.z[i-1])/2,u=d.x[i]-d.x[i-1],v=d.z[i]-d.z[i-1]
  return overRoad(['',x,z,u,v,0,0,0],roads).over!=='arch'
 })
 const used=new Set(drawn.flatMap(d=>d.rows)),mine=field(drawn)
 const list=[...drawn,...canal(year,roads,mine),...year>=1975?plain(roads,used):[]]
 const tone=new Map(roads.map(r=>[r[5],r[3]]))
 for(const d of list)d.surface=tone.get(d.rows.find(i=>tone.has(i)))
 const f=field(list)
 all.set(year,f);return f
}
