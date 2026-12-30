// Who stood and worked where in 1896-1900. One row is one group.
// Sources: А. Н. Штылько, «Иллюстрированная Астрахань», 1896, pages 38, 44, 52, 54
// (sheets sh86, sh92, sh100, sh102) and his plan, sheet sh183. А02: «Астрахань
// и Астраханская губерния», 1902, p. 3-4. ВА: «Вся Астрахань», 1905.
// The place and the trade come from the source. The exact spot inside a place,
// the head count, goods and poses are условно. The model shows summer, so Kazakhs
// have no camels here: Shtylko p. 44 saw them ridden in the streets all winter.
import {person,animal,cart,hash,mod,sin,cos,PI,TAU} from './figures'

// x, z in metres, the middle of the group. heading: 0 looks east, PI/2 north.
// row: side by side, 'gap' apart. ring: facing one another. haul: walking a loop
// between the group's point and 'to', loaded one way and empty on the way back.
// cart: standing carts, one per count. horses: standing horses.
// role null is a townsman of the year. A list of roles is dealt out in order.
const both=[1896,1900]
export const groups=[
 // Большие Исады: the open ground between the street, the Kutum and the Red Bridge
 // (roads 'Большие Исады' and 'Красный мост', story point 1841,274).
 {id:'greens',years:both,place:'Большие Исады',x:1864,z:291,heading:1.94,who:'Татары с зеленью',role:'tatar',pose:'trade',form:'row',gap:2.3,count:3,goods:'greens',source:'Штылько, с. 38'},
 {id:'churek',years:both,place:'Большие Исады',x:1869.6,z:288.6,heading:1.94,who:'Чурешник',role:'tatar',pose:'talk',form:'row',gap:2.3,count:1,goods:'churek',source:'Штылько, с. 38'},
 {id:'buyers',years:both,place:'Большие Исады',x:1863.1,z:288.7,heading:-1.2,who:'Покупатели',role:[null,'tatarwoman',null,'tatar'],pose:'stand',form:'row',gap:1.7,count:4,source:'Штылько, с. 38. Состав покупателей условен'},
 {id:'shops',years:both,place:'Большие Исады, у торгового дома',x:1858.4,z:307.4,heading:.359,who:'Персы у своих товаров',role:'persian',pose:['stand','trade','stand'],form:'row',gap:3.4,count:3,goods:'wares',source:'Штылько, с. 38: персы с товарами в лавочках. Лавки не найдены, место у стены условно'},
 {id:'shopBuyers',years:both,place:'Большие Исады, у торгового дома',x:1860.4,z:306.6,heading:-2.783,who:'Покупатели',role:[null,'tatar'],pose:['stand','talk'],form:'row',gap:3.3,count:2,source:'Условно'},
 {id:'crowd',years:both,place:'Большие Исады',x:1868.6,z:296.4,heading:0,who:'Горожане на рынке',role:null,pose:['stand','talk'],form:'ring',count:4,source:'Штылько, с. 38: утренняя базарная суета'},
 {id:'melons',years:both,place:'Большие Исады',x:1880,z:299,heading:1.2,who:'Черепашинская телега с верблюдом',role:'cherepakha',pose:'sit',form:'cart',count:1,cart:{animal:'camel',driver:'cherepakha',load:'melons'},source:'Штылько, с. 38'},
 {id:'bullcart',years:both,place:'Большие Исады',x:1887.6,z:309,heading:2.5,who:'Черепашинская телега с быком',role:'cherepakha',pose:'sit',form:'cart',count:1,cart:{animal:'bull',driver:'cherepakha',load:'sacks'},source:'Штылько, с. 38'},
 {id:'cherepakha',years:both,place:'Большие Исады',x:1875.6,z:302,heading:2.6,who:'Женщины из Черепахи',role:'cherepakha',pose:['talk','stand'],form:'row',gap:1.9,count:2,goods:'melons',source:'Штылько, с. 38: возят сельские продукты на продажу'},

 {id:'melonBuyer',years:both,place:'Большие Исады',x:1874,z:300.8,heading:-.54,who:'Покупатель',role:null,pose:'talk',form:'row',count:1,source:'Условно'},

 // Конный базар. Named on the plan of 1896 (sh183), south-west of the hippodrome.
 // Read off that plan with its 50 control points: good to about 100 m.
 {id:'kazakhs',years:both,place:'Конный базар',x:1620,z:-1011,heading:0,who:'Казахи',role:'kazakh',pose:['talk','stand','stand'],form:'ring',count:4,source:'Штылько, с. 44 и план. Летом базар тише, чем зимой'},
 {id:'horses',years:both,place:'Конный базар',x:1626,z:-1016,heading:2.1,who:'Лошади на продажу',role:null,pose:'stand',form:'horses',gap:2.4,count:5,source:'Штылько, с. 44'},
 {id:'horsebuyers',years:both,place:'Конный базар',x:1622.6,z:-1021.4,heading:-1.04,who:'Покупатели лошадей',role:['tatar',null],pose:['stand','talk'],form:'row',gap:1.5,count:2,source:'Условно'},

 // Пароходная улица: north along the Volga from the Commercial Bridge (road
 // 'Коммерческий мост'), past the waterworks. The piers there are in piers.js.
 {id:'porters',years:both,place:'Пароходная улица',x:234,z:-752,to:[256,-748],heading:0,who:'Персы-крючники',role:'porter',pose:'load',form:'haul',count:6,goods:'sacks',source:'Штылько, с. 52'},
 {id:'contractor',years:both,place:'Пароходная улица',x:251,z:-742.6,heading:2.2,who:'Подрядчик-перс',role:'persian',pose:'stand',form:'row',gap:1,count:1,source:'Штылько, с. 52'},
 {id:'drays',years:both,place:'Пароходная улица',x:265,z:-746,heading:-.6,who:'Ломовые извозчики',role:'carter',pose:'sit',form:'cart',gap:5,count:2,cart:{animal:'horse',driver:'carter',load:'bales'},source:'Штылько, с. 52: у моста непрерывная езда ломовых и легковых'},
 {id:'pierCabs',years:both,place:'Пароходная улица',x:283,z:-722,heading:-.9,who:'Легковые извозчики',role:'cabman',pose:'sit',form:'cart',gap:4.4,count:2,cart:{animal:'horse',driver:'cabman',load:'carriage'},source:'Штылько, с. 52'},
 {id:'arrivals',years:both,place:'Пароходная улица',x:274,z:-731,heading:0,who:'Приезжие',role:null,pose:['talk','stand'],form:'ring',count:4,source:'Штылько, с. 52: персы обращают на себя внимание приезжих'},

 // The modelled landing of the «Самолёт» company, see riverbank() in river.js.
 {id:'samoletPorters',years:both,place:'Пристань «Самолёт»',x:-409,z:-212,to:[-394,-196],heading:0,who:'Персы-крючники',role:'porter',pose:'load',form:'haul',count:5,goods:'bales',source:'Штылько, с. 52: персы-грузчики при пристанях пароходных обществ. Про эту пристань отдельно не сказано'},
 {id:'samoletCabs',years:both,place:'Пристань «Самолёт»',x:-382,z:-211,heading:-.95,who:'Легковые извозчики',role:'cabman',pose:'sit',form:'cart',gap:4.4,count:2,cart:{animal:'horse',driver:'cabman',load:'carriage'},source:'Условно, по аналогии с Пароходной'},
 {id:'samoletPeople',years:both,place:'Пристань «Самолёт»',x:-393,z:-212,heading:0,who:'Пассажиры',role:null,pose:['stand','talk','stand'],form:'ring',count:3,source:'Условно'},

 // The wooden arch behind pier no. 17, see archway.js.
 {id:'archCabs',years:both,place:'Порт, у арки',x:-1039.4,z:241.0,heading:-.92,who:'Легковые извозчики',role:'cabman',pose:'sit',form:'cart',gap:4.4,count:2,cart:{animal:'horse',driver:'cabman',load:'carriage'},source:'Условно, по аналогии с Пароходной'},
 {id:'archPeople',years:both,place:'Порт, у арки',x:-1050.2,z:246.6,heading:0,who:'Приезжие',role:null,pose:['talk','stand'],form:'ring',count:3,source:'Условно'},

 // Square at the town scales, opposite the kremlin. The print of 1896 (sh102)
 // already has five cabs and a crowd in streetPlate.js: only add to its empty side.
 {id:'weighing',years:both,place:'Городские весы',x:170,z:-168,heading:.5,who:'Ломовой у городских весов',role:'carter',pose:'sit',form:'cart',gap:5,count:1,cart:{animal:'horse',driver:'carter',load:'sacks'},source:'Штылько, с. 54, снимок: телеги на площади'},
 {id:'carters',years:both,place:'Городские весы',x:166,z:-173,heading:0,who:'Возчики',role:'carter',pose:['talk','stand'],form:'ring',count:3,source:'Штылько, с. 54'},
 {id:'cabstand',years:[1900,1900],place:'Городские весы',x:172,z:-188,heading:.55,who:'Легковые извозчики',role:'cabman',pose:'sit',form:'cart',gap:4.6,count:2,cart:{animal:'horse',driver:'cabman',load:'carriage'},source:'Штылько, с. 54, снимок. На 1900 год перенесено'},
 {id:'cabmen',years:both,place:'Городские весы',x:162,z:-181,heading:0,who:'Извозчики в ожидании',role:'cabman',pose:['talk','stand'],form:'ring',count:2,source:'Штылько, с. 54, снимок'},

 // The Kutum between Sapozhnikov Bridge and the Volga, by the landing in river.js.
 {id:'fishermen',years:both,place:'Берег Кутума',x:822,z:-390.4,heading:2.57,who:'Ловцы чинят сеть',role:'fisherman',pose:'sit',form:'row',gap:1.7,count:3,goods:'net',source:'Штылько, с. 52: Кутум полон лодок ловцов. Починка сети условна'},
 {id:'catch',years:both,place:'Берег Кутума',x:835,z:-381.6,heading:0,who:'Ловцы',role:'fisherman',pose:['talk','stand'],form:'ring',count:3,source:'Штылько, с. 52'},
 {id:'waterMelons',years:both,place:'Берег Кутума',x:845,z:-374.6,heading:-1.1,who:'Торг арбузами с лодок',role:['fisherman','tatar'],pose:'trade',form:'row',gap:2.5,count:2,goods:'melons',source:'Штылько, с. 52: летом подвоз арбузов и дынь'},
 {id:'water',years:both,place:'Берег Кутума',x:795,z:-400.4,heading:-.575,who:'Водовоз',role:'watercarrier',pose:'sit',form:'cart',count:1,cart:{animal:'horse',driver:'watercarrier',load:'barrel'},source:'ВА: 48 водовозов в 1903. Место условно'},

 {id:'square',years:both,place:'Екатерининская у площади',x:349,z:40.5,heading:0,who:'Горожане за разговором',role:null,pose:['talk','stand','stand'],form:'ring',count:3,source:'Условно'}
]

const pace=1.02,bend=.75
// Everybody and everything of a group at time t. person() and cart() look along
// their own x, so heading h points to (cos h, -sin h).
export function members(g,t=0){
 const {x,z,heading:h,form,count,gap=2}=g,out=[]
 const at=(f,s,a,more)=>out.push({x:x+f*cos(h)+s*sin(h),z:z-f*sin(h)+s*cos(h),heading:a,...more})
 for(let i=0;i<count;i++){
  const role=Array.isArray(g.role)?g.role[i%g.role.length]:g.role
  const pose=Array.isArray(g.pose)?g.pose[i%g.pose.length]:g.pose
  const what=form==='cart'?'cart':form==='horses'?'horse':'person',base={what,i,role,pose}
  if(form==='haul'){
   // A narrow loop with round ends, so nobody turns on the spot or walks backwards.
   const dx=g.to[0]-x,dz=g.to[1]-z,len=Math.hypot(dx,dz),lap=2*len+TAU*bend,d=pace*t+i*lap/count,u=mod(d,lap)
   const a=Math.atan2(-dz,dx),half=len+PI*bend
   let f,s,turn=0
   if(u<len){f=u;s=bend}
   else if(u<half){turn=(u-len)/bend;f=len+bend*sin(turn);s=bend*cos(turn)}
   else if(u<half+len){turn=PI;f=half+len-u;s=-bend}
   else{turn=PI+(u-half-len)/bend;f=bend*sin(turn);s=bend*cos(turn)}
   out.push({...base,x:x+f*cos(a)+s*sin(a),z:z-f*sin(a)+s*cos(a),heading:a+turn,pose:u<len?g.pose:'',steps:d})
  }else if(form==='ring'){
   const a=TAU*(i+.3*hash(i*5+count))/count,r=count<3?.52:.36+.2*count
   at(r*cos(a),-r*sin(a),h+a+PI,base)
  }else{
   const s=(i-(count-1)/2)*gap,loose=form==='row'
   at((loose?.24:.5)*(hash(i*3+x)-.5),s,h+(loose?.3:.16)*(hash(i*7+z)-.5),base)
  }
 }
 // Goods on the ground: in front of each seller, or a heap at both ends of a haul.
 if(form==='haul'){
  const dx=g.to[0]-x,dz=g.to[1]-z,l=Math.hypot(dx,dz)
  for(const [X,Z,s] of [[x,z,-1],[...g.to,1]])out.push({what:'goods',i:s,heap:true,x:X+s*dx/l*2.1,z:Z+s*dz/l*2.1,heading:Math.atan2(-dz,dx)})
 }else if(g.goods)for(const p of out.slice())out.push({what:'goods',i:p.i,x:p.x+.92*cos(p.heading),z:p.z-.92*sin(p.heading),heading:p.heading})
 return out
}
// Floor space as [x,z,radius], for the checks.
export const floor=p=>p.what==='cart'?[-1,.5,2,3.4,4.4].map(f=>[p.x+f*cos(p.heading),p.z-f*sin(p.heading),.9]):[[p.x,p.z,p.what==='horse'?1.3:p.heap?1.3:p.what==='goods'?.6:.45]]

const jute=0xc2a36b,plank=0x9c6b40,leaf=[0x4f7a35,0x7f9c3f,0x3f6a34],cloths=[0x9a3f3a,0x2f5f70,0xb98238,0x55406a]
function goods(k,kind,i,heap){
 if(heap){
  for(let j=0;j<9;j++){
   // Six at the bottom, two across them and one on top.
   const y=j<6?0:j<8?1:2,x=j<6?(j%2)*.7-.35:0,z=j<6?Math.floor(j/2)*.5-.5:j<8?(j-6.5)*.52:0
   if(kind==='bales'){k.box(x,.24+y*.45,z,.66,.44,.44,j%3?0xb79668:0x8d7350);k.box(x,.24+y*.45,z,.07,.46,.46,plank)}
   else k.egg(x,.22+y*.32,z,.78,.42,.5,j%2?jute:0xd2b886)
  }
  return
 }
 if(kind==='melons'){
  for(let j=0;j<10;j++)k.egg(j<7?(j%2)*.3-.1:.05,j<7?.15:.4,(j<7?j-3:(j-8)*1.8)*.24,.3,.29,.32,j%3?0x4d6d2c:0x7d8a35)
  return
 }
 if(kind==='net'){
  k.egg(.05,.12,0,.95,.26,1.5,0x9a8f74);k.egg(.2,.2,.2,.6,.24,.8,0x857a60)
  for(let j=0;j<5;j++)k.part('l',.42-.04*j,.2,j*.3-.6,.09,.09,.09,0xd9b070)
  // What the mender sits on.
  k.box(-.98,.23,0,.34,.44,.42,plank);return
 }
 // A tray on two crates, low enough to see the seller.
 for(const s of [-1,1])k.box(0,.27,s*.42,.46,.52,.3,plank)
 k.box(0,.56,0,.7,.06,1.25,kind==='wares'?cloths[mod(i,4)]:0xc89a62)
 if(kind==='greens')for(let j=0;j<8;j++)k.part('l',(j%2)*.3-.15,.68,Math.floor(j/2)*.29-.44,.28,.26,.28,leaf[(i+j)%3])
 if(kind==='churek')for(let j=0;j<6;j++)k.part('t',(j%2)*.32-.16,.62+.04*(j%3),Math.floor(j/2)*.38-.38,.34,.06,.34,0xcf9550)
 if(kind==='wares'){
  for(let j=0;j<4;j++)k.rod([-.26,.66,j*.27-.4],[.26,.66,j*.27-.4],.17,cloths[(i+j)%4])
  k.box(-.05,.78,.06,.3,.08,.36,0xd8c090)
 }
}
export function folk(k,year,t,cp,visible){
 if(year<1896||year>1900)return
 const reach=cp.y<10?130:285
 for(const [n,g] of groups.entries()){
  if(year<g.years[0]||year>g.years[1])continue
  const far=Math.hypot(g.x-cp.x,g.z-cp.z)
  if(far>reach||!visible(g.x,g.z))continue
  const close=far<52&&cp.y<40
  for(const p of members(g,t)){
   // Do not draw a figure around the walker's own eyes.
   if(cp.y<3&&Math.hypot(p.x-cp.x,p.z-cp.z)<.9)continue
   // Steps are counted in the figure's own scale, or the feet slide.
   const id=n*31+p.i*7+7,size=p.what==='person'?.93+.09*hash(id):1
   k.push(p.x,.008,p.z,p.heading,size)
   if(p.what==='goods')goods(k,g.goods,p.i,p.heap)
   else if(p.what==='horse')animal(k,id,'horse',t+id,null,close,true)
   else if(p.what==='cart')cart(k,id,year,t,0,g.cart.load!=='carriage',true,g.cart)
   else person(k,id,year,t,p.steps==null?null:p.steps/size,p.pose,close,null,p.role)
   k.pop()
  }
 }
}

// Passers-by. About one in four gets a role, dealt by street: [role,weight].
// Weights are условно. The streets follow Shtylko p. 38 and 52 and А02 p. 3-4.
const market=[['tatar',4],['tatarwoman',2],['cherepakha',2],['persian',2]]
const water=[['fisherman',4],['tatar',2],['kalmyk',1],['carter',2]]
const passing={
 'Большие Исады':market,'Красный мост':market,
 'Красная набережная':water,'Сапожниковский мост':water,
 'Вдоль Волги':[['porter',4],['persian',2],['fisherman',2],['tatar',1]],
 'Коммерческий мост':[['porter',3],['carter',2],['persian',2],['tatar',2]],
 'Никольская':[['persian',3],['tatar',3],['cabman',1],['tatarwoman',1]]
}
const anywhere=[['tatar',4],['tatarwoman',2],['persian',2],['carter',1],['kalmyk',1],['kazakh',1]]
// Махалла, the Tatar quarter south of the canal: street names of kriusha.json west of
// x 1096 (today's Darwina), its border with the Kriusha grid. Here one in two. условно.
const mahalla=new Set(['1-я Татарская и 1-я Армянская','Бело-Мечетная и Кирочная','2-я Мечетная и Петропавловская','Агабабовская','Персидская','1-я Бакалдинская','Измайловская','2-я Бакалдинская','Всеволожская','Адмиралтейская','Старо-Заливная','Паробичебугорная'])
const quarter=[['tatar',5],['tatarwoman',4],['carter',1]]
export function passer(year,street,n,x=0){
 if(year<1896||year>1900)return null
 const home=x<1096&&mahalla.has(street)
 if(hash(n*2.31+5)>=(home?.5:.25))return null
 const list=home?quarter:passing[street]||anywhere
 let r=hash(n*1.77+3)*list.reduce((a,b)=>a+b[1],0)
 for(const [role,w] of list)if((r-=w)<0)return role
 return list[0][0]
}
// Street carts. А02: camels in creaking carts often fill the streets. Shtylko p. 38:
// women from Черепаха drive a camel or a bull. One cart in six has a camel, 'bull'
// marks the only one with a bull. Shares and loads are условно.
// 1809: 150 cabmen for passengers and 100 for goods, so three in five are droshkies.
// Their drivers dress by year: the police uniform is only described later.
export function harnessed(year,n,loaded,bull){
 if(year>=1809&&year<1862){
  const goods=hash(n*2.7+3)>=.6
  return {animal:'horse',load:goods?hash(n*3.1)<.55?'sacks':'bales':'droshky'}
 }
 if(year<1896||year>1900)return undefined
 if(!loaded)return {animal:'horse',driver:'cabman',load:'carriage'}
 if(bull)return {animal:'bull',driver:'cherepakha',load:'melons'}
 if(hash(n*1.9+7)<1/3)return {animal:'camel',driver:'cherepakha',load:hash(n*5.3)<.6?'melons':'sacks'}
 const load=['sacks','bales','sacks','bales','barrel'][Math.floor(hash(n*3.1)*5)]
 return {animal:'horse',driver:load==='barrel'?'watercarrier':'carter',load}
}
