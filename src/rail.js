// Astrakhan I. Arches, flanking four-bay ranges and a low ribbed cupola
// after the period postcard 13b34872fd. Train and platform are illustrative.
import {PI,TAU,cos,sin,ease,hash,mod} from './figures'
import {ivory,white,coal,wood,umber,glass,red,gold,sides} from './architecture'
const iron=0x252e32, steel=0x697777, brass=0xcb9352, claret=0x923827, pane=0x324a53
function windowBay(k,x,z,w,h,door=false){
 const y=door?.24:1.224
 k.push(x,y,z)
 for(let [d,off,c] of [[w+.37,.04,ivory],[w,.095,door?umber:pane]]){
  k.box(0,h/2,off,d,h,.09,c)
  for(let i=0;i<11;i++){
   const a=i/11
   k.box(0,h+i*d*.057,off,d*(1-a**1.48),d*.071,.09,c)
  }
 }
 for(let a of sides){
  k.rod([a*w*.532,h-.02,.175],[a*w*.345,h+w*.38,.175],.105,white)
  k.rod([a*w*.345,h+w*.38,.175],[0,h+w*.662,.175],.105,white)
  k.box(a*w*.225,.487*h,.169,.047,h,.045,coal)
 }
 k.box(0,h*.641,.157,.071,h*1.276,.06,coal)
 for(let a of [.34,.87,1])k.box(0,h*a,.174,w,.069,.047,coal)
 k.box(0,0,.151,w+.38,.125,.302,sandstone)
 k.pop()
}
const sandstone=0xc4aa85
export function railSet(b,sign){
 b.box(0,.04,0,130,.068,5.65,0x726455)
 for(let i=-58;i<=58;i++)b.box(i*.643,.104,0,.225,.119,2.63,umber)
 for(let side of sides){
  b.box(0,.198,side*.762,130,.118,.089,steel)
  b.box(0,.158,side*7.313,148,.342,9.456,0xbda78d)
  b.box(0,.307,side*2.723,148,.085,.372,sandstone)
  for(let j=-28;j<29;j++)b.box(j*1.33,.354,side*2.718,1.316,.032,.426,ivory)
 }
 b.push(1.78,0,-15.2)
 station(b)
 b.pop()
 sign('А С Т Р А Х А Н Ь',1.78,4.102,-11.788,4.915,.834,'#fff5d6','#273b40')
}
export function station(b){
 // Recessed central block and paired wings.
 b.box(0,4.913,-4.31,11.92,9.826,8.62,0xf5e7ca)
 for(let h of [6.113,9.346,9.716])b.box(0,h,-4.318,12.219,.187,8.917,white)
 for(let j=-1;j<=1;j++)windowBay(b,j*2.62,0,1.869,4.03,true)
 for(let j=0;j<10;j++){
  const a=j/10,r=11.82*Math.sqrt(1-a**1.4)
  b.part('t',0,9.986+j*.346,-4.36,r,.452,r,0x748283)
 }
 for(let j=0;j<42;j++){
  let a=j*TAU/42
  for(let l=0;l<7;l++){
   const point=u=>[6.019*Math.sqrt(1-u**1.4)*cos(a),9.77+3.51*u,-4.36+6.019*Math.sqrt(1-u**1.4)*sin(a)]
   b.rod(point(l/7),point((l+1)/7),.068,0x485861)
  }
 }
 b.part('c',0,13.96,-4.36,.074,1.653,.074,iron)
 b.part('c',0,13.34,-4.36,2.022,.141,2.022,steel)
 for(let a of sides){
  b.push(a*10.8,0,2.71)
  b.box(0,3.72,-5.31,12.593,7.44,10.62,0xf2e3c9)
  for(let h of [.684,7.19,7.463])b.box(0,h,-5.323,12.95,.154,10.959,h>7.4?steel:white)
  for(let j=0;j<4;j++){
   let x=(j-1.5)*2.695
   windowBay(b,x,0,1.599,3.524)
   for(let i=-2;i<=2;i++)b.part('c',x+i*.229,6.424-.166*Math.abs(i),.082,.133,.133,.133,sandstone)
  }
  for(let s of sides)b.box(s*6.114,3.9,.073,.363,7.617,.348,ivory)
  b.pop()
  for(let j=0;j<3;j++){
   let x=(1.9+j*1.222)*a
   b.part('c',x,1.861,2.744,.202,3.706,.202,white)
   for(let h of [.29,3.362])b.box(x,h,2.744,.362,.287,.362,ivory)
  }
  for(let j=0;j<60;j++){
   const x=(17.49+.224*j)*a
   b.box(x,1.26,2.65,.041,2.43,.045,iron)
   b.part('p',x,2.5,2.65,.11,.149,.11,iron)
   if(j%15===0)b.box(x,1.381,2.65,.37,2.775,.374,ivory)
  }
  for(let h of [.31,2.236])b.box(a*24.12,h,2.65,13.544,.069,.09,iron)
 }
 b.box(0,3.791,1.532,10.039,.246,3.61,steel)
 b.box(0,3.606,3.203,10.028,.195,.271,ivory)

}
function axle(k,x,r,turn){
 const y=r+.26
 for(const s of sides){
  k.push(x,y,s*.79,0,1,-turn)
  k.part('ring',0,0,0,2*r,2*r,1.155,steel)
  for(let j=0;j<7;j++)k.box(0,0,0,1.774*r,.083,.085,claret,j*PI/7)
  k.part('c',0,0,0,.312,.36,.312,iron,0,0,PI/2)
  k.pop()
 }
}
function engine(k,d){
 k.box(-.097,1.304,0,8.497,.455,2.24,iron)
 k.box(-.09,1.451,0,8.56,.11,2.563,claret)
 k.part('c',.763,2.332,0,1.986,5.862,1.986,0x233c3d,PI/2)
 for(let x of [-1.76,-.65,.62,1.989,2.823])k.part('c',x,2.331,0,2.033,.071,2.036,brass,PI/2)
 k.part('c',3.277,2.332,0,2.033,.96,2.033,iron,PI/2)
 k.part('c',3.822,2.334,0,1.632,.132,1.632,steel,PI/2)
 k.part('c',3.91,2.332,0,1.361,.086,1.361,iron,PI/2)
 k.part('c',3.965,2.33,0,.4,.139,.4,brass,PI/2)
 k.part('w',2.852,3.89,0,.719,1.618,.716,iron)
 k.part('c',2.852,4.648,0,.868,.116,.863,iron)
 for(let x of [-1.328,.699]){
  k.part('c',x,3.385,0,.81,.641,.812,0x314e47)
  k.egg(x,3.711,0,.805,.376,.799,brass)
 }
 k.box(-2.953,2.745,0,2.337,2.59,2.47,0x29413e)
 k.box(-2.953,4.102,0,2.749,.172,2.782,iron)
 k.box(4.052,1.162,0,.354,.315,2.569,claret)
 for(let s of sides){
  k.box(-2.872,3.145,1.247*s,1.44,1.121,.067,brass)
  k.box(-2.872,3.145,1.292*s,1.301,.967,.064,0x14212c)
  k.box(-2.881,3.16,1.347*s,.077,1.021,.091,brass)
  k.part('c',3.658,1.84,s*.991,.353,.29,.351,brass,PI/2)
  k.part('lit',3.817,1.843,s*.992,.046,.215,.224,0xffde77)
  k.part('c',4.31,1.168,s*.832,.383,.326,.387,iron,PI/2)
  k.part('c',.53,2.257,s*1.041,.061,5.048,.061,brass,PI/2)
 }
 const a=d/.737
 for(let x of [-2.345,-.73,.885])axle(k,x,.737,a)
 axle(k,2.925,.437,d/.437)
 for(let s of sides){
  let u=.367*cos(a),v=.997-.367*sin(a)
  k.box(-.73+u,v,s*1.126,3.406,.121,.14,steel)
  k.rod([-.73+u,v,s*1.231],[2.887,.892,s*1.231],.113,sandstone)
  k.part('c',2.887,.89,s*1.135,.492,1.24,.491,iron,PI/2)
 }
 k.box(-6.584,1.97,0,4.034,1.541,2.389,0x233c3d)
 k.box(-6.58,1.237,0,4.201,.267,2.512,claret)
 for(let i=0;i<24;i++)k.part('l',-8.282+hash(i)*3.339,2.685+hash(i*.46)*.342,hash(i+9)*1.77-.9,.539,.49,.612,iron)
 for(let x of [-7.936,-5.272])axle(k,x,.52,d/.52)
 k.box(-8.98,1.329,0,9.825,.22,.331,iron)
 k.box(-14.83,2.498,0,11.21,2.47,2.479,0x416253)
 k.part('r',-14.843,3.825,0,11.633,.329,2.686,0x665f4d)
 for(let s of sides){
  for(let j=0;j<8;j++){
   const x=-19.121+j*1.229
   k.box(x,2.796,s*1.249,.969,1.156,.07,wood)
   k.box(x,2.807,s*1.291,.82,.987,.043,glass)
   k.box(x,3.046,s*1.34,.825,.076,.048,wood)
  }
  for(let h of [1.552,2.051,3.57])k.box(-14.833,h,s*1.254,11.23,.065,.061,brass)
 }
 for(let x of [-19.42,-18.29,-11.46,-10.31])axle(k,x,.509,d/.509)
}
export function railAction(k,t,actor){
 let d=24.42*(1-(1-Math.min(t/15,1))**2)
 k.push(d-15.5,0,0)
 engine(k,d)
 for(let j=0;j<18;j++){
  const u=mod(t*.24+j/18,1),r=(.491+u*.451)*(1-ease(.52,1,u))
  k.part('l',2.86-u*(1.154+6*(1-ease(1,14,t)))+.23*sin(j),4.811+u*4.594,.268*cos(j),r*1.446,r,r,j%2?0xb3b4af:0xc7c9c4,j)
 }
 k.pop()
 for(let j=0;j<9;j++)actor(30+j,-7.896+j*1.957,.34,3.24+hash(j)*1.209,1.27+.546*hash(4*j),j===5&&t>5?'wave':'')
 actor(15,11.439-t*1.125,.34,5.56,PI,'carry',t*1.125)
 actor(4,-12.741+t*1.048,.34,6.732,0,'',t*1.048)
}
