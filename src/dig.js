import {PI,person,wheel,cos,sin,hash} from './figures'
import {channelPath} from './layers'

const oak=0x87502c,split=0xbb874e,soil=0x805034,limb=0x614534
const source='https://ru.wikisource.org/wiki/ЭСБЕ/Варвациев_канал'
export const museum='https://astmuseum.ru/ru/interest/astrakhanskie-traditsii-blagotvoritelnosti-na-primere-kupechestva-i-predprinimateley79Wd/'
// Distances from a fixed elbow of the historic canal. The exact work fronts
// aren't known. The camera stays at this elbow for the successive campaigns.
const i=4,az=Math.atan2(channelPath[i+1]-channelPath[i+3],channelPath[i+2]-channelPath[i])
const x=channelPath[i]+215*cos(az),z=channelPath[i+1]-215*sin(az)
const view={x,z,yaw:1.04,d:40,angle:.35,h:1.36,source}
export const canalViews=[
 {...view,id:'drainage',year:1744,title:'Отвести воду',text:'За кремлём в низине подолгу стояла вода. Землекопы начали выводить её в Волгу. На продолжение работ не хватило денег.',story:'drain'},
 {...view,id:'locks',year:1785,title:'У закрытых шлюзов',x:-592,z:612,d:36,angle:.446,yaw:.13,text:'Ещё в 1770 году концы канала перекрыли плотинами из щебня и свай. Шлюзы почти всегда были закрыты. Через пятнадцать лет город снова получил указ закончить канал. После половодья вода застаивалась и зарастала тиной. В Астрахани собирали деньги по подписке, но удалось расчистить лишь часть Кутума.',source:museum,also:source},
 {...view,id:'piles',year:1810,title:'Брёвна для набережной',text:'Иван Варваци взял на себя расходы на устройство канала. Стенки решили делать деревянными. Купец Кирилл Федоров взялся доставить брёвна для свай из Нижегородской губернии.',source:museum,story:'canalwork'},
 {...view,id:'crossings',year:1817,title:'Шесть мостов',d:160,angle:.51,text:'Волга и Кутум соединились. Между деревянными набережными теперь можно было пройти на лодке, а с берега на берег перебросили шесть мостов. В конце года каналу дали имя Варваци.',story:'canal'},
 {...view,id:'lindens',year:1838,title:'Липы вдоль канала',d:78,angle:.33,text:'После ремонта выровняли землю и высадили вдоль канала липы. По обе стороны воды появилась длинная аллея. Позже здесь проложили дощатые тротуары.',source:'https://ru.wikipedia.org/wiki/Канал_имени_Варвация',story:'promenade'},
 {id:'bakhtemir',year:1874,x:-463,z:-226,h:3.1,yaw:-2.062,angle:.27,d:75,title:'Фарватер к Каспию',place:'Волга · взгляд от города',text:'От Астрахани до взморья начали ставить навигационные вехи. Чтобы морские суда могли подниматься к городу, ниже по течению, в рукаве Бахтемир, в 1874 году начали углублять дно. Первый этап строительства Волго-Каспийского канала занял семнадцать лет.',source:'https://ru.wikipedia.org/wiki/Волго-Каспийский_канал'}
]
function reach(k,year,fn){
 const late=year>=1810
 if(year!==1744&&!(late&&year<1817))return
 for(const a of late?[2,4,6,8]:[2,4]){
  const [u,v,U,V]=channelPath.slice(a,a+4),angle=Math.atan2(v-V,U-u)
  for(const n of a===4?[69,215]:[127]){
   k.push(u+n*cos(angle),.024,v-n*sin(angle),angle)
   fn(late?8:3.5,late,a+n)
   k.pop()
  }
 }
}
export function canalWorks(k,year){
 // Both ends were closed with piles and rubble. Width and bracing are illustrative.
 if(year>=1770&&year<1810)for(let n of [0,channelPath.length-2]){
  const dir=n===0?2:-2,u=channelPath[n],v=channelPath[n+1]
  const angle=Math.atan2(v-channelPath[n+dir+1],channelPath[n+dir]-u)
  k.push(u,.137,v,angle)
  for(const s of [-1,1]){
   for(let j=0;j<68;j++){
    const d=9.6+hash(j+2)*4.34,h=.387+hash(j*24)*.87
    k.part('t',-3+j*.827,h*.29,s*d,.455,h,.343,j%3?0x8c853c:0x72803c,.29*cos(j))
   }
   for(let x=3;x<44;x+=7)k.egg(x,-.29,s*(16+sin(x)),10,.93,6,0x9a8b55)
  }
  for(const s of [-1,1]){
   for(let j=0;j<20;j++){
    const q=s*(3.25+j*.29)
    for(let i=0;i<5;i++){
     k.egg(18.64+i*.774,.31,q,.991,.78+.91*hash(i*51+j),.71,(i+j)%3?0x837464:0xa99b86)
    }
    for(let x of [18.26,22.07])k.part('c',x,.697,q,.251,1.52+hash(j)*.214,.251,limb)
   }
   for(let j=0;j<11;j++)k.box(20,.84,s*(.146+j*.284),.23,1.735,.27,j%2?oak:limb)
   for(let h of [.164,1.47])k.box(20,h,s*1.6,.47,.165,3.246,split)
   k.rod([20.19,.25,s*.11],[20.19,1.4,s*3.1],.141,split)
   k.box(20,1.28,s*3.189,.433,2.644,.384,limb)
  }
  k.pop()
 }
 reach(k,year,(r,late,seed)=>{
  for(let side of [-1,1]){
   k.push(0,0,r*side,side>0?0:PI)
   for(let j=0;j<20;j++){
    const u=j*2.52-25
    k.egg(u,.115,7+hash(j+seed)*2.12,3+hash(j)*4,1.3+hash(j+13)*2.7,3.8,j%3?soil:0x9d6943)
    k.egg(u,.045,.58,4.4,.32,1.49,j%3?0xab7852:0xb58257)
   }
   for(let j=0;j<11;j++)k.box(3.12+j*.316,.176,2.77,.298,.12,4.58,hash(j)<.6?split:oak)
   if(late){
    const len=side>0?27:18
    for(let n=0;n<len;n++){
     k.part('c',n-19,.44+hash(n)*.19,.14,.245,1.31+hash(n)*.38,.245,limb)
     k.part('c',n-19,1.093+hash(n)*.38,.14,.25,.024,.25,split)
    }
    for(let n=0;n<6;n++)k.box(-19.5+len/2,.153+n*.186,.023,len,.181,.18,n%2?oak:split)
    for(let n=0;n<7;n++)k.rod([-14,.18+.309*(n%2),3+n*.24],[-6,.18+.309*(n%2),3+n*.24],.36,n%2?oak:limb)
   }
   k.push(-1,0,3,-.48)
   wheel(k,.55,.365,0,.365,0,true)
   for(let s of [-1,1]){
    k.box(-.33,.68,s*.316,2.35,.076,.084,oak,-.16)
    k.box(-.44,.38,s*.24,.078,.796,.081,limb)
    k.box(.03,.87,s*.36,1.18,.39,.057,split)
   }
   for(let s of [-1,1])k.box(.027+s*.542,.87,0,.058,.41,.72,oak)
   k.box(.03,.71,0,1.04,.1,.713,oak);k.egg(0,.962,0,1.04,.39,.712,soil);k.pop()
   k.pop()
  }
 })
}
export function excavate(k,year,t,cp,visible){
 if(Math.hypot(cp.x-x,cp.z-z)>1500)return
 reach(k,year,(r,late,seed)=>{
  for(let side of [-1,1]){
   k.push(0,.062,r*side,side>0?0:PI)
   for(let j=0;j<6;j++){
    const u=10+j*2.215,phase=t+hash(j+seed+side)*2
    k.push(u,0,1.5+hash(j)*.83,1.17+.58*hash(j+5))
    person(k,j*3+9,year,phase,null,'work')
    const lift=.48+.41*cos(phase*4)
    k.rod([.363,1.22+.34*cos(phase*4),0],[.843,lift,0],.052,limb)
    k.box(.859,lift,0,.064,.291,.242,0x53504c,.35)
    k.pop()
   }
   // Steps keep growing on the way back, so the carrier never walks backwards.
   const f=t*1.1+side*7,v=18*sin(.068*f),lap=Math.floor(.068*f/PI+.5)
   k.push(v,0,5.55,cos(.068*f)>0?0:PI)
   person(k,14,year,t,36*lap+(lap%2?-v:v),'trade');k.box(.4,1.15,0,.39,.36,.64,split);k.pop()
   k.pop()
  }
 })
}
