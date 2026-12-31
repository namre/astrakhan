// Fixed points are in the same east / south metre grid as the city.
// For image references, the historical intervals and inferred details see PARADE.md.
import {PI, sin, cos, TAU, hash, person, cart} from './figures'
import {lamp, crate, wood, ivory, white, coal, umber, glass, red, green, gold, sides} from './architecture'

const iron=0x343b3c, stone=0x998975, plaster=0xedd4a1, bronze=0x493f3b, dark=0x362e31
function guest(k,year,x,z,angle,id,pose=''){
 k.push(x,0,z,angle)
 person(k,id,year,0,null,pose,false)
 k.pop()
}
function court(k,year){
 const late=year>=1769
 k.push(304,0,-20,late?0:.045)
 k.box(0,-.077,0,66,.123,64,late?0xcca875:0xb4966d)
 // Trading sheds open to the yard. Covered walkway, hinged shutters, bolts of cloth.
 for(const [x,z,r,n] of [[0,-24,0,11],[-25,0,PI/2,8],[0,23,PI,11],...(late?[[26,-12,-PI/2,3],[26,12,-PI/2,3]]:[])]){
  k.push(x,0,z,r)
  let w=n*4.25
  k.box(0,1.58,-1.64,w,3.3,4.7,late?0xb28459:wood)
  k.box(0,.1,1.68,w+.5,.23,2.4,0xc09766)
  k.box(0,2.78,2.57,w+.32,.26,.23,umber)
  for(const s of sides)k.box(0,3.55,-.5+s*2,w+.71,.22,4.41,late?0x765040:0x685346,0,0,s*.381)
  for(let i=0;i<n;i++){
   let u=(i-(n-1)/2)*4.25,c=[green,ivory,red,0x547b89,0xe29d3e][i%5]
   k.box(u-2.05,1.46,2.58,.2,2.74,.19,umber)
   k.box(u,1.4,.74,2.85,2.72,.1,0x48322a)
   if(i%4===0){
    k.box(u,1.29,.87,2.72,2.58,.18,0x90613e)
    for(let s of sides)k.box(u+s*.71,1.3,1,1.37,.14,.12,umber)
    continue
   }
   k.box(u,1.04,1.31,2.97,.145,1.23,0xcb9e68)
   k.box(u,.624,1.71,2.74,.81,.11,wood)
   k.box(u,2.42,1.36,3.14,.11,1.33,late?green:0x9d7043,0,0,.24)
   if(i%2){
    k.box(u,.809,1.965,1.13,.77,.063,c)
    for(let h of [.487,.589])k.box(u,h,2.004,1.13,.043,.012,white)
    for(let s of sides)k.part('c',u+s*.736,1.227,1.37,.226,1.02,.226,s<0?c:ivory,PI/2)
   }else crate(k,u+.72,1.31,1.114,.71,true)
  }
  k.box(w/2,1.46,2.58,.2,2.74,.19,umber)
  k.pop()
 }
 for(let i=0;i<6;i++){
  const x=(i%3-1)*11,z=i<3?-8:8,side=i<3?1:-1
  k.push(x,0,z,side===1?0:PI)
  for(let s of sides){
   for(let a of sides)k.box(s*2.44,1.28,a*.93,.104,2.61,.104,wood)
   k.box(0,2.87,.73*s,5.51,.1,1.74,i%2?0xa66940:0xd9bb83,0,0,s*.37)
   k.box(0,2.56,1.52*s,5.53,.195,.061,i%2?ivory:red)
  }
  k.box(0,.47,.59,4.58,.94,1.11,wood)
  k.box(0,.962,.59,4.8,.106,1.26,ivory)
  for(let j=0;j<7;j++){
   let u=(j-3)*.59
   if(i%2)k.part('w',u,1.194,.84,.429,.355,.429,j%3===0?red:0x976247)
   else k.egg(u,1.138,.825,.55,.339,.733,[red,green,gold,white][j%4])
  }
  crate(k,3.21,.88,0,1.21,true);crate(k,3.31,-.42)
  guest(k,year,1.15,-.34,-PI/2,12+i*2,'trade')
  guest(k,year,.74,2,PI/2,19+i)
  k.pop()
 }
 for(let i=0;i<7;i++)guest(k,year,-18+hash(12*i)*35,-1+hash(i)*3,i,32+i)
 k.pop()
}

// Narrow repeated ground-floor arches. The fanlight and sill sit above the door plane.
function bay(k,u,tall=false,blind=false){
 const h=tall?3.14:2.41,w=tall?2.84:2.31,c=tall?glass:0x654e41
 k.part('c',u,h,.062,w,.16,w,c,0,0,PI/2)
 k.part('ring',u,h,.179,w+.371,w+.371,.65,white)
 k.box(u,h/2,.154,w,h,.119,c)
 k.box(u,h+.026,.274,w+.398,.178,.196,ivory)
 for(let s of sides){
  let x=u+s*(w/2+.102)
  k.box(x,h/2,.212,.244,h,.233,white)
  k.box(x,h,.237,.417,.212,.326,white)
  k.box(x,.28,.238,.415,.56,.331,stone)
  if(tall)k.box(u+s*w*.184,h*.56,.236,.065,h*.912,.036,ivory)
 }
 if(!blind)k.box(u,h*.497,.24,.055,h,.043,ivory)
}
function windowBay(k,x,y,arch=false,trim=false){
 const w=trim?1.87:1.41,h=trim?2.648:2.22
 if(arch){
  k.part('c',x,y+h/2,.071,w+.414,.178,w+.414,white,0,0,PI/2)
  k.part('c',x,y+h/2,.162,w,.106,w,glass,0,0,PI/2)
 }
 k.box(x,y,.111,w+.382,h+.247,.197,white)
 k.box(x,y,.233,w,h,.113,glass)
 k.box(x,y,.306,.075,h,.052,ivory)
 k.box(x,y+h*(arch?.45:.211),.311,w,.077,.055,ivory)
 k.box(x,y-h/2-.133,.195,w+.628,.171,.419,white)
 if(trim){
  let top=y+h/2+1.25
  k.box(x,top,.157,3,.18,.518,white)
  for(let s of sides)k.box(x+s*.706,top+.292,.193,1.696,.145,.468,white,-s*.379)
 }
}
function wing(k,w,h,d,c,roof=0x656861){
 k.box(0,h/2-.101,-d/2,w,h+.201,d,c)
 for(let [y,dy,depth,col] of [[.33,.68,.138,stone],[h*.47,.209,.322,white],[h-.53,.139,.217,ivory],[h-.16,.344,.445,white]]){
  k.box(0,y,-d/2,w+depth,dy,d+depth*2,col)
 }
 for(let s of sides)k.box(0,h+.909,-d/2+s*d*.248,w+.617,.245,Math.hypot(d/2,1.819)+.629,roof,0,0,s*Math.atan2(3.64,d))
}
function governor(k){
 // Western facade of the house on the east side of the square, aligned to D.b[15396].
 k.push(453.7,0,26,-PI/2-.103)
 wing(k,57.9,11.44,10,0xefd09b,0x677577)
 for(let j=-7;j<=7;j++){
  const u=j*3.82
  bay(k,u,true)
  windowBay(k,u,7.833,true,true)
  for(const s of sides){
   const x=u+s*1.76
   k.box(x,8.48,.154,.286,5.249,.217,ivory)
   k.box(x,10.775,.229,.49,.35,.365,white)
  }
 }
 k.pop()
}
// The two sections in the photograph of 1864 have different window spacing and rooflines.
function library(k,year){
 k.push(335,0,-18,PI/2)
 wing(k,55.25,9.24,12,0xeee0bf,0x75796a)
 for(let i=-8;i<=8;i++){
  let u=i*3.25
  windowBay(k,u,6.32)
  if(i===-7)bay(k,u)
  else{
   k.box(u,1.98,.129,2.271,3.728,.271,i%4===0?umber:0x604839)
   k.box(u,2.639,.287,1.89,1.938,.076,glass)
   k.box(u,2.606,.345,.115,2.128,.074,ivory)
   k.box(u,3.008,.351,1.927,.091,.077,ivory)
  }
 }
 for(let s of sides)k.box(s*1.59,1.93,1.86,.159,3.846,.171,umber)
 k.box(0,3.932,1.02,4.29,.228,2.303,green,0,0,.118)
 k.box(0,4.442,.285,4.585,.745,.228,year<1891?0x395654:umber)
 for(let dy of [-.32,.32])k.box(0,4.44+dy,.407,4.584,.042,.022,gold)
 k.pop()
 k.push(335,0,-65.4,PI/2)
 wing(k,39.5,10.467,12,0xcd9e7a,0x755b49)
 for(let j=-5;j<=5;j++){
  let u=j*3.59
  bay(k,u)
  windowBay(k,u,6.73,true)
  if(j>=0){
   k.box(u,7.033,1.016,2.615,.096,2.805,ivory,0,0,.885)
   k.box(u,5.873,1.89,2.616,.243,.082,0xd7b987)
   for(let s of sides)k.rod([u+1.207*s,5.564,.31],[u+1.207*s,5.897,1.853],.062,iron)
  }
 }
 // Three-window mezzanine, central lunette and pediment.
 k.push(0,10.2,-.33)
 k.box(0,1.81,-4.21,11.09,3.65,8.82,0xd8ae86)
 for(let u of [-3.32,0,3.32]){
  k.push(u,.03,.184,0,.804);windowBay(k,0,1.915,true);k.pop()
 }
 k.box(0,3.74,-4.22,11.52,.279,9,white)
 for(let j=0;j<7;j++)k.box(0,4+j*.324,-4.277,10.563-j*1.51,.348,8.86,0xd8ae86)
 k.part('c',0,4.54,.249,1.72,.152,1.72,glass,0,0,PI/2)
 k.box(0,4.035,.379,2,.417,.19,ivory)
 for(let s of sides)k.box(s*2.85,5.044,-4.139,6.59,.334,9.612,white,-s*.413)
 k.pop()
 k.pop()
}
function tradingRows(k,year){
 const ruin=year>=1918
 if(!ruin)library(k,year)
 // Along Sobornaya and the former approach from the gates. The stone portal
 // on the right of Nansen's view is retained through the clearance of 1925.
 for(const [x,z,r,n] of [[292,18,0,17],[256,-37,-PI/2-.117,23],[295,-83,PI,13]]){
  k.push(x,0,z,r)
  if(!ruin)wing(k,n*3.59,9.614,9.62,plaster)
  for(let i=0;i<n;i++){
   let u=(i-(n-1)/2)*3.59
   if(ruin){
    let h=r===0&&i<12?8.7+hash(i+3)*1.13:r<0&&i>8?4.94+hash(i)*4.57:.73+hash(i+21)*2.74
    k.box(u,h/2-.11,-.59,3.588,h+.22,1.18,0xbca482)
    k.box(u-.56,h+.11,-.62,1.493,.32,1,0x986346)
    if(i%3===0)k.box(u-1.42,h*.28,-4,.724,h*.56,7.88,0xb6977a)
    if(h<4.2)continue
    if(h<8.56){bay(k,u,false,true);continue}
   }
   if(r===0&&Math.abs(i-6)<2)continue
   bay(k,u,false,ruin)
   windowBay(k,u,6.47,true)
   // Street-side canvas shades in Shtylko, plate on p. 23.
   if(!ruin&&r<0){
    k.box(u-1.742,4.717,.116,.337,9.428,.381,ivory)
    if(i%4!==1){
     const shade=i%3?0xd4b68b:0x9a805d
     k.box(u,2.966,1.336,3.319,.125,2.893,shade,0,0,.59)
     k.box(u,2.124,2.514,3.334,.184,.078,shade)
     for(let s of sides)k.rod([u+1.528*s,1.817,.248],[u+1.528*s,2.16,2.518],.064,iron)
    }
   }
  }
  if(r===0){
   k.push(-7.18,0,.61)
   k.box(0,5.25,-.6,10.96,10.63,1.27,0xd4b689)
   k.push(0,.01,0,0,2.351);bay(k,0,false,true);k.pop()
   for(let s of sides){
    for(let d of [4.06,5.005])k.box(s*d,5,.311,.588,10,.693,white)
    k.box(s*2.813,11.86,-.118,6.488,.36,2.52,ivory,-s*.452)
    k.box(s*1.534,4.041,.962,.194,8.107,.11,umber)
   }
   k.box(0,10.446,-.1,11.91,.491,2.384,white)
   k.part('c',0,11.51,.115,1.987,.38,1.987,stone,0,0,PI/2)
   k.pop()
  }
  k.pop()
 }
 if(ruin){
  for(let i=0;i<12;i++){
   const x=255+hash(12+i)*36,z=25+hash(i)*3
   k.part('l',x,.031,z,1.741+hash(37+i)*3,.983,1.944,0xb89c77)
  }
  for(let i=0;i<31;i++){
   let x=262+hash(i)*69,z=-76+hash(i+47)*80,sz=2+hash(99+i)*5
   k.part('l',x,0,z,sz,sz*.55,sz*1.273,0xb69676,0,i)
   for(let j=0;j<6;j++)k.box(x+(hash(j+i)-.5)*sz*1.8,.12,z+(hash(j+22*i)-.5)*sz*1.6,.737,.393,.429,j%3?0xb3835a:ivory,hash(i-j),j)
  }
  for(let i=0;i<33;i++){
   let x=252+2.68*i
   k.box(x,.65,23.03,.168,1.304,.164,umber)
   for(let y of [.387,.953])k.box(x+1.329,y,23,2.68,.176,.097,wood)
  }
 }else{
  for(let i=0;i<9;i++){
   const z=-55+i*6,x=249.4-.115*z
   if(i%3===1)guest(k,year,x,z,i%2?1.39:-1.6,17+i)
   else crate(k,x,z,0,1.12,i%3===0)
  }
  for(let i=0;i<6;i++)crate(k,342,6.3-2*i,0,1.2,i%2===0)
  for(let i=0;i<4;i++)guest(k,year,338,-62+5*i,i,37+i)
 }
}
function line(k,x,z,X,Z,width,y,h,c){
 k.box((x+X)/2,y,(z+Z)/2,Math.hypot(X-x,Z-z),h,width,c,0,-Math.atan2(Z-z,X-x))
}
function flowering(k,r,num,y,spread){
 for(let j=0;j<num;j++){
  const t=TAU*j/num,x=r*cos(t),z=r*sin(t)
  k.part('l',x,y,z,spread,.664*spread,spread,0x4c773c)
  for(let a=0;a<3;a++)k.part('l',x+.332*spread*sin(j+a*2),y+.295*spread,z+.31*spread*cos(j+a*2),spread*.34,.17*spread,.317*spread,[red,0xca313c,0xfcd981][(j+a)%3])
 }
}
function enclosure(k,r,n,c,grille){
 const w=2*r*Math.tan(PI/n)
 for(let i=0;i<n;i++){
  k.push(0,0,0,TAU*i/n)
  k.box(-w/2,.529,r,.158,1.102,.158,c)
  k.part('p',-w/2,1.154,r,.212,.201,.217,c)
  for(let h of [.276,.892])k.box(0,h,r,w,.071,.061,iron)
  if(grille)for(let j=-1;j<=1;j++){
   let u=j*w/3
   for(let s of sides)k.rod([u-w/6,.56+s*.304,r],[u+w/6,.56-s*.304,r],.049,c,'b')
  }
  k.pop()
 }
}
function lamps(k,x,z,late){
 k.push(x,0,z)
 let c=late?iron:0xe8dfc9
 k.part('t',0,.47,0,.427,.97,.427,c)
 k.part('c',0,2.31,0,.159,3.29,.159,c)
 for(let h of [1,3.294,3.832])k.part('c',0,h,0,.278,.148,.278,c)
 for(let s of [0,1,-1]){
  const y=4.33-.493*Math.abs(s)
  if(s)k.rod([0,3.059,0],[0,y-.268,s*.758],.093,c)
  k.part('c',0,y-.314,s*.758,.374,.121,.374,c)
  if(late)k.egg(0,y,s*.758,.539,.556,.539,white)
  else{
   k.part('w',0,y,s*.758,.562,.642,.562,0xffedcd)
   k.part('p',0,y+.444,s*.758,.73,.302,.73,iron)
   k.egg(0,y+.621,s*.758,.13,.142,.13,gold)
  }
 }
 k.pop()
}
function place(k,year){
 k.push(406,0,-24)
 // Oval planting, posts and a central standard in the 1838 view.
 k.part('c',0,.064,0,37,.236,37,0x7d8f48)
 enclosure(k,18.5,32,ivory,true)
 k.part('c',0,.427,0,4,.85,4,stone)
 k.part('t',0,3.9,0,1.029,6.36,1.029,ivory)
 k.part('w',0,7.136,0,1.415,.66,1.415,ivory)
 k.part('p',0,8.427,0,1.813,2.29,1.813,0x806344)
 k.egg(0,9.707,0,.392,.412,.392,gold)
 flowering(k,15.9,43,.673,2.244)
 for(let i=0;i<43;i++){
  let h=year<1850?1.271:1.923+hash(7*i)*2.547,r=3.64+hash(i+7)*9.92
  k.part('l',r*cos(i),h*.417,r*sin(i),3.263,h,3.302,[0x658842,0x5c7734,0x819650][i%3])
 }
 for(let s of sides)for(let a of sides)lamp(k,s*13.72,a*13.72,4.626)
 k.pop()
 for(let s of sides){
  for(let i=-6;i<=6;i++){
   k.box(394+i*7,.469,-24+s*31,.162,.971,.169,ivory)
   if(i<6)for(let y of [.334,.784])k.box(397.5+i*7,y,-24+s*31,7,.078,.073,iron)
  }
 }
 for(const [x,z,i] of [[369,-8,3],[370,-7,4],[425,-11,6],[424,-10,7],[391,-40,14],[391,-41,18],[381,-16,13]])guest(k,year,x,z,i%2?.09:3.26,i)
}

// Static sculptural groups. No motion or time parameter on these objects.
function monument(k,year){
 const imperial=year<1917,renewed=year>=1977
 k.push(411,0,-24,-.098)
 const base=renewed?0x834f41:0x68544d,band=renewed?0x965a49:0x4d4644
 let y=0
 function step(w,dy,c=base){
  k.box(0,y+dy/2,0,w,dy,w,c);y+=dy
 }
 step(renewed?6.31:5.126,.31,band);step(4.715,.333);step(4.047,.41,band)
 if(!renewed){
  step(3.43,.471);step(3.21,.338,band);step(2.694,.428);step(2.48,.21,band)
  if(imperial){
   for(let a=0;a<4;a++){
    k.push(0,0,0,PI/4+PI*a/2)
    k.box(2.062,1.424,0,.677,.804,.673,base)
    k.egg(2.066,2.23,0,.421,.67,.392,dark)
    k.egg(2.273,2.484,0,.232,.252,.232,dark)
    for(let s of sides)for(let j=0;j<3;j++)k.egg(2.054-j*.068,2.317+j*.171,s*(.441+.053*j),.18,.241,.91,dark,0,0,-s*.39)
    k.pop()
   }
  }
 }else{
  for(let s of sides)k.box(1.11,1.373,s*1.489,.964,1.119,.815,base)
  step(2.929,.257);step(2.445,.267,band)
 }
 const w=renewed?2.176:2.011
 step(w,renewed?3.16:2.312)
 k.box(w/2+.011,y-.79,0,.048,.73,1.51,band)
 for(let j=0;j<4;j++)k.box(w/2+.043,y-.591-j*.132,0,.032,.051,j===3?.77:1.228,imperial?gold:0xb3986e)
 step(w+.146,.146,band);step(w+.347,.201);step(w+.525,.141,band)
 const c=imperial?0xf9ecd0:bronze
 k.push(0,y,0,0,imperial?1.742:1.93)
 k.part('c',0,.048,0,1.118,.099,1.118,c)
 if(imperial){
  k.part('t',-.114,.692,0,.789,1.256,1.007,c)
  for(let j=-2;j<=2;j++)k.rod([-.182,1.503,j*.124],[-.335,.063,j*.223],.197,c,'t')
 }else{
  k.part('l',.126,.144,-.163,.741,.439,.621,c)
  if(!renewed){
   k.part('c',-.415,.394,-.14,.42,.71,.42,stone)
   k.part('t',-.408,.763,-.129,.371,.211,.292,stone)
   for(let j=0;j<6;j++)k.part('ring',-.463,.638-j*.093,.118,.153,.177,.22,bronze,0,j%2*PI/2)
  }
 }
 for(let s of sides){
  const high=!imperial&&s<0,ankle=[high?.25:.046,high?.353:.126,s*.189],knee=[high?.247:.053,high?.701:.521,s*.144]
  k.box(ankle[0]+.058,ankle[1],ankle[2],.281,.119,.149,c)
  k.rod(ankle,knee,.176,c,'w');k.rod(knee,[0,.978,s*.107],.226,c,'w')
  k.rod([0,1.43,s*.268],[.036,1.188,s*.328],.182,c)
  k.rod([.036,1.188,s*.328],[.299,.978+s*.061,s*.294],.134,c)
  k.egg(.299,.978+s*.061,s*.294,.149,.157,.148,c)
 }
 k.part('w',0,1.21,0,.474,.646,.599,c)
 k.part('c',0,.984,0,.458,.056,.525,imperial?0xd4bd94:dark)
 k.egg(.011,1.531,0,.227,.259,.243,c)
 k.egg(.025,1.699,0,.264,.337,.276,c)
 k.egg(-.011,1.791,0,.281,.186,.292,imperial?0xebd9b8:dark)
 k.egg(.147,1.686,0,.115,.08,.08,c)
 if(imperial){
  k.rod([.39,.935,.284],[.278,1.244,.368],.115,0xf9e3b2)
  k.rod([.202,1.469,-.185],[.185,1.057,.196],.079,0xe4cc9e)
 }else{
  k.rod([.31,.91,-.9],[.31,1.148,.825],.057,dark)
  k.box(.31,.941,-.625,.078,.113,.532,dark,0,0,-.139)
 }
 k.pop()
 if(imperial){
  k.part('c',0,.036,0,15,.161,15,0x779343)
  flowering(k,5.053,28,.724,1.576)
  enclosure(k,7.5,20,ivory,true)
  for(const s of sides)lamps(k,4,s*8.15,false)
 }
 k.pop()
}
function star(k,x,y,z,r,c){
 k.push(x,y,z,0,r)
 for(let i=0;i<5;i++){
  const t=TAU*i/5
  k.rod([0,.086*cos(t),.086*sin(t)],[0,.612*cos(t),.612*sin(t)],.703,c,'p')
 }
 k.pop()
}
// The obelisk of 1975. Before it a smaller one stood here, see monuments20.js. The
// flame has burned since 9 May 1965.
function memorial(k,year){
 k.push(304,0,-33,-.1)
 if(year>=1975){
 k.box(0,.098,0,13,.29,14,0x646263)
 k.box(0,.235,0,12.59,.089,13.61,0xafaaa0)
 k.box(0,.381,0,4,.302,4,0x505054)
 k.box(0,.775,0,2.117,.488,2.117,0x545353)
 for(let s of sides){
  // Steel panels, offset tips and the narrowing gap between the two blades.
  const h=s>0?12.43:11.97
  for(let i=0;i<12;i++){
   let f=(i+.5)/12,w=1.28-.971*f,u=s*(w/2+.102-.065*f)
   k.box(0,1+h*f,u,w*1.013,h/12-.014,w,i%3?0xb5b7b3:0xc2c5c6,0,0,s*.044)
  }
  k.box(0,h+1.068,s*.187,.329,.33,.32,0xcacbc6,0,0,.298)
  star(k,s*.318,9.96,0,1.165,0x292a2a)
  for(let a of sides){
   const z=s*5.788,x=a*5.696
   k.part('w',x,.776,z,1.249,1.028,1.249,ivory)
   k.part('c',x,1.272,z,1.36,.127,1.36,white)
   k.egg(x,1.344,z,1.278,.328,1.274,0x5d7a35)
   for(let i=0;i<8;i++)k.part('l',x+.408*cos(i*.785),1.497,z+.409*sin(i*.785),.239,.167,.214,i%2?red:gold)
  }
  k.box(0,.289,s*5.809,6.53,.125,1.49,0x514b4c)
  for(let j=-4;j<=4;j++)k.box(.681*j,.356,s*5.809,.593,.039,1.326,0x776e6a)
  k.box(s*5.826,.292,0,1.428,.174,4.34,0x514d4d)
  for(let j=-3;j<=3;j++)k.box(s*5.826,.384,.52*j,1.291,.025,.413,0x696465)
 }
 }
 if(year<1965){k.pop();return}
 k.push(4.44,.321,0)
 k.part('c',0,.007,0,2.309,.119,2.309,dark)
 for(let i=0;i<5;i++){
  k.push(0,0,0,i*TAU/5)
  k.rod([0,.113,0],[1.197,.113,0],.671,0x746352,'p')
  k.pop()
 }
 k.part('c',0,.284,0,.802,.171,.802,0x372d29)
 for(let i=0;i<6;i++)k.part('p',.147*cos(i),.621,.147*sin(i),.2,.43+hash(i)*.348,.2,i%2?0xfd6521:0xffae19,.235*sin(i))
 k.part('orb',0,.533,0,.361,.596,.347,0xffdb53)
 k.pop()
 k.pop()
}
function cossack(k){
 k.push(418,-.014,-84,PI/2-.056)
 const c=0x594638,granite=0x734234
 k.box(0,.124,0,2.633,.282,2.774,granite)
 for(let i=0;i<4;i++)k.box(0,.381+i*.289,0,2.312-i*.135,.297,2.428-i*.134,granite)
 k.box(0,1.441,0,2.062,.17,2.193,bronze)
 k.box(1.09,.804,0,.045,.367,1.451,iron,.195)
 k.box(-.668,2.661,0,.461,2.584,.677,granite)
 for(let j=0;j<4;j++){
  k.push(-.668,3.985,0,0,1,0,j*PI/2)
  for(let s of sides)k.rod([0,.318,s*.189],[0,1.371,s*.548],.124,0xac803e,'b')
  k.box(0,1.369,0,.123,.123,1.158,0xac803e)
  k.pop()
 }
 k.part('c',-.649,3.974,0,1.16,.154,1.16,0xab844b,PI/2)
 k.part('c',-.549,3.974,0,.973,.148,.973,bronze,PI/2)
 k.push(.178,1.55,0,0,1.327)
 for(let s of sides){
  k.box(.088,.063,s*.143,.324,.128,.139,bronze)
  k.rod([.014,.077,s*.146],[0,.924,s*.113],.169,c,'w')
  k.rod([0,1.451,s*.205],[.056,.836,s*.361],.133,c)
 }
 k.part('w',0,1.203,0,.429,.612,.515,c)
 k.part('c',0,1.029,0,.455,.058,.478,bronze)
 k.egg(0,1.665,0,.275,.379,.277,c)
 k.part('w',0,1.795,0,.355,.193,.358,bronze)
 k.rod([.066,.847,.357],[.51,.069,.061],.045,0x93724e)
 k.rod([.182,1.451,.201],[.179,1.068,-.188],.053,bronze)
 k.pop()
 k.pop()
}
function fountain(k,x,z){
 k.push(x,0,z,-.08)
 k.box(0,.244,0,8.5,.51,8.5,0xa18b78)
 k.box(0,.526,0,8.25,.12,8.25,0x69abae)
 for(let i=0;i<4;i++){
  k.push(0,0,0,PI*i/2)
  k.box(4.25,.467,0,.41,.628,8.49,0x755145)
  k.box(4.25,.797,0,.485,.127,8.981,0x9f7360)
  for(let side of sides){
   k.part('c',1.711,.665,side*.796,.195,.211,.195,iron)
   k.part('t',1.711,1.168,side*.796,.132,.866,.132,0xe6fcff)
   for(let j=0;j<5;j++){
    const u=j/5,v=(j+1)/5,r=side*1.427
    k.rod([3.934-3*u,.637+4.4*u*(1-u),r*(1-u)],[3.934-3*v,.637+4.4*v*(1-v),r*(1-v)],.055,0xc6f4f4)
   }
  }
  k.pop()
 }
 for(let i=0;i<12;i++)k.rod([.19*cos(i),.601,.19*sin(i)],[.391*cos(i),3.833+hash(i),.391*sin(i)],.118,0xddfdfc,'t')
 k.pop()
}
function bench(k,x,z,side,occupied,year){
 k.push(x,0,z,(side===1?0:PI)-.105)
 for(let s of sides){
  k.box(s*.938,.227,0,.106,.461,.545,iron)
  k.box(s*.938,.662,.286,.083,.614,.088,iron)
 }
 for(let i=0;i<3;i++)k.box(0,.473,.167*i-.167,2.36,.077,.155,wood)
 for(let h of [.755,.927])k.box(0,h,.28,2.358,.133,.071,wood)
 if(occupied)guest(k,year,.451,0,PI/2,occupied,'sit')
 k.pop()
}
function gardenRail(k,x,z,X,Z,modern){
 let length=Math.hypot(X-x,Z-z),n=Math.ceil(length/5.25),l=length/n
 k.push(x,0,z,-Math.atan2(Z-z,X-x))
 for(let i=0;i<=n;i++){
  let u=i*l,post=modern&&i%3===0
  k.box(u,.779,0,post?.42:.134,1.577,post?.39:.138,post?0x854d3d:iron)
  if(i===n)continue
  k.box(u+l/2,.196,0,l,.356,.303,modern?stone:0xafa083)
  for(let y of [.429,1.348])k.box(u+l/2,y,0,l,.072,.062,iron)
  for(let j=1;j<=6;j++)k.box(u+l*j/7,.945,0,.052,1.026,.061,iron,j%2?.226:-.226)
 }
 k.pop()
}
// The garden took in the ground of the trading rows in 1925 and was planted anew, the
// saplings are on https://pastvu.com/p/196683 (1926-1929). Until 1943 the alleys follow
// the German plan of 1942: eight of them from a round bed, and a walk along the edge.
// In February 1943 the soldiers were buried in the west, the paths of today go round them.
export const wholeGarden=year=>year<1926||year>=1975?null:year<1943?[252,28,270,-83,436,-88,431,34]:[250,29,269,-84,439,-90,434,36]
const HUB=[349,-33],BED=23,RING=28
export const alleys42=[[350,-86],[343,33],[262,-37],[436,-22],[272,-78],[430,-79],[256,16],[423,28]].map(([x,z])=>{const d=Math.hypot(x-HUB[0],z-HUB[1]),r=(BED+RING)/2/d;return [HUB[0]+(x-HUB[0])*r,HUB[1]+(z-HUB[1])*r,x,z]})
const EDGE=[[252,28,270,-83],[270,-83,436,-88],[436,-88,431,34],[431,34,252,28]]
const paths42=[...alleys42,...EDGE]
const offPath=([x,z,X,Z],u,v)=>{const t=Math.max(0,Math.min(1,((u-x)*(X-x)+(v-z)*(Z-z))/((X-x)**2+(Z-z)**2)));return Math.hypot(u-x-t*(X-x),v-z-t*(Z-z))}
// [x, z, size] of the trees of 1926-1942. East of 357 they are those of the old garden.
export function gardenTrees42(D,year){
 const out=[],young=Math.min(1,.4+.6*(year-1926)/16)
 for(const old of [true,false])for(let i=0;i<D.t.length;i+=2){
  const x=D.t[i],z=D.t[i+1]
  if(old!==x>=357||z< -80||z>26||x<258-(z-26)*.17||x>429)continue
  if(Math.hypot(x-411,z+24)<15||paths42.some(p=>offPath(p,x,z)<3))continue
  const r=Math.hypot(x-HUB[0],z-HUB[1])
  if(r<RING+2&&r>BED-2||r<6||out.some(([a,b])=>(x-a)**2+(z-b)**2<51))continue
  out.push([x,z,old?1:young])
 }
 return out
}
function trees(k,D,year){
 if(year>=1926&&year<1943){for(const [x,z,s] of gardenTrees42(D,year))gardenTree(k,x,z,year,s,(x*7|0)%6);return}
 const modern=year>=1943,points=[]
 // Thin the existing georeferenced points, retaining the square's open lines of sight.
 for(let i=0;i<D.t.length;i+=2){
  const x=D.t[i],z=D.t[i+1],axis=-33+(x-304)*.1
  if(x<(modern?Math.max(255,259-z*.189):357)||x>439-z*.09||z< -85||z>28+(x-249)*.093)continue
  if(x<310&&z>27||Math.abs(z-axis)<(x>=315?10:7.5))continue
  if(Math.hypot(x-411,z+24)<(modern?13:15)||Math.hypot(x-304,z+33)<19)continue
  if(Math.abs(x-412+z*.06)<5||Math.abs(x-409)<11&&Math.abs(z-20)<11||Math.abs(x-416)<11&&Math.abs(z+72)<15)continue
  if(modern&&(
   Math.abs(x+z*.099-301)<2.13||Math.abs(x+z*.097-357)<2.58||
   Math.abs(x-z*.66-327)<3||Math.abs(x+z*.91-275)<3||
   Math.abs(x-z*.674-328)<3&&z< -44||
   Math.abs(x+z*.94-275)<3&&z< -44||Math.abs(x+z*1.33-315)<3&&z< -37
  ))continue
  if(points.some(([a,b])=>(x-a)**2+(z-b)**2<(modern?33:51)))continue
  points.push([x,z])
  gardenTree(k,x,z,year,1,i)
 }
}
function gardenTree(k,x,z,year,size,i){
 const h=((year<1900?4.7:6.43)+hash(x+z)*3.161)*size,w=h*(.512+hash(x)*.25)
 k.part('t',x,h*.241,z,.326*size,h*.526,.326*size,umber)
 k.part('l',x,h*.601,z,w,h*.602,w,i%6===0?0x4a703e:0x688845)
 k.part('l',x+w*.163,h*.782,z+w*.131,w*.761,h*.53,w*.784,i%4?0x769149:0x91a152)
}
// The garden of 1926-1942: the round bed, the alleys, the old monument place.
function garden42(k,year){
 const path=0xd2b686
 for(const [x,z,X,Z] of alleys42)line(k,x,z,X,Z,5,-.013,.018,path)
 for(const [x,z,X,Z] of EDGE)line(k,x,z,X,Z,4,-.019,.016,path)
 k.part('c',HUB[0],-.011,HUB[1],2*RING,.02,2*RING,path)
 k.part('c',HUB[0],-.004,HUB[1],2*BED,.026,2*BED,0x859555)
 k.part('c',411,-.008,-24,24,.03,24,path)
 // Benches stand on photographs of 1930-1932, how many and where is not known.
 for(const [x,z,s] of [[290,-39,-1],[306,-31,1],[384,-30.5,-1],[392,-21,1]])bench(k,x,z,s,0,year)
}
function garden(k,year,D){
 const west=year>=1943,now=year>=2005
 if(year>=1926&&!west)garden42(k,year)
 else if(!west){
  k.box(396,-.042,-23,84,.036,115,0x859555)
  line(k,351,-30,446,-21,5.24,-.009,.024,0xd2b686)
  line(k,416,-83,407,36,4,-.019,.026,0xd3b789)
  k.part('c',411,-.011,-24,24,.042,24,0xc7ab75)
  for(let side of sides){
   let x=396+side*40
   gardenRail(k,x,-82,x,-35,false)
   gardenRail(k,x,-16,x,33,false)
   for(let i=0;i<3;i++)bench(k,371+9*i,-26+i*.94+side*4,side,i===1&&side===1?33:0,year)
  }
 }else{
  const path=now?0xc7ad92:0xb6aca0
  line(k,320,-32,443,-20,11.44,-.013,.018,path)
  line(k,416,-78,410,19,4.94,-.014,.016,path)
  k.part('c',304,-.007,-33,33,.013,33,path)
  k.box(411,-.002,-24,18,.02,17,path,0,-.08)
  k.part('c',304,-.005,-33,26,.019,26,0x81a052)
  line(k,304,-33,321,-31.34,7,.003,.012,path)
  line(k,289,-35,304,-33,7,.002,.013,path)
  memorial(k,year)
  if(now){
   fountain(k,409.5,20);fountain(k,416,-70)
   cossack(k)
   for(let x=321;x<=442;x+=2.21)k.box(x,-.001,-32+.0976*(x-320),.039,.009,11.43,0xac967f,0,-.097)
   gardenRail(k,249,28,349,38,true);gardenRail(k,357,38,434,46,true)
   gardenRail(k,436,45,442,-14,true);gardenRail(k,443,-27,450,-92,true)
  }
  for(const s of sides)for(let i=0;i<5;i++){
   const x=325+16.82*i,z=-31.47+(x-325)*.099+s*6.37
   bench(k,x,z,s,(i===1&&s===1||i===3&&s===-1)?35+i:0,year)
   if(i%2===0)lamps(k,x+3.671,z+.364,true)
  }
 }
 trees(k,D,year)
 if(year>=1884)monument(k,year)
 for(const [x,z,id,yaw] of [[420,-20,23,2.97],[421,-19,31,2.76],[390,-24,18,3],[389,-25,19,2.93],[370,-28,6,-.21],[371,-27,7,.1]])guest(k,year,x,z,yaw,id)
 if(west)for(const [x,z,id,yaw] of [[414,-4,37,1.48],[414,-3,44,1.53],[333,-28,57,.23],[335,-29,46,3.18],[318,-22,74,2.61]])guest(k,year,x,z,yaw,id)
}
// View along Sobornaya towards the Artillery Tower, PastVu 197439.
// Local X runs along the row. Keep the arcade and the tracks clear.
function eveningMarket(k,year){
 k.push(224.5,0,-51.8,Math.PI/2-.128)
 for(let [j,u] of [-26,-11,6,21].entries()){
  k.push(u,0,0)
  const l=j===1?10:7.5
  k.shade(0,0,l+1,4.31)
  for(const z of [-1.46,1.46]){
   k.box(0,2.77,z,l,.154,.177,wood)
   for(let x of [-l/2,0,l/2]){
    k.box(x,1.42,z,.148,2.84,.151,wood)
    for(let s of sides)k.rod([x,2.12,z],[x+s*.658,2.83,z],.086,umber)
   }
  }
  for(const s of sides){
   k.box(0,3.159,s*.979,l+.953,.116,2.193,j%2?0x82766b:0x687372,0,0,s*.422)
   for(let i=0;i<8;i++)k.box((i-3.5)*l/7,3.218,s*.978,.047,.05,2.237,0xb7b19c,0,0,s*.422)
   k.box(s*l/2,1.368,0,.074,2.636,2.91,wood)
   k.rod([s*l/2,3.609,0],[s*l/2,2.709,0],.123,ivory)
  }
  k.box(0,3.637,0,l+.933,.088,.171,stone)
  k.box(0,1.25,-1.41,l,2.42,.122,0x77523e)
  k.box(0,.481,1.21,l,.872,.654,0xb5916f)
  k.box(0,.953,1.24,l+.141,.121,.77,wood)
  for(let i=-2;i<=2;i++){
   crate(k,i*1.41,-.97,.016,.687,i%2===0)
   k.part('w',i*1.38,1.128,1.199,.595,.314,.536,i%2?0x8e552b:0xb48237)
  }
  for(let s of sides){
   guest(k,year,s*1.021,.12,-1.57,6+j*2+s,'trade')
   guest(k,year,s*1.31,2.21,1.78,20+j*3+s)
  }
  k.pop()
 }
 for(let [x,z,id] of [[15,5.1,12],[-5,4.3,17],[-23,5.7,15]]){
  k.push(x,.054,z,PI+.115);cart(k,id,year,0,0,true,true);k.pop()
 }
 k.pop()
}
export function parade(k,year,D){
 if(year<1670)return
 if(year<1817){court(k,year);return}
 governor(k)
 if(year>=1838&&year<=1925)tradingRows(k,year)
 if(year===1912)eveningMarket(k,year)
 if(year<1875)place(k,year)
 else garden(k,year,D)
}
