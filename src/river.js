// World metres, +X towards the bow. River views locate a scene on its
// documented waterway.
import * as T from 'three'
import {person,PI,sin,cos,hash,mod} from './figures'
import {samolyot,samolyotAt,on} from './piers'

const commons='https://commons.wikimedia.org/wiki/File:'
const archive='https://archive.org/details/'
export const riverViews=[
 {id:'friedrich',year:1636,x:-365,z:-139,yaw:-2.14,d:53,angle:.23,h:10.7,
  title:'Салют с «Фридриха»',text:'Посреди Волги корабль голштинского посольства даёт залп из всех пушек. На берегу собралась толпа.',source:'https://www.vostlit.info/Texts/rus7/Olearij/text11.phtml?id=1036'},
 {id:'ferry',year:1858,x:-794,z:-130,yaw:-1.97,d:22,angle:.39,h:1.35,
  title:'Переправа Дюма',text:'Тарантас Дюма уже на лодке. Купола Астрахани тают в темноте, Волга под луной похожа на расплавленное серебро.',source:archive+'india.history.resource.73955/page/n421/mode/1up'},
 {id:'kutum',year:1894,x:837,z:-400,yaw:2.94,d:38,angle:.33,h:3.1,
  title:'Рыбацкие суда на Кутуме',text:'За мачтами не видно домов. Рыбацкие суда стоят на Кутуме борт к борту, как на снимке 1894 года.',source:commons+'Рыбацкие_суда_на_реке_Кутуме._1894_г._Астрахань..jpg'},
 {id:'steamers',year:1896,x:372,z:-1045,yaw:-1.2,d:150,angle:.3,h:4,
  title:'Девять пристаней подряд',text:'Вдоль Пароходной улицы причаливали «Лебедь», «Масис», «По Волге», Орехов, Зевеке, «Восточное общество», «Дружина», Туманьянц и Сапожников. У каждого была своя пристань.',source:commons+'Astrakhan_plan_1896.jpg'},
 {id:'port17',year:1900,x:-1055,z:236,yaw:.95,d:44,angle:.2,h:5,
  title:'Арка у 17-й пристани',text:'С пристани «Кавказа и Меркурия» в город выходили через деревянную арку, всю в резьбе. За ней ждали извозчики.',source:commons+'Астрахань_Триумфальная_арка_в_порту.jpg',also:commons+'Astrakhan_plan_1896.jpg'},
 {id:'samolyot',year:1900,x:-496,z:-189,yaw:-1.86,d:68,angle:.55,h:4.2,
  title:'Пристань «Самолёта»',text:'Здесь причаливали пароходы общества «Самолёт». Сейчас рядом выходит к реке улица Пугачёва.',source:commons+'Астрахань_Пристань_Общества_Самолёт_на_Волге.jpg'},
 {id:'bathing',year:1925,x:260,z:548,yaw:.61,d:21,angle:.41,h:1.6,
  title:'Купание в канале',text:'Жара, июль 1925 года, астраханцы купаются прямо в канале. Нансен их сфотографировал.',source:commons+'No-nb_bldsa_6d228.jpg'},
 {id:'cages',year:1925,x:-200,z:-407,yaw:-2.88,d:22,angle:.48,h:1.6,
  title:'«Живая рыба»',text:'Рыбу здесь держали живой, прямо в Волге. У садка был свой заведующий, Фёдор Куракин, и свой телефон: 4-46.',source:archive+'01006806619/page/n237/mode/1up'},
 {id:'meteor',year:1965,x:-480,z:-390.8,yaw:-1.917,d:48,angle:.254,h:2.45,
  title:'«Метеор-15»',text:'В 1965 году «Метеор-15» возил пассажиров из Астрахани во Владимировку. На борт помещалось 124 человека.',source:'https://www.spkfleet.ru/meteor.htm'},
 {id:'raketa',year:1975,x:-710,z:-170.15,yaw:-1.936,d:38,angle:.22,h:1.94,
  title:'«Ракета-45»',text:'На корме у «Ракеты» была открытая площадка. Эта ходила из Астрахани больше двадцати лет, с 1962 года.',source:'https://www.spkfleet.ru/raketa.htm'},
 {id:'floating',year:1985,x:-997,z:134,yaw:-1.9,d:62,angle:.25,h:7,
  title:'Вокзал на воде',text:'Речной вокзал с колоннами и башенкой стоял не на берегу, а на воде. Потом его увели в низовья дельты, и в нём поселились рыбаки.',source:'https://pastvu.com/p/572498',also:'https://perito.media/posts/gde-eto-neveroyatnoe-mesto-byvshii-rechnoi-vokzal-v-delte-volgi'}
]
const sides=[-1,1],navy=0x1f465e,azure=0x277c91,glass=0x245267,light=0xfaf3dd,red=0xb8402e
const oak=0xad693b,deck=0xdbac70,tar=0x392e2c,wood=0x724228,brass=0xdfa551,foam=0xe5fcf6
const metal=0x292f34,rope=0x705744,green=0x43736a

// Reuse a small set of lofted hulls, roofs and sails in Kit. Coordinates in
// each horizontal slice are [height, beam, stern, stem, sheer at the ends].
const forms=new Map(),skin=new T.MeshLambertMaterial({side:T.DoubleSide,flatShading:true})
function surface(k,name,shape,x,y,z,w,h,d,color){
 const key='river_'+name
 if(!k.parts[key]){
  if(!forms.has(key)){
   let vertices=[]
   const quad=(a,b,c,e)=>vertices.push(...a,...b,...c,...a,...c,...e)
   shape(quad)
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.computeVertexNormals()
   forms.set(key,g)
  }
  const obj=k.parts[key]=new T.InstancedMesh(forms.get(key),skin,96)
  obj.count=0;obj.frustumCulled=false;obj.castShadow=obj.receiveShadow=k.shadow
  obj.instanceMatrix.setUsage(T.DynamicDrawUsage);k.root.add(obj)
 }
 k.part(key,x,y,z,w,h,d,color)
}
const boat=[[0,.29],[.08,.69],[.22,.95],[.4,1],[.6,.99],[.77,.86],[.91,.5],[1,.012]]
const fast=[[0,.86],[.06,.98],[.24,1],[.56,1],[.75,.95],[.87,.76],[.95,.42],[1,.01]]
const salon=[[0,.57],[.028,.84],[.07,.99],[.12,1],[.86,1],[.93,.96],[.98,.76],[1,.46]]
function loft(profile,levels){
 return quad=>{
  const slice=([y,b,l,r,s=0],i,side)=>[l+(r-l)*profile[i][0],y+s*(2*profile[i][0]-1)**4,b*side*.5*profile[i][1]]
  let last=profile.length-1
  for(let j=1;j<levels.length;j++){
   const low=(i,s)=>slice(levels[j-1],i,s),high=(i,s)=>slice(levels[j],i,s)
   for(let i=0;i<last;i++)for(let s of sides)quad(low(i,s),low(i+1,s),high(i+1,s),high(i,s))
   for(let i of [0,last])quad(low(i,-1),low(i,1),high(i,1),high(i,-1))
   if(j===levels.length-1)for(let i=0;i<last;i++)quad(high(i,-1),high(i,1),high(i+1,1),high(i+1,-1))
  }
 }
}
const timber=loft(boat,[[-.39,.5,-.38,.35],[.13,.79,-.43,.43,.12],[1,1,-.5,.5,.29]])
const planks=loft(boat,[[.91,.96,-.48,.48,.27],[.94,.96,-.48,.48,.27]])
function hull(k,l,w,h,paint=wood){
 surface(k,'timber',timber,0,0,0,l,h,w,paint)
 surface(k,'deck',planks,0,.08*h,0,l,h,w,deck)
 for(let s of sides)for(let i=1;i<boat.length;i++){
  const p=([u,b])=>[l*(u-.5),h*(1+.29*(2*u-1)**4),w*.499*s*b]
  k.rod(p(boat[i-1]),p(boat[i]),Math.max(.068,w*.034),tar)
 }
}
function figure(k,n,y,t,x,h,z,a=0,pose=''){
 k.push(x,h,z,a);person(k,n,y,t,null,pose,true);k.pop()
}
function rail(k,x,y,z,len,high=.84,tone=light,spacing=1.7){
 for(let h of [high*.52,high])k.box(x,y+h,z,len,.045,.045,tone)
 const n=Math.ceil(len/spacing)
 for(let j=0;j<=n;j++)k.box(x+len*(j/n-.5),y+high*.5,z,.055,high,.055,tone)
}
function barrel(k,x,y,z,s=1){
 k.push(x,y,z,0,s)
 k.part('w',0,.22,0,.65,.44,.65,oak);k.part('t',0,.65,0,.65,.44,.65,oak)
 for(let i of [.16,.44,.73])k.part('c',0,i,0,i===.44?.665:.535,.056,i===.44?.665:.535,metal)
 k.pop()
}
function flag(k,x,y,z,w,color){
 for(let i=0;i<6;i++)k.box(x-w*(i+.5)/6,y+.046*w*sin(i*.9),z+.064*w*sin(i*1.5),w*.184,w*.49,.028,color,0,.4*cos(i*1.5))
}
function sail(quad){
 const p=(i,j)=>[.2*sin(PI*j/7)+.064*sin(PI*i/9),1-j/7,(i/9-.5)*(1+.25*j/7)]
 for(let i=0;i<9;i++)for(let j=0;j<7;j++)quad(p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j))
}
function embassy(k){
 hull(k,36,7.9,2.48,wood)
 k.box(-11,3.44,0,7.5,1.51,5.65,oak);k.box(-11,4.26,0,7.9,.22,5.96,deck)
 for(let s of sides){
  for(let j=0;j<7;j++){
   let x=-9+j*3
   k.box(x,1.73,s*(3.78-.008*x*x),1,.83,.25,tar)
   k.part('c',x,1.64,s*(4.04-.008*x*x),.32,1.11,.32,metal,0,0,PI/2)
  }
  rail(k,-11,4.31,s*2.83,7.6,.98,tar,1.18)
  rail(k,1,2.57,s*3.52,17,.87,oak)
  for(let i=0;i<6;i++)k.box(-14+i*1.13,3.67,s*2.84,.65,.66,.08,glass)
  k.rod([-16,3.23,s*1.58],[-11,4.64,s*2.92],.19,brass)
  k.rod([11,2.71,s*2.9],[17,3.53,s*.45],.21,brass)
 }
 k.rod([13,2.83,0],[24,6.8,0],.32,oak)
 for(let [x,height,w,h] of [[-11,17,5.8,5.3],[-.5,25,11,8.7],[10,21,9,7.4]]){
  k.part('t',x,1.23+height*.5,0,.41,height,.41,oak)
  k.part('w',x,height*.69,0,1.61,.7,1.61,wood)
  for(let s of sides)for(let i=0;i<3;i++)k.rod([x,height*.7,0],[x-1.4-i*1.1,3.02,s*(x<-4?2.76:3.37)],.067,rope)
  k.rod([x,height+.8,0],[x+10,x>5?5.18:3.4,0],.059,tar)
  k.push(x,0,0,-.79)
  for(let j=0;j<(x<-4?1:2);j++){
   let wide=j?w*.6:w,high=j?h*.58:h,y=height*.67+(j?.61:-h-.87)
   k.rod([0,y+high,-wide*.66],[0,y+high,wide*.66],.16,wood)
   surface(k,'canvas',sail,0,y,0,high,high,wide,j?0xf4e1b3:0xfff0cc)
   for(let s of sides){
    k.rod([0,y+high,s*wide*.63],[0,y,s*wide*.62],.052,rope)
    k.rod([0,y+high,s*wide*.63],[0,height,0],.046,rope)
   }
  }
  k.pop();flag(k,x,height+.72,0,2.1,x<0?red:navy)
 }
}
// rigged: a mast, false: two oars, null: an empty moored boat.
export function skiff(k,rigged=true,t=0){
 hull(k,6.1,1.52,.48,tar)
 for(let x of [-1.51,-.18,1.41])k.box(x,.553,0,.3,.084,1.16,oak)
 if(rigged){
  k.rod([.62,.4,0],[.48,6.7,0],.119,oak)
  k.rod([.48,6.42,0],[2.79,.52,0],.033,rope)
  k.rod([.48,6.42,0],[-2.75,.52,0],.033,rope)
  k.rod([.5,5.7,0],[-1.51,.59,.31],.112,wood)
  k.rod([.5,4.74,0],[-1.26,1.09,.3],.239,light)
 }else if(rigged!==null)for(let s of sides)oar(k,-.63,.92,s*.2,t,s,1)
}
function oar(k,x,y,z,t,s,scale){
 k.push(x,y,z,s*.4*cos(t*2),scale,0,s*(.32+.085*sin(t*2)))
 k.box(0,0,s*1.45,.064,.065,2.9,oak)
 k.part('r',0,0,s*2.58,.205,.084,.78,deck)
 k.pop()
}
function ferry(k,t){
 hull(k,11.5,4.45,.61)
 for(let s of sides){
  for(let x of [-1.13,.89]){
   k.part('ring',x,1.21,s*.755,1.12,1.12,1,tar)
   for(let i=0;i<6;i++)k.box(x,1.21,s*.755,1.04,.039,.041,oak,i*PI/6)
   k.part('c',x,1.21,s*.755,.217,.22,.217,wood,0,0,PI/2)
  }
  for(let x of [-2.9,2.8]){
   k.box(x,1.03,s*1.23,.64,.124,.6,wood)
   figure(k,s<0?6:11,1858,t,x,.64,s*1.23,PI,'sit')
   oar(k,x-.43,1.48,s*1.41,t,s,1.44)
  }
 }
 k.box(0,1.28,0,3.14,.26,1.37,wood)
 k.part('r',-.48,1.59,0,1.7,.56,1.31,red)
 k.egg(-.98,1.84,0,1.91,1.86,1.84,0x493632)
 k.egg(-.55,1.82,0,1.24,1.54,1.6,0xb18a59)
 k.box(.88,1.57,0,.81,.37,1,oak)
 k.box(1.28,1.9,0,.083,.65,1,tar)
 figure(k,19,1858,t,-2.86,.64,0,0,'sit')
 barrel(k,1.91,.63,0,.85)
}
function pier(k,x,z,w,d,h=.72){
 k.box(x,h-.24,z,w,.27,d,wood)
 const steps=Math.ceil(d/.35)
 for(let i=0;i<steps;i++)k.box(x,h-.058,z+d*((i+.5)/steps-.5),w+.07,.115,d/steps-.009,i%3===1?deck:0xbc8654)
 for(let s of sides)for(let d1 of sides){
  k.part('c',x+s*(w/2-.16),h*.5,z+d1*(d/2-.16),.265,h+1.02,.265,tar)
  k.part('c',x+s*(w/2-.16),h+.515,z+d1*(d/2-.16),.241,.05,.241,deck)
 }
}
function shed(k,x,y,z,w,d,h,tone,roof){
 k.box(x,y+h*.5,z,w,h,d,tone)
 for(let s of sides){
  k.box(x,y+h+.037*d,z+s*d*.26,w+.51,.154,d*.58,roof,0,0,s*.237)
  for(let i=-1;i<2;i++)k.box(x+s*w*.5,y+h*.5,z+i*d*.49,.093,h,.12,light)
 }
 k.box(x,y+h+.112*d,z,w+.62,.13,.17,roof)
}
function ring(k,x,y,z){
 k.part('ring',x,y,z,.84,.84,.86,red)
 for(let i=0;i<4;i++)k.box(x+.372*cos(i*PI/2),y+.372*sin(i*PI/2),z,.119,.119,.11,light)
}
// Pier and shop lettering built from the same instanced stock as handrails.
const letters={С:[15,16,16,16,15],А:[14,17,31,17,17],М:[17,27,21,17,17],О:[14,17,17,17,14],Л:[15,9,9,9,17],Е:[31,16,30,16,31],Т:[31,4,4,4,4],Ъ:[24,8,14,9,14],Ж:[21,21,14,21,21],И:[17,19,21,25,17],В:[30,17,30,17,30],Я:[15,17,15,9,17],Р:[30,17,30,16,16],Ы:[17,17,29,21,29],Б:[31,16,30,17,30],' ':[0,0,0,0,0]}
function board(k,x,y,z,label,size,paint){
 k.push(x,y,z,PI,size)
 k.box(0,0,0,label.length*6+3,8,.88,brass)
 k.box(0,0,.37,label.length*6+2,7,.48,paint)
 for(let j=0;j<label.length;j++)for(let [r,value] of letters[label[j]].entries()){
  for(let i=0;i<5;i++)if(value&(16>>i))k.box(6*(j-label.length/2)+.5+i,2-r,.77,1.015,1.015,.41,light)
 }
 k.pop()
}
function landing(k){
 pier(k,0,10,4.6,16)
 pier(k,0,0,30,8)
 k.box(0,.12,0,29,.8,7.96,tar)
 shed(k,0,.72,.23,23,5.3,3.26,0xd5ad71,green)
 for(let i=-5;i<=5;i++){
  k.box(i*1.94,2.34,-2.5,1.53,2.36,.15,light)
  k.box(i*1.94,2.34,-2.6,1.31,2.05,.1,i?glass:wood)
  k.box(i*1.94,2.79,-2.66,1.35,.074,.07,light)
  k.box(i*1.94,2.34,-2.66,.076,2.06,.07,light)
 }
 for(let s of sides){
  rail(k,s*7.54,.74,-3.75,12,.88,light)
  k.rod([s*11,.74,-2.63],[s*11,8.86,-2.63],.13,light)
  flag(k,s*11,8.19,-2.63,2.37,red)
  ring(k,s*9.7,1.38,-3.88)
  for(let i=0;i<6;i++)barrel(k,s*(12.45+i%2),.73,-1.76+Math.floor(i/2)*1.12)
 }
 board(k,0,4.51,-2.83,'САМОЛЕТЪ',.222,navy)
 k.box(6.93,1.09,-6.29,1.89,.16,4.64,deck,0,0,.165)
}
function paddle(k){
 hull(k,48,7.3,1.1,tar)
 k.box(0,1.33,0,37,.31,6.5,light)
 for(let level=0;level<2;level++){
  let y=1.49+level*2.64,w=level?24:30
  k.box(0,y+1.21,0,w,2.45,4,level?light:0xb5733e)
  k.box(0,y+2.53,0,w+5,.237,6.9,light)
  for(let s of sides){
   for(let i=0;i<w/1.5;i++){
    k.box(i*1.5-w*.5+.75,y+1.42,s*2.03,.838,1.22,.078,glass)
    k.box(i*1.5-w*.5+.75,y+1.66,s*2.09,.89,.074,.043,light)
   }
   for(let i=0;i<=10;i++)k.box((i/10-.5)*(w+4),y+1.22,s*3.24,.095,2.52,.095,light)
   rail(k,0,y,s*3.26,w+4,.93)
  }
 }
 for(let s of sides){
  k.part('c',-1.75,1.13,s*4.36,5.22,2.31,5.22,light,0,0,PI/2)
  k.part('c',-1.75,1.13,s*5.53,4.66,.09,4.66,red,0,0,PI/2)
  for(let i=0;i<16;i++)k.box(-1.75,1.13,s*5.6,4.65,.096,.082,light,i*PI/16)
  k.part('c',-1.75,1.13,s*5.65,1.04,.13,1.04,brass,0,0,PI/2)
  k.box(-1.73,3.92,s*4.21,6.6,.3,3.29,light)
  rail(k,-1.73,4.08,s*5.73,6.46)
  for(let x of [-11,9])ring(k,x,4.97,s*3.37)
  k.rod([17,1.27,s*2.13],[16.5,9.3,0],.046,tar)
  k.rod([-17,1.27,s*2.13],[-16.5,9.3,0],.046,tar)
 }
 for(let s of sides){
  k.rod([s*16.5,1.44,0],[s*16.5,10.47,0],.171,oak)
  flag(k,s*16.5,9.79,0,2.77,s>0?navy:red)
 }
 k.box(7,7.48,0,4.2,1.51,4.11,wood)
 k.box(7,7.65,0,4.28,.761,4.19,glass)
 for(let s of sides)for(let i=-2;i<=2;i++)k.box(7+i,7.62,s*2.14,.093,.86,.09,light)
 k.box(7,8.28,0,4.91,.22,4.72,light)
 k.push(-1.63,6.66,0,0,1,.111)
 k.part('c',0,3.61,0,1.91,7.46,1.91,metal)
 k.part('c',0,5.24,0,1.94,1.78,1.94,brass)
 k.part('c',0,7.26,0,2.06,.281,2.06,tar);k.pop()
}
function kutum(k){
 pier(k,0,10,49,4.2)
 pier(k,0,13.6,2.62,4.1)
 for(let i=-6;i<=6;i++){
  let x=i*3.33,scale=1.29+.5*hash(i+13)
  k.push(x,0,2.44+hash(i)*.55,PI/2+.042*sin(i),scale)
  skiff(k);barrel(k,-1.06,.52,-.22,.78)
  k.box(1.19,.82,0,.94,.59,1.02,i%2?wood:green)
  k.rod([-2.87,.63,0],[-5.71/scale,.88,.31],.041,tar)
  k.pop()
  barrel(k,i*3.56,.72,9.38)
  if(i%3===0)barrel(k,i*3.56+1.13,.72,9.31)
 }
 for(let s of sides){
  k.push(6*s,0,-4.34,s*.19,1.35)
  skiff(k)
  for(let i=0;i<8;i++)k.egg(-1.64+.35*(i%3),.65,.3*cos(i),.6,.36,.54,green)
  k.pop()
 }
}
function bathing(k){
 pier(k,0,-4.27,12.2,4.61,.62)
 pier(k,0,-8.6,2.21,4.1,.61)
 for(let s of sides){
  pier(k,5.21*s,1.16,1.68,6.47,.59)
  shed(k,3.21*s,.61,-4.56,4.69,2.86,2.74,green,0x864535)
  for(let i=0;i<3;i++){
   let x=s*(1.76+i*1.45)
   k.box(x,1.76,-3.081,1.14,2.36,.136,light)
   k.box(x,1.74,-2.987,.968,2.15,.087,i%2?0x598c87:green)
   for(let j=-2;j<=2;j++)k.box(x+j*.199,1.74,-2.922,.02,2.13,.036,0x345357)
   k.egg(x+.36,1.74,-2.89,.111,.11,.09,brass)
  }
  k.push(5.85*s,.61,1,PI/2);rail(k,0,0,0,6.03,.92,wood);k.pop()
  for(let dz of [-.4,.4])k.rod([s*4.1,-.65,2.22+dz],[s*4.1,1.28,2.22+dz],.083,oak)
  for(let i=0;i<4;i++)k.box(s*4.1,.49-.28*i,2.22,.194,.086,.89,deck)
 }
}
function cages(k){
 pier(k,0,9,2.65,11)
 pier(k,0,2.68,14,3.77)
 shed(k,0,.72,2.77,8.8,2.52,2.71,wood,green)
 for(let x of [-2.6,0,2.6]){
  k.box(x,2.01,1.43,2.05,1.95,.173,tar)
  k.box(x,1.26,1.26,2.33,1.08,.48,oak)
  k.box(x,1.82,1.12,2.45,.085,.93,deck)
  for(let i=0;i<4;i++)k.egg(x-.91+i*.561,1.907,1.1,.241,.163,.77,i%2?0xb8c1ad:0x81928b,0,.45)
 }
 board(k,0,3.55,1.31,'ЖИВАЯ РЫБА',.109,red)
 for(let s of sides){
  barrel(k,s*5,.72,1.82);barrel(k,s*5.5,.72,2.86)
  pier(k,s*6.31,-1.51,1.29,4.84)
  pier(k,s*2.01,-1.49,1.21,4.92)
  for(let x of [s*4.14,0]){
   if(x===0&&s>0)continue
   for(let side of sides)k.box(x,.27,-1.43+side*2.14,3.52,.56,.19,wood)
   for(let i=-8;i<=8;i++){
    const h=x===0||i<0?.251:.406
    if(x!==0||Math.abs(i)>5)k.box(x+i*.186,h,-1.43,.114,.117,4.19,oak)
    k.box(x+i*.186,.24,-3.71,.104,.77,.121,wood)
   }
   for(let i=0;i<(x?6:0);i++){
    let z=hash(i*7)*3.29-3.09,u=x+hash(i+4)*2.45-1.32
    k.egg(u,.071,z,.732,.194,.208,i%3?0x6c8381:0xbecab5)
    k.part('p',u-.33,.082,z,.2,.21,.26,navy,-PI*.5)
   }
  }
 }
}
export function riverbank(k,year,D){
 if(year===1636){k.push(-365,.09,-139,.596);embassy(k);k.pop()}
 if(year>=1894&&year<=1925){k.push(837,.025,-400,-.575);kutum(k);k.pop()}
 if(on(samolyot,year)){
  const [x,z]=samolyotAt(year);k.push(x,.02,z,samolyot.yaw);landing(k)
  k.push(0,0,-11.5);paddle(k);k.pop();k.pop()
 }
 if(year===1925){
  k.push(260,.022,548,.111);bathing(k);k.pop()
  k.push(-200,.02,-407,.668);cages(k);k.pop()
 }
}

// Wing-borne posture. Project 342 has a low bow saloon, a raised wheelhouse
// and a roof over the aft passage. Project 340 has an open stern promenade.
const lower=loft(fast,[[0,.69,-.469,.37],[.5,.91,-.49,.44],[1,1,-.5,.5]])
const upper=loft(fast,[[0,.985,-.5,.49],[1,1,-.5,.5,.22]])
const cabin=loft(salon,[[0,1,-.5,.5],[.53,.978,-.496,.48],[.89,.888,-.482,.438],[1,.56,-.461,.402]])
function saloon(k,x,h,len,width,height,windows){
 surface(k,'saloon',cabin,x,h,0,len,height,width,light)
 surface(k,'glass',cabin,x-len*.009,h+.178*height,0,len*.991,height*.662,width*1.009,glass)
 for(let s of sides){
  for(let j=0;j<=windows;j++){
   let i=x+len*(j/windows*.75-.385)
   k.rod([i,h+height*.12,s*width*.5],[i-.13,h+height*.818,s*width*.453],j===0||j===windows?.15:.092,light,'b')
  }
  for(let i of [.11,.86])k.box(x-len*.016,h+height*i,s*width*(i<.5?.493:.45),len*.742,.083,.11,light)
  k.rod([x+len*.45,h+height*.256,s*width*.358],[x+len*.39,h+height*.845,s*width*.332],.106,light)
 }
}
function hydrofoil(k,meteor){
 const l=meteor?34.6:26.96,w=meteor?5.28:3.86,h=meteor?1.98:1.62
 surface(k,'chines',lower,0,.56,0,l,.68,w,meteor?red:navy)
 surface(k,'body',upper,0,1.12,0,l,h-1.1,w,light)
 surface(k,'belt',upper,0,1.17,0,l*1.004,.18,w*1.008,azure)
 for(let x of [-l*.41,l*.3]){
  k.box(x,-.04,0,.81,.22,w*1.27,navy)
  for(let s of sides){
   k.rod([x+.19,1.02,w*.32*s],[x-.21,-.17,w*.51*s],.263,metal,'b')
   k.box(x,.17,w*.5*s,1.01,.21,.47,light)
  }
 }
 if(meteor){
  saloon(k,-11.12,h,10.77,4.92,1.76,9)
  saloon(k,1.24,h,11.93,5,1.85,10)
  saloon(k,10.52,h-.011,7.76,4.29,1.37,6)
  k.part('r',-5.31,h+2.01,0,4.44,.475,4.87,light)
  for(let s of sides){
   k.box(-5.22,h+.097,s*2,3.51,.173,1.96,light)
   k.box(-5.72,h+1.01,s*2.3,.159,2.01,.148,light)
   rail(k,-5.31,h+.17,s*2.51,2.47,.82,light,.86)
   ring(k,-5.28,h+.76,s*2.58)
   k.box(-6.5,h+.97,s*2.46,.86,1.89,.117,light)
   k.box(-.31,h+.86,s*2.46,.42,1.78,.117,light)
  }
 }else{
  saloon(k,3.11,h,17.97,3.81,1.91,13)
  k.part('r',-6.63,h+.77,0,4.51,1.54,3.51,light)
  for(let s of sides){
   rail(k,-10.31,h+.01,s*1.71,5.33,.86)
   k.box(-10.8,h+.494,s*1.23,3.11,.116,.46,oak)
   k.box(-10.8,h+.7,s*1.39,3.11,.58,.104,wood)
   for(let i=0;i<9;i++)k.box(-7.72+i*.183,h+.838,s*1.775,.077,.634,.071,navy)
   ring(k,-9.76,h+.56,s*1.81)
  }
  k.push(-12.99,h,0,PI/2);rail(k,0,0,0,3.39,.82);k.pop()
 }
 const x=meteor?6.41:-5.4,y=h+(meteor?1.39:1.34)
 saloon(k,x,y,4.66,meteor?3.44:3.13,1.54,4)
 k.part('r',x-.084,y+1.52,0,4.41,.189,meteor?3.47:3.19,light)
 k.rod([x-.87,y+1.57,0],[x-1.38,y+3.12,0],.079,metal)
 k.box(x-1.23,y+2.58,0,.11,.12,1.22,light)
 k.egg(x-1.41,y+3.13,0,.19,.19,.18,light)
 for(let s of sides){
  k.egg(x,y+1.61,s*1.41,.178,.141,.15,s<0?red:green)
  k.rod([l*.425,h+.19,s*w*.33],[l*.485,h+.223,0],.036,light)
  for(let i=-2;i<=2;i++)k.box(l*.046+i*.199,h+1.87,s*.65,.11,.134,.51,light)
 }
}
function wake(k,t,l,w,fast=false){
 const d=fast?2.51:1.27
 for(let s of sides){
  k.egg(-l*.51,.044,s*w*.22,l*d,.032,w*(fast?.45:.08),0xb4e3dc,0,s*.104)
  for(let i=0;i<(fast?42:13);i++){
   let u=mod(hash(i+51*s)+t*(fast?.23:.115),1),x=l*(.33-u*d),z=w*(.5+u*(fast?1.62:1.05))
   let a=(.32+hash(i*7))*(1-u)
   k.egg(x,.047+a*.05,s*(z+hash(i)*w*.19),l*(.044+.22*u),a*w*(fast?.122:.044),.067+w*(fast?.27:.073)*a,i%3?foam:0x9ed8db,0,s*.13)
   if(fast&&i%2===0)k.egg(x-l*.67,.046,s*w*(.42+u*.27),l*.167,a*.57,w*.315,foam)
  }
 }
}
// Both fast lanes are well inside Volga polygon 60, including the turning
// room beyond the camera. Keep their offsets in lockstep with the viewer.
const lanes={meteor:[-480,-390.8,8.31],raketa:[-710,-170.15,7.32]}
export function riverOffset(id,t){
 if(id==='ferry'){
  const u=mod(96+1.05*t,246)-96
  return {x:-u*.663,z:-u}
 }
 const lane=lanes[id]
 if(!lane)return {x:0,z:0}
 let dx=mod(lane[0]+1250+lane[2]*t,1240)-1250-lane[0]
 return {x:dx,z:-.735*dx}
}
export function flotilla(k,year,t,cameraPosition,visible,D){
 const view=(x,z,r=800)=>Math.hypot(cameraPosition.x-x,cameraPosition.z-z)<r&&visible(x,z)
 const bob=(x,z,yaw,a,scale=1)=>k.push(x,.034+.028*sin(t*1.96+a),z,yaw,scale,.005*sin(t+a),.016*sin(1.41*t+a))
 if(year===1636&&view(-365,-139)){
  k.push(-365,.09,-139,.596)
  for(let i=0;i<8;i++)figure(k,2+i*3,year,t,-6+i*2.18,2.58,(i%2?1:-1)*2.7,i%2?-PI/2:PI/2,i===4?'wave':'')
  // Twenty-four oars, as described by Olearius.
  for(let s of sides)for(let j=0;j<12;j++){
   let x=(j-5.5)*1.72
   k.push(x,.97,s*(3.21-.006*x*x),s*.112,1,0,s*(.19+.033*sin(t)))
   k.box(0,0,s*2.32,.116,.122,4.63,oak)
   k.box(0,0,s*4.14,.35,.123,1.34,deck)
   k.pop()
  }
  for(let s of sides)for(let i=0;i<7;i++){
   const u=mod(t-.13*i,19)
   if(u<.133)k.part('orb',i*3-9,1.6,s*4.72,.93,.95,.97,0xffd277)
   if(u<2.45){
    let b=.52+1.86*sin(PI*u/2.45)
    k.egg(i*3-9-u,1.73+u**1.6,s*(4.51+2.12*u),b,b*1.21,b*1.43,0xb2b5aa)
   }
  }
  k.pop()
 }
 // Cargo traffic on the Volga near the city. The dredging itself was
 // downstream in the delta, outside the bounds of this ground model.
 if(year===1874){
  for(let j=0;j<6;j++){
   let x=-517+mod(t*1.15+j*19,122),z=-212-(x+463)*.735-j*6.8
   if(view(x,z)){
    bob(x,z,.634,j)
    skiff(k,j%2===0,t)
    figure(k,j*3+12,year,t,-1,.437,0,PI,'sit')
    if(j%2)wake(k,t,6.2,1.55)
    k.pop()
   }
  }
 }
 if(year===1858){
  let {x,z}=riverOffset('ferry',t);x-=794;z-=130
  if(view(x,z)){bob(x,z,2.156,2.1);ferry(k,t);wake(k,t,11.5,4.42);k.pop()}
 }
 // The river traffic beyond the former exchange is a period tableau.
 // Shtylko pp. 55–58 gives the mix of vessels, not a berth or a ship name.
 if((year===1896||year===1912)&&view(-150,-432)){
  k.push(-150,0,-432,.698)
  const u=mod(t*1.92+136,278)-139
  bob(u,-96,.019,3.81)
  paddle(k)
  for(let i=0;i<7;i++)figure(k,32+i,year,t,(i-3)*2.87,4.15,2.72,PI/2,i===1?'wave':'')
  wake(k,t,48,7.5);k.pop()
  for(let i=0;i<4;i++){
   const x=mod(53*i+96+t*(.92+i*.22),177)-88
   bob(i%2?-x:x,-30-13*i,i%2?PI+.035:-.036,i*1.48)
   skiff(k,i%2===0,t)
   figure(k,11+i,year,t,-1.03,.54,0,PI,'sit')
   if(i%2)wake(k,t,6.1,1.52)
   k.pop()
  }
  k.pop()
 }
 if(on(samolyot,year)&&view(...samolyotAt(year))){
  const [x,z]=samolyotAt(year);k.push(x,.024,z,samolyot.yaw)
  for(let i=0;i<11;i++)figure(k,i+1,year,t,(i-5)*1.91,i%2?.73:4.15,i%2?-3.09:-14.26,PI/2,i===6?'wave':'')
  for(let i=0;i<11;i++){
   let u=mod(t*.158+i*.79,1),b=.87+1.74*sin(u*PI)
   k.egg(-2.52-u*10,13.97+5.4*u,-11.5,b*1.57,b,b,0xa2a299)
  }
  k.pop()
 }
 if(year>=1894&&year<=1925&&view(837,-400)){
  k.push(837,.022,-400,-.575)
  for(let i=-4;i<=4;i++)figure(k,i+19,year,t,i*3.47,.72,8.69,PI/2,i%3?'':'work')
  for(let s of sides)figure(k,6+s*2,year,t,s*6+.44,.72,-4.32,0,'work')
  let x=mod(42+t*1.16,96)-48
  bob(x,-10.9,0,1)
  skiff(k,false,t);figure(k,3,year,t,-.18,.433,0,PI,'sit');wake(k,t,6.2,1.55);k.pop()
  k.pop()
 }
 if(year===1925&&view(-200,-407)){
  k.push(-200,.02,-407,.668)
  for(let i=0;i<6;i++){
   const u=t*1.63+i*.81
   k.push(.56*sin(u),.059+.021*sin(u*2),-3.03+i*.626+.188*cos(u),.29*sin(u)+(cos(u)<0?PI:0))
   k.egg(0,0,0,.679,.198,.212,i%3?0x455857:0xabbdbd)
   k.part('p',-.35,.021,0,.197,.21,.249,navy,-PI*.5)
   k.pop()
  }
  for(let i of [-1,1]){
   figure(k,i+9,year,t,i*2,.73,-.51,-PI/2,'trade')
   figure(k,i+7,year,t,i*6.29,.73,-2.1,i>0?PI:0,'work')
  }
  k.pop()
 }
 if(year===1925&&view(260,548)){
  k.push(260,.022,548,.111)
  for(let i=0;i<6;i++){
   const x=2.92*sin(t*.42+i*1.153),z=1.02+.83*i,y=.189+.068*sin(3*t+i)
   k.egg(x,y,z,.258,.335,.261,0xd09a72)
   k.egg(x-.03,y+.102,z,.282,.241,.28,i%3?tar:light)
   k.egg(x,.014,z,.28,.14,.51,0xc08262)
   for(let s of sides)k.egg(x+.152,.021,z+s*(.346+.09*cos(i+t*4)),.41,.092,.118,0xcc966c)
   k.part('ring',x,.02,z,1.33+.147*sin(t*3),.97,.067,foam,0,0,PI/2)
  }
  figure(k,2,year,t,-3.27,.62,-2.39,-PI/2)
  k.pop()
 }
 // Years at Astrakhan by spkfleet.ru: Meteor-15 left in September 1969, Raketa-45
 // made her last voyages in 1985.
 if(year>=1962&&year<=1985)for(let id of ['meteor','raketa']){
  const [x,z]=lanes[id],offset=riverOffset(id,t),u=x+offset.x,v=z+offset.z,meteor=id==='meteor'
  if((meteor&&(year===1962||year>1969))||!view(u,v,1360))continue
  k.push(u,.028+.021*sin(t*3),v,.63385,1,.003*sin(t*2.17),.013*sin(t*1.72))
  hydrofoil(k,meteor);k.pop()
  k.push(u,0,v,.63385);wake(k,t,meteor?34.6:26.96,meteor?5.3:3.89,true);k.pop()
 }
 for(let i=0;i<6;i++){
  const direction=i%2?1:-1,x=mod(649+i*361+direction*1.74*t,1140)-1170
  const z=-.735*x-653-[0,16,58,123,167,212][i]
  if(!view(x,z))continue
  bob(x,z,.634+(direction>0?0:PI),i)
  skiff(k,false,t);figure(k,i+11,year,t,-.18,.448,0,PI,'sit')
  if(i%2)figure(k,i+25,year,t,1.41,.451,0,PI,'sit')
  wake(k,t,6.1,1.54);k.pop()
 }
}
