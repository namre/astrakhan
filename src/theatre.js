import {lineSet,lineAction,schoolSet} from './streetViews'
import {marketSet,marketAction} from './marketScene'
import {hydro,hydroSet,hydroAction} from './hydro'
import {railSet,railAction} from './rail'
import {grigoriev} from './architecture'
import * as T from 'three'
import {Kit,person,cart,car,bird,PI,TAU,sin,cos,ease,hash,mod} from './figures'
import {house,fort,tree,market,lamp,crate,words,square,bridge,arcade,waterfront,ivory,white,wood,umber,coal,red,gold,glass,green,sand,sides} from './architecture'
import {landmark} from './model'

// Each sequence has three beats. All positions, poses, light and camera motion
// depend on playhead time, so that a backwards seek gives the same picture.
export const captions={
 wood:['С одной стороны Волга, вокруг протоки и болото','Стены деревянные, внутри засыпаны землёй','Стен не осталось, но кремль повторяет форму холма'],
 stone:['Каменные стены царь велел ставить зимой 1588 года','Часть кирпича взяли из старых татарских построек','Острый западный угол смотрел прямо на реку'],
 salute:['Корабль голштинского посольства встал посреди Волги','С корабля палят из пушек','На берегу больше тысячи человек, насчитал Олеарий'],
 trade:['Казаки вернулись из набега на Персию','Они распродают добычу, в том числе пленников','На следующий год они придут с лестницами'],
 razin:['Ночь на 22 июня. Разинцы у стены','Часть стрельцов помогает им подняться','Когда кончатся пули, купцы будут стрелять монетами'],
 domes:['В 1702 году своды собора рухнули','Мякишев ставит пять куполов вместо одного','Они стоят с 1710 года'],
 white:['За Пречистенскими воротами ещё одна стена','Внутри лавки, торговые дворы и слободы','В стене Белого города семь ворот'],
 india:['Вечером купцы из Мултана омылись в Волге','Молятся в комнате священнослужителя','Паллас запомнил, кто где сидел'],
 river:['В 1793 году Кутумов было два','Паллас проплыл мимо Старого и Нового','Потом мимо Болды и имения Бекетова'],
 drain:['За кремлём было болото','В 1744 году от него роют канал','В половодье река сама пойдёт по нему в город'],
 canalwork:['Канал сорок лет стоял запертый','Иван Варваци платит за всё сам','Работа займёт семь лет'],
 promenade:['Вдоль воды лежат дощатые тротуары','На мостах под ногами тоже доски','Деревянными они будут и через десять лет'],
 water:['Здесь Кутум отходит от Волги','10 июля 1880 года заработал насос','Вода досталась только левому берегу'],
 market:['Самый бойкий торг до восьми утра','Женщины из Черепах сами правят телегами','В телегу запрягали быка или верблюда'],
 rail:['Раньше рельсы обрывались у реки Бузан','28 декабря 1909 года открыли последний участок','Теперь поезд идёт до самого города'],
 bank:['Внизу магазин «Карданах», наверху банк','В 1910–1912 годах фасад украсили лепниной','С 1991 года здесь театр кукол'],
 canal:['Канал наконец соединил Волгу с Кутумом','Берега деревянные, мостов шесть','Центр города стал островом'],
 square:['Плац-парадная площадь в 1838 году','В длинном доме жил князь и работала библиотека','Через 26 лет сюда придёт фотограф'],
 bees:['Днём от жары на улицах никого','Между четырьмя и пятью открываются лавки','Дюма сравнил эти дома с пчелиными ульями'],
 moon:['Тарантас Дюма закатили на лодку','Купола Астрахани тают в темноте','Волга показалась ему расплавленным серебром'],
 photo:['Длинный светлый дом и есть библиотека','На акварели 1838 года она с другой стороны','Фотограф встал с другого конца площади'],
 pier:['Единой пристани в Астрахани не было','У каждой пароходной компании свой причал','Он встречает только своих пассажиров'],
 kutum1894:['Лодок столько, что берега не видно','Посередине остался узкий проход','Так Кутум сняли в 1894 году'],
 nik:['У городских весов сдаёт номера Смирнов','У него до шестидесяти комнат','Самая дешёвая стоит 75 копеек'],
 school:['В 1896 году асфальт ещё был новостью','Он лежал перед Реальным училищем','Под классами книжный магазин и бесплатная библиотека'],
 tram85:['«Двойка» шла от Мясокомбината к реке Царев','Вагон № 255 кто-то снял на цветной слайд','В 2005 году трамваи из центра уберут'],
 tram07:['Победы, апрель 2007 года','Из всех маршрутов остался третий','Последний рейс будет 24 июля'],
 tram:['Летом 1900 года пустили электрический трамвай','Этот маршрут шёл под самой стеной кремля','На весь город было пятнадцать вагонов'],
 clock:['Эта колокольня здесь третья','Первую разобрали, вторая накренилась','Часы сделала фабрика Винтера'],
 nansen:['Июль 1925 года. Улица у кремля','За стенами домов видна колокольня','У ворот ещё лежат обломки кладки'],
 advert:['Никольская уже пять лет носит имя Розы Люксембург','Реклама зовёт в дом 11/8','Какой это дом, мы не нашли'],
 bridge:['В 1894 году на Кутуме за мачтами не было видно берега','В 1925-м под мостом открытая вода','Где снимали, неизвестно'],
 film:['Гайдай снимает «Не может быть!»','По сюжету здесь 1920-е годы','В кадре дом Григорьева, будущий театр кукол'],
 lapshin:['Герман снимает «Моего друга Ивана Лапшина»','Дворы Астрахани играют провинцию 1930-х','Города Унчанска на карте нет'],
 opera:['27 октября 2011 года, первый концерт','Новый театр построили за Кутумом','Старый центр остался в стороне']
}
const rivers=['salute','trade','river','moon','pier','kutum1894','bridge']
const soil=0xd4ad7e
function scaffold(k,x,z,width,height){
 for(let side of sides){
  for(let u=-width/2;u<=width/2+.1;u+=width/3){
   k.box(x+u,height/2,z+side*.65,.12,height,.135,wood)
   if(u<width/2-.2)k.rod([x+u,.1,z+side*.65],[x+u+width/3,height-.45,z+side*.65],.107,wood)
  }
 }
 for(let y=1.96;y<height;y+=2)k.box(x,y,z,width+.56,.12,1.51,wood)
}
function ropeLift(k,x,y,t){
 const h=.24+(y-1.6)*ease(1,12,t)
 k.box(x-.82,y+.34,-2,3.8,.198,.23,wood)
 k.part('ring',x,y,-2,.67,.67,.76,coal)
 k.box(x,h,-2,1.02,.16,.86,umber)
 for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)k.box(x+i*.286,h+.15+j*.142,-2,.27,.132,.634,j%2?0xa64c2e:0xc46b41)
 for(let a of sides)k.rod([x+a*.46,h,-2],[x,h+.81,-2],.042,coal)
 k.rod([x,h+.81,-2],[x,y,-2],.052,umber)
 k.rod([x-.28,y,-2],[x-1.19,.47,-1.7],.047,umber)
}
function torch(k,x,y,z,t){
 k.rod([x,y,z],[x,y+.77,z],.086,umber)
 k.part('w',x,y+.69,z,.23,.195,.23,coal)
 k.part('lit',x,y+.89,z,.144,.33+.076*sin(t*16),.171,0xff9828,sin(t*12)*.15)
 k.part('lit',x,y+.832,z+.052,.1,.152,.106,0xffffb7)
 for(let i=0;i<5;i++){
  const h=mod(t*1.28+i*.21,1)
  k.part('lit',x+.27*h*sin(i+t*2),y+.908+h,z,.026,.057*(1-h),.025,0xffcd6f)
 }
}
function siege(k,t,actor){
 for(let [x,z,delay] of [[-1.18,-1.58,0],[4.12,-1.61,2.4],[-5.7,-1.65,4.6]]){
  const progress=ease(.4+delay,6+delay,t)
  const lean=(1-progress)*1.01,az=Math.sin(lean),up=Math.cos(lean),length=7.65
  // Rotate each ladder from the approach along the wall into its resting position.
  k.push(x,0,z,0,1,-lean,-.287)
  for(let a of sides)k.box(a*.421,length*.5,0,.098,length,.129,0xc17a42)
  for(let y=.22;y<length;y+=.38)k.box(0,y,0,.87,.084,.093,0xd1a66d)
  k.pop()
  actor(12,x+1.35*az-.5,.04,z+.25,1.05,'work')
  for(let j=0;j<2;j++){
   const h=Math.min(6.36,Math.max(0,(t-6.1-delay-j*3.8)*.884))
   const over=ease(13.35+delay+j*3.8,14.56+delay+j*3.8,t)
   actor(9+j*2,x+.08+j*.75*(1-ease(2+delay,6+delay,t)),h,z+.36-h*.298-over*1.57+(h?0:j*.8),
     PI/2,h===0||over>.06?'':'climb',h===0?null:h*1.58)
  }
  actor(3,x-.58,6.35,-4.75,-1.08,t>11?'wave':'work')
  actor(6,x+1.14,6.35,-5.17,-1.84,'guard')
  torch(k,x+1.63,7.13,-4.49,t+x)
 }
 for(let i=0;i<7;i++){
  let x=-6.93+i*2.186,z=2.19+.44*sin(i)
  actor(20+i,x,0,z,1.61,i%2?'wave':'guard')
  if(i%3===0)torch(k,x-.42,1.12,z-.44,t+i)
 }
}
function boat(k,x,z,scale,phase,mast=true,steam=false,angle=0){
 k.push(x,-.426+.049*sin(phase),z,angle,scale,.008*cos(phase),.023*sin(phase))
 const color=steam?0x25424b:0x603927
 k.part('r',0,.198,0,6.1,.676,1.847,color)
 k.box(0,.499,0,6,.086,1.71,0xbc8451)
 for(let a of sides){
  k.box(0,.536,a*.93,6.09,.257,.122,color)
  k.box(0,.693,a*.93,6.102,.068,.134,steam?white:0xe8a454)
  k.part('t',a*3.08,.41,0,1.859,.677,1.894,color,a*.144)
  for(let b of sides)k.rod([a*3,.68,b*.936],[a*4,.874,0],.103,sand)
 }
 if(mast){
  k.part('t',-.35,3.663,0,.121,6.321,.122,wood)
  for(let a of sides)k.rod([-.35,6.71,0],[a*3.37,.77,0],.024,umber)
  k.rod([-2.29,5.367,0],[1.68,5.75,0],.089,umber)
  for(let i=0;i<10;i++){
   let f=(i+.5)/10
   k.box(-.281,5.45-3.68*f,.083+.328*sin(PI*f),3.7-.58*f,.397,.069,i%3?ivory:white,.093)
  }
  k.box(.134,6.648,0,1,.367,.056,red,.018,.154*sin(phase))
 }
 if(steam){
  for(let y of [1.124,2.029]){
   k.box(-.12,y,0,5.723,.86,1.557,white)
   for(let i=-6;i<=6;i++)k.box(i*.405-.13,y,0,.246,.457,1.594,glass)
   k.box(0,y+.406,0,6.07,.103,2.242,ivory)
   for(let a of sides){
    for(let i=-7;i<=7;i++)k.box(i*.401,y,a*1.02,.044,.85,.047,wood)
    k.box(0,y-.089,a*1.024,5.81,.056,.053,wood)
   }
  }
  k.part('c',-.66,3.29,0,.513,1.673,.514,coal)
  k.part('c',-.66,3.853,0,.53,.242,.53,red)
  k.box(1.462,2.838,0,1.416,.689,1.142,white);k.box(1.46,2.916,0,1.51,.261,1.215,glass)
  k.box(1.462,3.21,0,1.658,.105,1.38,green)
  for(let a of sides){
   k.part('c',-.6,.668,a*1.168,1.69,.294,1.69,white,0,0,PI/2)
   for(let j=-4;j<=4;j++)k.box(-.6,.668,a*1.333,.05,1.388,.054,red,j*.332)
  }
 }
 k.pop()
}
function landing(k,id,y,sign,add){
 waterfront(k)
 k.box(0,-.988,-21,360,1.04,164,id==='moon'?0x375979:0x42838c)
 k.box(0,-.42,14,140,.809,20,soil)
 const near=id==='bridge'||id==='kutum1894',back=near?-27:-49
 k.box(0,-.867,back-12,175,2.076,27,0xae9966)
 if(id==='bridge'){
  for(let a of sides){
   k.box(a*22,.199,-11,21,2.06,5.49,0x9b816b)
   for(let j=0;j<18;j++){
    const u=j*.68,x=a*(u+.34),h=1.376+1.32*(1-(u/12)**2)
    k.box(x,h-.313,-11,.764,.724+u*.021,4.55,0xd1b183,0,0)
    k.box(x,h+.51,-8.84,.054,1.04,.061,coal)
    k.box(x,h+1,-8.84,.746,.077,.071,coal,-a*.0187*u)
   }
  }
 }
 if(id==='river')for(let j=0;j<18;j++)tree(k,j*4-37,back,4+hash(j)*4,true)
 else if(y>=1817){
  for(let j=-6;j<=6;j++)house(k,j*12,back,0,5,j%3===0?'low':'plain',j+7)
  if(id==='moon'||id==='pier'){
   add('church',-17,back-18,.33)
   add('bell',-7,back-15,.34)
  }else{
   for(let j=-4;j<=4;j++)tree(k,j*7,back-6,7+hash(j)*3)
  }
 }else if(y===1793||y===1669){
  k.push(0,0,back,0,2);fort(k);k.pop()
 }
 if(id==='pier'){lamp(k,-4,1);lamp(k,5,1);sign('З Е В Е К Е',-4,2.3,1.17,2.36,.45)}
 if(id==='trade')market(k,5.9,1.841)
 if(id!=='river'&&id!=='moon'){
  for(let i=0;i<7;i++)crate(k,i*.808-6.2,1.407+(i%2)*.69,0,.87+hash(i)*.27,i%3===0)
 }
 if(id==='river'||id==='bridge'){
  for(let j=0;j<90;j++){
   let x=hash(j)*4-8,z=-1.118-hash(j*5)*3
   k.rod([x,-.48,z],[x+.26*hash(j*7),.472+hash(j),z],.029,0x7d843b)
  }
 }
}
function riverLife(k,id,y,t,actor){
 const near=id==='bridge'||id==='kutum1894',moon=id==='moon'
 for(let i=0;i<320;i++){
  const z=-.12-hash(i*4.53)*(near?25:44),x=hash(i)*66-33
  let bright=moon?Math.abs(x-3)<1.9+hash(i+6)*3:hash(i)>.73
  k.part(moon&&bright?'lit':'b',x+.2*cos(i+t),-.427+.033*sin(t*2+i),z,.12+hash(i+7)*2,.025,.077,moon?(bright?0xadd7ec:0x4c6982):bright?0xf9e1a3:0x7bb5bb)
 }
 for(let i=0;i<(id==='kutum1894'?11:3);i++){
  let x=i*7-(id==='kutum1894'?33:11)
  boat(k,x,(near?-21:-34)+hash(i)*2,.95+hash(i+5)*.51,t+i,true,false,i%2?-.68:.45)
 }
 if(id==='salute'){
  let X=-4+4.4*ease(-3,6,t)
  boat(k,X,-16,2.38,t,true)
  for(let i=0;i<6;i++){
   let x=X-5+i*2
   k.part('c',x,.413,-13.647,.39,1,.39,coal,0,0,PI/2)
   let h=t-5-i*.517
   if(h>=0&&h<6)for(let j=0;j<7;j++){
    const r=(.465+Math.sqrt(h)*.508)*(1-ease(3.2,6,h))
    const col=h<.182?0xffb84f:j%2?0xddd4c6:0xe9e9df
    k.part('l',x+sin(j)*r+h*.44,.65+cos(j)*r+h*.72,-13.126+h*.77,1.3*r,r,1.35*r,col)
   }
  }
  for(let j=0;j<23;j++)actor(j,-9+j*.798,0,1.06+hash(j)*1.95,1.422+hash(j)*.41,j%3===0&&t>4?'wave':'')
 }else if(id==='pier'){
  const f=ease(-4,13,t),x=-19+21*f,z=-11+6.6*f
  boat(k,x,z,2.58,t,false,true)
  for(let i=0;i<15;i++){
   const h=mod(t*.169+i*.071,1),r=.531+h
   k.part('l',x-1.752-6*h,10+h*6,z,r,r,r,0x948a7b)
  }
  actor(13,2,0,1.218,1.75,'wave');actor(8,3,0,1.452,1.7)
  actor(12,9-t*.95,0,2.6,PI,'carry',t*.95)
 }else if(id==='trade'){
  boat(k,-2,-2.36,1.291,t,false)
  actor(9,-2,.218,-2.36,-1.69,'work')
  actor(2,1.55,0,1.47,-.351,'trade');actor(12,2.69,0,1.804,2.94,'trade')
  actor(6,-1.63+9*ease(1,13,t),0,3.187,0,'carry',t>1&&t<13?9*ease(1,13,t):null)
 }else{
  const path=ease(-5,23,t),x=id==='bridge'?-.6:-6+11*path,z=id==='bridge'?-22+20*path:moon?-4-8*path:-5.32
  const angle=id==='bridge'?-1.534:moon?.46:-.062
  k.push(x,0,z,angle)
  boat(k,0,0,moon?1.249:.88,t,false)
  const Y=moon?.228:.049
  if(moon){
   k.push(-.81,Y,0,0,.787);cart(k,8,y,t,null,false,false);k.pop()
  }
  actor(2,moon?3.14:0,Y,0,PI,'row')
  for(let side of sides){
   const u=moon?2.74:-.32
   const dest=[u+1.01*sin(t*2.7),-.349-.251*cos(t*2.7),side*2.184]
   k.rod([u,1.236+Y,side*.13],dest,.083,wood)
   k.egg(...dest,.254,.138,.755,umber)
  }
  k.pop()
if(id==='bridge')actor(3,t-9,2.76-((t-9)/12)**2*1.29,-10,0,'',t)
  else if(!moon){actor(10,3.37,0,1.447,1.8,'wave');actor(3,-2.721,0,1.26,.981,'trade')}
 }
}
function prayer(k){
 k.box(0,2.822,-5.43,18,6,.26,0xa96d48)
 k.box(0,5.78,1,18,.24,16,0x86412d)
 for(let s of sides){
  k.box(s*6.8,2.72,0,.32,6,12,0x884431)
  k.egg(s*3.86,5.78,-1.58,9,2.63,1.92,0x8c2924)
  for(let i=0;i<11;i++)k.part('c',s*(4.82+i*.16),3,-4.41,.331,6,.41,i%2?0xaf3c27:0x89251b)
  for(let i=0;i<12;i++)k.box(s*(2.1+i*.267),.512,1.543,.068,1.03,.076,umber)
  for(let y of [.123,.938])k.box(s*3.59,y,1.541,3.166,.072,.126,wood)
  for(let y of [.74,3.53,4.624])k.box(0,y,-5.26,14,.126,.07,gold)
 }
 k.box(.31,.041,-1.95,4.439,.048,6.99,0xa64227)
 for(let r of [3.786,4.084])for(let a of sides)k.box(.31+a*r/2,.081,-1.95,.069,.023,6.984,gold)
 k.push(.81,0,-3.126)
 k.box(0,.554,0,2.61,1.108,1.581,0x783c27);k.box(0,1.152,0,2.881,.133,1.796,gold)
 for(let a of sides)for(let b of sides)k.part('c',a*1.19,2.312,b*.668,.112,2.316,.11,gold)
 k.box(0,3.491,0,2.843,.187,1.771,red)
 for(let j=0;j<9;j++)k.part('p',(j-4)*.322,3.23,.814,.327,.342,.308,gold,PI)
 for(let i=0;i<3;i++){k.part('w',0,1.393+i*.237,0,.962-i*.217,.221,.886-i*.21,gold)}
 k.pop()
}
function tripod(k,x,z,film){
 k.push(x,0,z)
 for(let j=0;j<3;j++)k.rod([0,1.33,0],[cos(j*TAU/3)*.614,0,sin(j*TAU/3)*.614],.051,film?coal:wood)
 k.box(0,1.551,0,.533,.43,.733,film?coal:wood)
 k.part('c',0,1.592,-.484,.269,.374,.269,coal,0,0,PI/2)
 if(film){
  for(let a of sides){
   k.part('c',0,1.984,a*.213,.47,.26,.47,coal,PI/2)
   k.part('c',0,1.984,a*.213,.364,.27,.364,glass,PI/2)
  }
  k.rod([.16,1.61,.12],[.36,1.191,.823],.055,coal)
 }else k.part('t',0,1.456,.482,.838,.644,.578,coal)
 k.pop()
}
function avenue(k,id,sign,add){
 const theatre=id==='opera'
 if(theatre){
  house(k,0,-9,0,19,'arcade',4,1.36)
  for(let s of sides){
   k.part('c',s*10.91,7,-9,5.46,14,5.46,ivory)
   k.part('p',s*10.91,16,-9,6.43,5.13,6.43,green)
   for(let h of [1,6,11,14])k.part('c',s*10.91,h,-9,5.82,.33,5.81,white)
   k.box(s*3,9,-7.41,6.88,.372,.398,ivory,-s*.46)
  }
  for(let i=-3;i<=3;i++)k.part('lit',i*3.09,1.879,-8.589,1.869,3.21,.114,0xffd98b)
  k.box(0,.014,-3.899,5.89,.038,9,0x9c2021)
  sign('ТЕАТР ОПЕРЫ И БАЛЕТА',0,5.248,-8.31,9.419,1.02)
 }else if(id==='bank'||id==='film'){
  k.push(1.69,0,-5.89,-.14,.71)
  k.push(4,0,335);grigoriev(k,1912);k.pop()
  k.pop()
  house(k,-17,-13,.05,7,'shop',2)
  house(k,18,-21,0,8,'plain',1)
  if(id==='film')tripod(k,-1.129,1.466,true)
 }else if(id.startsWith('tram')){
  lineSet(k,id,id==='tram'?1900:id==='tram85'?1985:2007,add)
  return
 }else if(id==='school'){
  schoolSet(k)
  return
 }else if(id==='clock'||id==='nansen'){
  add('bell',0,-32,.388);add('church',-9.77,-37,.317)
  k.box(0,1.72,-33,87,3.4,1,ivory)
  for(let i=-30;i<30;i++)k.box(i,3.61,-33,.524,.489,1,white)
  for(let a of sides){
   for(let j=0;j<3;j++)house(k,a*8.371,-3-j*10,-a*PI/2,5,j%2?'plain':'shop',j+1)
   if(id==='nansen')for(let j=0;j<29;j++)k.part('l',a*(4.1+hash(j)*4),hash(j+3)*.391,-29+hash(j+10)*4,.67,.67,.61,j%2?sand:ivory,j)
  }
 }else{
  house(k,-11.92,-6,.004,7,id==='lapshin'?'plain':'corner',id==='lapshin'?5:0)
  house(k,11.541,-6,0,7,'shop',4)
  house(k,-4,-14,PI/2,7,'plain',2)
  house(k,3.63,-15,-PI/2,8,'shop',2)
  house(k,0,-31,0,13,'plain',5)
  for(let a of sides)house(k,a*25,-6,0,5,'shop',3)
  if(id==='nik'||id==='advert')sign(id==='nik'?'НИКОЛЬСКАЯ':'ул. РОЗЫ ЛЮКСЕМБУРГ',5.51,3.19,-5.67,3.413,.51)
  if(id==='advert')market(k,7.877,-3.625,green)
  if(id==='lapshin')tripod(k,-1.129,1.466,true)
 }
 for(let s of sides){
  if(theatre)tree(k,s*11,-3.24,5.69)
  if(id==='nansen'&&s===1){
   tree(k,6.29,-12,7.19)
   k.box(-6.61,.054,-11,3.224,.116,39,0xbbae95)
   for(let i=0;i<14;i++)k.part('c',-4.933,.274,5-i*2.34,.154,.565,.154,coal)
  }
  if(!theatre&&id!=='nansen')continue
  lamp(k,s*5.58,id==='nansen'?-4.87:.766)
 }
}
function director(k,id,t,actor){
 actor(6,-1.242,0,2.32,1.451,'film')
 actor(7,-2.366,0,1.828,.72,t>3?'wave':'')
 let side=ease(4,9,t)*7
 actor(14,.548+side,0,.247,side?-.157:-1.355,side?'carry':'film',side?side:null)
 if(side<.3){
  k.push(.586+side,1.266,.703,-.281)
  k.box(0,0,0,.587,.398,.064,coal)
  k.box(0,.044,.039,.517,.028,.019,white)
  k.push(-.291,.209,0,0,1,.74*(1-ease(2.4,2.76,t)))
  for(let j=0;j<8;j++)k.box(.038+.075*j,0,0,.077,.076,.067,j%2?coal:white)
  k.pop();k.pop()
 }
 const move=ease(4,16,t)*24
 k.push((id==='film'?-1:1)*(11-move),0,-2.85,id==='film'?0:PI)
 if(id==='lapshin')car(k,3,1935,move)
 k.pop()
 actor(10,-10+1.008*t,0,-4.745,0,'',1.008*t)
}
export function theatre(rend,{id,y}){
 const dark=['razin','moon','opera'].includes(id),inside=id==='india',river=rivers.includes(id),squareView=id==='square'||id==='photo'
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.083,270)
 const backdrop=new Kit(scene,true),k=new Kit(scene,true),labels=[],models=[]
 const light=new T.HemisphereLight(dark?0xa4baff:0xe9f2ff,dark?0x936a72:0xf1c5a1,dark?1.18:1.55)
 const sun=new T.DirectionalLight(dark?0x95b5ff:0xffe1b4,dark?1.09:2.41)
 sun.position.set(-18,26,16);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
 Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.4,far:87})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.021;sun.shadow.bias=-.00034
 scene.add(light,sun)
 const sky=dark?0x1d3255:0x9acadd,haze=dark?0x354366:0xf8dbb0
 scene.background=new T.Color(sky);scene.fog=new T.Fog(haze,18,98)
 // Horizon, band of haze and a high blue sky.
 const dome=new T.Mesh(new T.SphereGeometry(160,28,21),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{high:{value:new T.Color(dark?0x101e41:0x398ac4)},low:{value:new T.Color(haze)}},
  vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 v;uniform vec3 high,low;void main(){float h=normalize(v).y;gl_FragColor=vec4(mix(low,high,pow(smoothstep(-.05,.51,h),.55)),1.);\n#include <colorspace_fragment>\n}'
 }))
 scene.add(dome)
 function add(type,x,z,scale){
  let m=landmark(type,y);m.scale.setScalar(scale);m.position.set(x,0,z);m.rotation.y=-PI/2;models.push(m);scene.add(m)
 }
 const sign=(...args)=>labels.push(words(scene,...args))
 const b=backdrop
 let warm
 if(dark){
  b.part('orb',13,15,-58,4.585,4.585,4.585,white)
  for(let i=0;i<122;i++)b.part('lit',hash(i)*96-48,hash(i+6)*29+6,-62,.089,.092,.09,ivory)
 }
 if(dark&&id!=='moon'||inside){
  for(let i of sides){
   warm=new T.PointLight(0xff912e,27,15,1.39)
   warm.position.set(i*3.54,3.073,id==='razin'?-.178:0)
   scene.add(warm)
  }
 }
 if(!river&&!inside&&!hydro.includes(id)){
  b.box(0,-.441,0,180,.871,160,y>=1970&&id!=='lapshin'?0xada18d:soil)
  for(let i=0;i<280;i++)b.part('s',hash(i)*35-18,.002,hash(i+75)*24-17,.042+hash(i+12)*.294,.04,.067,0x775342)
 }
 if(hydro.includes(id))hydroSet(b,id)
 else if(id==='market')marketSet(b,sign)
 else if(id==='rail')railSet(b,sign)
 else if(river)landing(b,id,y,sign,add)
 else if(inside)prayer(b)
 else if(id==='wood'||id==='stone'||id==='razin'){
  fort(b,id==='wood')
  if(id==='stone')scaffold(b,-3.41,-2.74,5.625,6.53)
  for(let i=0;i<5;i++){
   if(id==='wood')b.part('c',-4.25,.182+(i>2?.314:0),1.01+(i%3)*.361,.392,4.27,.392,wood,PI/2)
   else if(id==='stone')for(let j=0;j<4;j++)b.box(3.1+i*.429,.126+.214*j,-1.47,.412,.197,1.124,j%2?0xa64529:0xc4734c)
  }
 }else if(id==='domes'){
  add('church',.55,-18,.32)
  scaffold(b,-4.73,-10,5.09,8.243)
  b.box(0,1.938,-23,76,3.88,1.93,ivory)
  for(let i=0;i<10;i++)crate(b,3.02+i*.844,-2+i%3)
 }else if(squareView){
  square(b,id==='photo',true)
  if(id==='photo')tripod(b,-2.8,-.81,false)
  add('church',14,-28,.352)
 }else if(id==='bees'){
  arcade(b);market(b,3.54,-4.421);market(b,-6.76,-4.57,green)
  sign('Л А В К А',-3,3.13,-7.622,2.52,.46)
 }else avenue(b,id,sign,add)
 b.end()
 function render(t,rect,orbit){
  k.reset()
  const actor=(i,x,h,z,a,pose='',walk=null,scale=1)=>{
   k.push(x,h,z,a,scale);person(k,i,y,t,walk,pose);k.pop()
  }
  // Focus position and size, desired camera elevation over the ground.
  let tx=0,ty=1.94,tz=-1,dist=10.4,eye=2.57,yaw=.211
  if(hydro.includes(id)){
   hydroAction(k,id,t,actor,boat)
   ty=1.12;tz=-3.07;dist=13.63;eye=4.09;yaw=.391
   if(id==='promenade'){yaw=.942;dist=12.51;eye=3.42}
   if(id==='water'){tx=-.39;ty=1.646;tz=.6;dist=8.882;eye=2.967;yaw=.287}
  }else if(id==='market'){
   marketAction(k,t,actor);ty=1.55;tz=-.65;dist=8.95;eye=3.37;yaw=.26
  }else if(id==='rail'){
   railAction(k,t,actor);ty=3.7;tz=-3.3;dist=19.8;eye=3.9;yaw=.245
  }else if(id==='bank'){
   ty=3.43+ease(2,13,t)*1.45;tz=-6.39;dist=16.18;eye=2.21;yaw=-.24+.28*ease(0,18,t)
   actor(5,-2.51,0,-3.41,.932,'trade')
   actor(6,-1.641,0,-4.12,-2.015,'trade')
   actor(10,9-t*1.094,0,-1,PI,'',t*1.094)
   actor(14,-14+t*1.138,0,-.332,0,'carry',t*1.138)
  }else if(river){
   riverLife(k,id,y,t,actor)
   tx=0;tz=-3.471;dist=13.12;eye=3.186;ty=1.631
   if(id==='salute'){eye=4.026;ty=3.58;dist=16}
   if(id==='pier'){ty=3.251;eye=4.2;dist=15.04}
   if(id==='moon'){eye=2.151;tz=-6.22;ty=1.51;yaw=-.047}
   if(id==='bridge'||id==='kutum1894'||id==='river'){tz=-5.813;ty=1.55;eye=5.019;dist=15}
  }else if(id==='razin'){
   siege(k,t,actor);ty=3.443+ease(4,17,t)*1.48;tz=-2;eye=1.784+3.33*ease(3,18,t);dist=15.17;yaw=-.32
  }else if(id==='wood'){
   const a=ease(1,13,t)*PI/2
   k.push(-1.11,0,-1.41,0,1,a)
   k.part('c',2.24,0,0,.323,4.48,.324,0xb47c49,PI/2)
   k.part('p',4.72,0,0,.326,.56,.326,0xd4a468,-PI/2)
   k.pop()
   for(let j=0;j<2;j++)actor(j*3,-1.32+(1.042+j*.837)*cos(a),0,-.943-j*.871,j?-1.42:1.54,a>1?'wave':'work')
   actor(5,-4,0,.262,-1.298,'work');ty=2.166;dist=9.818;eye=1.518
  }else if(id==='stone'||id==='domes'){
   let stone=id==='stone'
   if(stone){
    ropeLift(k,.94,6.71,t);actor(8,-.516,0,-1.686,.221,'work')
    actor(3,-1.124,4.03,-2.051,-.32,'trade')
    actor(6,-2.55,2.021,-2.478,1.57,'work')
    ty=2.817+ease(1,13,t)*1.051;dist=11.77;eye=2.561
   }else{
    actor(9,-3.434,4.031,-9.613,1.7,'work')
    actor(4,-2,0,.256,.873,'wave');actor(3,-3,0,.614,.161)
    ty=2.873+2.31*ease(1,14,t);dist=14.75;eye=1.14;yaw=-.316
   }
   actor(11,7-1.024*t,0,1.51,PI,'carry',1.024*t)
  }else if(inside){
   for(let a of sides)for(let j=0;j<10;j++)actor(j*3+3,a*(2.727+(j%2)*.82),0,-3.723+Math.floor(j/2)*.999,
    (a>0?PI:0)+.16*sin(j),t>9?'bow':'trade')
   actor(14,-.393,0,-1.731,.641,'trade')
   for(let j=0;j<5;j++){
    k.part('c',j*.418,1.369,-2.584,.091,.337,.09,white)
    if(t>j*1.139)k.part('lit',j*.418,1.607,-2.584,.068,.168+.059*cos(t*12+j),.067,0xffd758)
   }
   warm.intensity=15+ease(1,6,t)*25+sin(t*12)
   yaw=-.161;ty=1.736;dist=7.956;eye=2.024
  }else if(squareView){
   const photo=id==='photo'
   eye=photo?5.07:4.29;ty=3.013;tz=-5.74;dist=photo?14.21:16.98;yaw=photo?-.12:.34
   if(photo){k.push(t*1.729-15,0,-6.257);cart(k,8,y,t,t*1.729,false);k.pop()}
   if(photo)actor(3,-2.944,0,.162,1.44,'film')
   actor(5,2.13,0,-.982,.352,'trade');actor(10,3.37,0,-.737,PI,'trade')
  }else if(id==='bees'){
   for(let a of sides){
    let x=a===1?3.57:-6.63
    actor(3,x,0,-5.51,-1.23,'trade');actor(7,x+1,0,-3.217,1.68,'trade')
   }
   for(let j=0;j<4;j++){
    const f=1-ease(j*.56,5+j*.66,t)
    if(f>.015)k.box(-8.57+j*2.27,2.768-1.348*f,-7.618,1.79,2.685*f,.103,wood)
   }
   actor(16,-4.362,3.986,-7.347,-1.44,'wave')
   actor(2,2.181,0,1.434,PI,'trade')
   ty=2.23;dist=11.66
  }else if(id.startsWith('tram')){
   lineAction(k,id,y,t,actor)
   if(id==='tram'){eye=2.061;dist=12.626;ty=2.36;yaw=.448}
   else{eye=3.608;dist=19.719;ty=2.747;yaw=.721;tz=-.82}
  }else if(id==='school'){
   eye=2.06;ty=3.179;tz=-3.446;dist=14.641;yaw=-.526
   actor(8,1.943,.163,-3.521,PI,'trade')
   actor(10,.813,.163,-3.445,.087,'trade')
   actor(2,9-1.12*t,0,1.72,PI,'',1.12*t)
  }else if(id==='film'||id==='lapshin'){
   director(k,id,t,actor);yaw=.473;dist=8.23;eye=2.041;ty=1.564;tz=.198
   if(id==='film'){ty=2.57;dist=11.318;tz=-1.48;yaw=-.19}
  }else if(id==='opera'){
   for(let i=0;i<23;i++)actor(i,hash(i)*5-2.5,0,8-mod(i*2.282+t*.876,16),PI/2,'',t*.876)
   ty=3.149;eye=2.317;dist=12.4
  }else if(id==='clock'||id==='nansen'){
   const clock=id==='clock'
   ty=clock?3.63+3.426*ease(2,13,t):3.972;dist=clock?12.243:11.807;eye=1.987;tz=-2;yaw=-.019
   actor(7,-2.457,0,-1.016,1.25,'wave');actor(6,-1.45,0,-.51,1.63)
   if(!clock){k.push(3.09,0,10-1.833*t,1.57);cart(k,8,y,t,t*1.833,false);k.pop()}
   actor(8,.162,0,3.89-1.23*t,1.606,'carry',1.23*t)
  }else if(id==='advert'){
   actor(14,3.69,0,-2.446,-2.141,'trade');actor(4,2.57,0,-1.4,.613,'trade')
   k.box(3.2,1.346,-2.16,.41,.534,.029,ivory,0,-.476,-.532)
   tx=3.197;tz=-1.52;dist=7.451;eye=1.936
  }else{
   k.push(-12+t*1.922,0,-1.475);cart(k,3,y,t,t*1.922,false);k.pop()
   k.push(12-t*1.732,0,-4.047,PI);cart(k,6,y,t,t*1.732,true);k.pop()
   ty=3.68;eye=2.794;dist=14.081;tz=-1.339;yaw=.161
  }
  if(['square','photo','bees','nik','advert','tram','nansen','clock','opera'].includes(id)){
   for(let j=0;j<6;j++){
    let dir=j%2?1:-1,z=j%2?2.459:-5.33
    if(id==='tram'&&z<0)continue
    actor(10+j,(mod(12.261*j+t*1.171,24)-12)*dir,0,z,dir===1?0:PI,'',t*1.171)
   }

  }
  if(!inside&&!dark)for(let j=0;j<7;j++){
   k.push(-26+j*2.75+t*3.531,7+2.31*cos(j*.823+t*.512),-14-j*.743,.16,.751)
   bird(k,t+j*2.431);k.pop()
  }
  k.end()
  yaw+=orbit.yaw+.167*(t/18-.5)
  eye+=orbit.height*dist
  dist*=orbit.zoom*(1.053-.148*ease(0,18,t))*Math.max(1,1.32*rect.h/rect.w)
  camera.position.set(tx+sin(yaw)*dist,eye,tz+cos(yaw)*dist)
  camera.lookAt(tx,ty,tz)
  camera.setViewOffset(rect.w,rect.h,-rect.x,-rect.y,innerWidth,innerHeight)
  rend.shadowMap.needsUpdate=true
  rend.render(scene,camera)
 }
 return {render,dispose(){
  b.dispose();k.dispose();sun.shadow.dispose();dome.material.dispose();dome.geometry.dispose()
  for(let m of models)m.geometry.dispose()
  for(let m of labels){m.material.map.dispose();m.material.dispose();m.geometry.dispose()}
 }}
}
