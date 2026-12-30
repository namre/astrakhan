// Landing stages of the Volga, one table for the drawing, the views and check.mjs.
// Places come from three plans: of 1896 (legend, nos. 2, 11-18 and 84-92), Rudnev's of 1901
// and Moskvich's of 1912. Each is set on the bank of the model. Those below the port and on
// the right bank are only named along the bank on the plan of 1901: rough:true, the order is
// known, the spot is not.
// x, z is a point of the bank, yaw turns local x upstream and local z inland.
// Known: the owner, the place, the years of the plan. Assumed: size, colour, vessels.
import {PI} from './figures'
import {archway} from './archway'
const commons='https://commons.wikimedia.org/wiki/File:'
export const plan1896=commons+'Astrakhan_plan_1896.jpg',plan1912=commons+'Astrakhan_plan_1912.jpg'
export const plan1901='https://www.etomesto.ru/map-astrahan_1901-center/',suburbs1901='https://www.etomesto.ru/map-astrahan_1901/'
const old=[1890,1898],mid=[1899,1906],late=[1907,1917]
const red=0xb8402e,navy=0x1f465e,green=0x43736a,ochre=0xd5ad71,light=0xfaf3dd,brown=0x9a6a45
const paints=[light,ochre,brown],flags=[navy,red,green]
const row=(source,rough)=>([id,name,x,z,yaw,l,more],i)=>({id,name,x,z,yaw,years:mid,l,decks:1,paint:paints[i%3],flag:flags[(i>>1)%3],source,rough,...more})
const centre=[
 ['tumanyants-1901','Туманьянц',593.3,-1563.9,1.22,30,{barge:true}],
 ['nadezhda-155','Надежда',536,-1410.5,1.16,22],
 ['eastern-1901','Восточное общество',471,-1259.5,1.16,30,{barge:true}],
 ['nadezhda-157','Надежда',420.3,-1141.7,1.16,26],
 ['orekhov-1901','Орехов',375,-1048.6,1.09,26],
 ['volga-1901','По Волге',324.3,-951.8,1.09,30,{decks:2,ship:true}],
 ['nadezhda-160','Надежда',282,-871,1.09,26],
 ['nadezhda-161','Надежда',238.6,-798.9,.94,22],
 ['kazanov','Казанов',-111.6,-466,.74,18],
 ['merchants-1901','Купеческие пароходы',-149.3,-433.2,.69,20],
 ['fadeev','Фадеев',-183.2,-405.8,.68,16],
 ['kuznetsov','Кузнецов',-234.7,-364.3,.68,14],
 ['rodionov','Родионов',-270.7,-335.3,.68,14],
 ['nobel-1901','Нобель',-562.2,-117.7,.57,22],
 ['ways-1901','Пути сообщения',-654.1,-56.7,.58,26],
 ['crossing-1901','Городской перевоз',-772.6,19.3,.51,20],
 ['akhtuba-1901','Ахтубинское общество',-819.4,46.1,.57,18]
].map(row(plan1901,false))
// The ferry of the right bank lay at -2000,-276 on the plan. It moved 50 m out with the
// shore: the waterworks of 1911 still stands on that spot.
const suburbs=[
 ['customs','Таможня',-1259.1,358.9,.69],['bekunov','Бекунов',-1350.5,434,.69],
 ['fishery-board','Рыбное управление',-1420.3,491.4,.69],['kuznetsov-spit','Кузнецов',-1469.9,532.2,.69],
 ['chetvergov','Четвергов',-1519.6,579.8,.7],['chuchin','Наследники Чучина',-1559.3,677.1,.79],
 ['delvig','Дельвиг',-1622.3,741,.79],['paremuzov','Паремузов',-1865.5,1089.3,1.15],
 ['ways-spit','Пути сообщения',-1887,1138,1.15],['yaroslavl','Ярославская мануфактура',-1954.2,1263.6,.97],
 ['oka','Ока',-2478.4,2172.1,1.15],
 ['gubin','Лесная пристань Губиных',-1679.6,-1483.1,-1.8,{timber:true}],['minaev','Лесная пристань Минаева',-1718.5,-1267.5,-1.69,{timber:true}],
 ['rygalovka','Рыгаловка',-1771.2,-988.8,-1.63],['khlebnikov','Хлебников',-1814.4,-752,-1.84],
 ['shashkov','Лесная пристань Шашкова',-1845,-602.3,-2.46,{timber:true}],['common','Общая пристань',-1958.3,-344.3,-2.11],
 ['crossing-right','Перевоз',-1957,-249.8,-2.11],['adamov','Лесная пристань Адамова',-2071,-135.4,-2.01,{timber:true}],
 ['sennaya','Сенная',-2275.7,198.4,-2.21],['markova','Маркова',-2617,692.3,-2.18],
 ['kuznetsov-right','Кузнецов',-2694.2,802.1,-2.18],['orekhov-right','Орехов',-2765.1,894,-2.25],
 ['novenkaya','Кавказ и Меркурий, «Новенькая»',-2843.1,991,-2.25]
].map(([id,name,x,z,yaw,more])=>[id,name,x,z,yaw,14,more]).map(row(suburbs1901,true))
export const piers=[
 // The company left the port garden to the town as pier no. 17. Two decks on the postcards.
 {id:'caucasus',name:'Кавказ и Меркурий',x:-1075,z:209,yaw:0.65,years:[1871,1917],l:38,decks:2,paint:light,flag:navy,ship:true,source:plan1896,also:plan1912},
 {id:'crossing',name:'Городской перевоз',x:-829.6,z:55.6,yaw:0.42,years:old,l:16,decks:1,paint:brown,flag:green,source:plan1896},
 {id:'tinaki',name:'Перевоз на Тинаки',x:-760,z:12,yaw:0.52,years:old,l:16,decks:1,paint:ochre,flag:green,source:plan1896},
 {id:'nobel',name:'Нобель',x:-482,z:-169,yaw:0.57,years:old,l:20,decks:1,paint:light,flag:navy,source:plan1896},
 {id:'merchants',name:'Купеческие пароходы',x:76,z:-637,yaw:0.69,years:old,l:20,decks:1,paint:ochre,flag:red,source:plan1896},
 {id:'swan',name:'Лебедь',x:232,z:-790,yaw:1.18,years:old,l:20,decks:1,paint:light,flag:light,source:plan1896},
 {id:'masis',name:'Масис',x:284,z:-873,yaw:1.07,years:old,l:24,decks:1,paint:ochre,flag:red,source:plan1896},
 {id:'volga',name:'По Волге',x:334,z:-966,yaw:1.1,years:old,l:30,decks:2,paint:light,flag:red,ship:true,source:plan1896},
 {id:'orekhov',name:'Андрей Орехов сыновья',x:368,z:-1032,yaw:1.1,years:old,l:20,decks:1,paint:brown,flag:navy,source:plan1896},
 {id:'zeveke',name:'Зевеке',x:391,z:-1078,yaw:1.1,years:old,l:24,decks:1,paint:light,flag:green,source:plan1896},
 {id:'eastern',name:'Восточное общество',x:423,z:-1148,yaw:1.15,years:old,l:24,decks:1,paint:ochre,flag:navy,barge:true,source:plan1896},
 {id:'druzhina',name:'Дружина',x:470,z:-1257,yaw:1.19,years:old,l:24,decks:1,paint:light,flag:red,source:plan1896},
 {id:'tumanyants',name:'Туманьянц',x:549,z:-1443,yaw:1.25,years:old,l:20,decks:1,paint:brown,flag:green,barge:true,source:plan1896},
 {id:'sapozhnikov',name:'Сапожников',x:583,z:-1529,yaw:1.16,years:old,l:20,decks:1,paint:ochre,flag:navy,source:plan1896},
 {id:'akhtuba',name:'Ахтубинское общество',x:-845,z:58,yaw:0.58,years:late,l:20,decks:1,paint:light,flag:green,source:plan1912},
 {id:'crossing-1912',name:'Перевоз',x:-785,z:26,yaw:0.5,years:late,l:18,decks:1,paint:brown,flag:green,source:plan1912},
 {id:'ways',name:'Пути сообщения',x:-662,z:-52,yaw:0.59,years:late,l:18,decks:1,paint:light,flag:navy,source:plan1912},
 {id:'nobel-1912',name:'Нобель',x:-572,z:-111,yaw:0.57,years:late,l:20,decks:1,paint:light,flag:navy,source:plan1912},
 {id:'nadezhda-1',name:'Надежда',x:233,z:-792,yaw:1.15,years:late,l:18,decks:1,paint:ochre,flag:red,source:plan1912},
 {id:'nadezhda-2',name:'Надежда',x:281,z:-868,yaw:1.07,years:late,l:28,decks:1,paint:ochre,flag:red,barge:true,source:plan1912},
 {id:'volga-1912',name:'По Волге',x:324,z:-947,yaw:1.1,years:late,l:30,decks:2,paint:light,flag:red,ship:true,source:plan1912},
 {id:'nadezhda-3',name:'Надежда',x:407,z:-1112,yaw:1.14,years:late,l:26,decks:1,paint:ochre,flag:red,source:plan1912},
 ...centre,...suburbs
]
// The floating river station of the slides of 1986 and 1997. Its first year and the exact
// berth are unknown: the two camera points differ by 400 m, it stands between them.
export const floating={x:-990,z:144,yaw:0.65,years:[1980,1997],l:46,w:17,source:'https://pastvu.com/p/572498'}
export const arch={years:[1872,1917],z:36}
export const on=(o,year)=>year>=o.years[0]&&year<=o.years[1]
export const piersAt=year=>piers.filter(p=>on(p,year))
// The Samolyot stage of river.js: at no. 28 of the plan of 1901, 10 m from its place in 1912.
// The plan of 1896 has it about 110 m farther down.
export const samolyot={years:[1896,1917],yaw:.652}
export const samolyotAt=year=>year<1899?[-578,-117]:[-491,-183]
// Pontoon and vessel as rectangles [x, z, half length, half width] of the local frame.
export const hulls=p=>[[0,-9,p.l/2,3.6],...(p.ship?[[4,-19.5,27,4.4]]:p.barge?[[2,-18,19,4]]:p.timber?[[0,-16.8,10,3.4]]:[])]
const wood=0x8a5a3a,deck=0xc99a68,tar=0x392e2c,glass=0x4a6a72,iron=0x4a4f52
function posts(k,l,y,h,z,n,paint){for(let i=0;i<=n;i++)k.box((i/n-.5)*l,y+h/2,z,.2,h,.2,paint)}
// A bare landing of the outskirts: a pontoon, a hut, a flag. Beside a timber wharf lies a raft of logs.
function float(k,p){
 k.box(0,.42,-9,p.l,1,6.4,tar);k.box(0,1,-9,p.l+.3,.18,6.7,deck);k.box(p.l*.18,.72,-2.4,2.2,.2,7.8,deck,0,0,.05)
 k.box(-2,2.2,-9,p.l*.42,2.3,3.4,p.paint);k.box(-2,3.5,-9,p.l*.5,.24,4.4,wood)
 k.rod([p.l*.4,1,-9],[p.l*.4,6,-9],.14,light);k.box(p.l*.4+.8,5.4,-9,1.5,.9,.06,p.flag)
 if(p.timber)for(let i=0;i<6;i++)k.part('c',0,.25,-14.2-i*1.05,1,20,1,i%2?wood:brown,0,0,PI/2)
}
function stage(k,p){
 if(p.rough)return float(k,p)
 const {l,decks,paint}=p
 k.box(0,.42,-9,l,1,7.2,tar);k.box(0,1,-9,l+.3,.18,7.5,deck)
 k.box(p.l*.18,.72,-2.4,2.6,.2,7.8,deck,0,0,.05)
 for(let i=0;i<decks;i++){
  const y=1.1+i*3,w=(l-6)*(i?.72:1)
  k.box(0,y+1.25,-9,w*.86,2.5,4,paint)
  k.box(0,y+1.45,-9,w*.8,.95,4.08,glass)
  k.box(0,y+2.75,-9,w+2,.22,7,i===decks-1?wood:deck)
  posts(k,w+1.4,y,2.7,-12.2,Math.round(w/4),light);posts(k,w+1.4,y,2.7,-5.8,Math.round(w/4),light)
 }
 const top=1.2+decks*3
 k.box(0,top+.35,-9,(l-6)*(decks>1?.6:.86),.7,3,wood)
 k.rod([l*.4,1,-9],[l*.4,top+4,-9],.14,light);k.box(l*.4+1.1,top+3.3,-9,2,1.1,.06,p.flag)
}
// Side-wheel passenger boat, a plain relative of the one at the Samolyot stage.
function steamer(k){
 k.push(4,0,-19.5)
 k.box(0,.8,0,46,1.7,7,tar);k.box(25,.95,0,6,1.5,4.2,tar);k.box(-24.5,.95,0,4,1.5,5.2,tar)
 k.box(0,1.72,0,52,.16,7.4,deck)
 for(let i=0;i<2;i++){
  const w=i?26:34,y=1.8+i*2.7
  k.box(0,y+1.15,0,w,2.3,4.6,light);k.box(0,y+1.35,0,w-1.6,.9,4.68,glass)
  k.box(0,y+2.42,0,w+5,.18,7.4,light)
  for(const s of [-3.5,3.5])posts(k,w+4,y,2.35,s,9,light)
 }
 for(const s of [-1,1]){k.part('c',-1.5,2.1,s*4.1,5.4,1.5,5.4,light,0,0,PI/2);k.part('c',-1.5,2.1,s*4.9,3.4,.1,3.4,red,0,0,PI/2)}
 k.box(6.5,8.1,0,3.4,1.9,3,light);k.box(6.5,8.4,0,3.5,.8,3.1,glass)
 k.part('c',-2,9.6,0,1.3,4.8,1.3,tar);k.part('c',-2,10.6,0,1.36,.8,1.36,red)
 k.pop()
}
function barge(k){
 k.push(2,0,-18)
 k.box(0,.75,0,32,1.7,7.4,wood);k.box(17,.9,0,4,1.5,4.6,wood);k.box(-17,.9,0,4,1.5,5.4,wood)
 k.box(0,1.66,0,33,.14,7.5,deck)
 k.box(1,2.5,0,22,1.6,5,brown);k.box(1,3.4,0,22.6,.2,5.4,wood);k.box(-14.4,2.6,0,3,1.8,3.4,light)
 k.rod([13,1.6,0],[13,9,0],.24,wood)
 k.pop()
}
// Three tiers of galleries, a pediment to either end and a lantern with a spire.
function station(k){
 const {l,w}=floating,cream=0xf4ecd6,roof=0xb9b7a8,z=-w/2-3
 k.push(0,0,z)
 k.box(0,.5,0,l+3,1.5,w+1.6,iron);k.box(0,1.3,0,l+3.2,.14,w+1.8,0xa8a498)
 for(let i=0;i<2;i++){
  const y=1.4+i*3.5
  k.box(0,y+1.6,0,l-5,3.2,w-5,cream)
  for(const s of [-1,1]){
   k.box(0,y+1.7,s*(w/2-2.47),l-8,1.7,.1,glass);k.box(s*(l/2-2.47),y+1.7,0,.1,1.7,w-8,glass)
   for(let j=0;j<=14;j++)k.part('c',(j/14-.5)*(l-.8),y+1.65,s*(w/2-.4),.42,3.3,.42,light)
   for(let j=1;j<7;j++)k.part('c',s*(l/2-.4),y+1.65,(j/7-.5)*(w-.8),.42,3.3,.42,light)
   if(i){k.box(0,y+.9,s*(w/2-.4),l-.8,.09,.09,light);k.box(s*(l/2-.4),y+.9,0,.09,.09,w-.8,light)}
  }
  k.box(0,y+3.38,0,l+.6,.36,w+.6,cream)
 }
 for(const s of [-1,1]){
  // A low pediment: two slopes over the end gallery and the wall between them.
  for(const t of [-1,1])k.box(s*(l/2-3),10.2,t*w*.25,7,.28,w*.55,roof,0,0,t*.3)
  for(let i=0;i<4;i++)k.box(s*(l/2-.5),8.75+i*.55,0,.3,.56,w*(.94-i*.24),cream)
 }
 k.box(0,9.9,0,l-13,3,w-6,cream);k.box(0,10,0,l-15,1.4,w-5.9,glass);k.box(0,11.5,0,l-12,.3,w-5,roof)
 k.box(0,12.6,0,8,2,6,cream);k.box(0,12.7,0,7,1,6.1,glass);k.box(0,13.7,0,9,.25,7,roof)
 k.box(0,14.4,0,3,1.2,3,cream);k.rod([0,15,0],[0,20,0],.2,light)
 k.pop()
 for(const x of [-12,12])k.box(x,.95,-1.4,3.4,.2,6,0xa8a498)
}
export function landings(k,year){
 for(const p of piersAt(year)){
  k.push(p.x,0,p.z,p.yaw);stage(k,p)
  if(p.ship)steamer(k)
  if(p.barge)barge(k)
  if(p.id==='caucasus'&&on(arch,year))archway(k,arch.z)
  k.pop()
 }
 if(on(floating,year)){k.push(floating.x,0,floating.z,floating.yaw);station(k);k.pop()}
}
