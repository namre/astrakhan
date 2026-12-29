// The parcel is common to both views. The two street elevations join at the
// intersection of their masonry lines, over the small cut in the survey ring.
import {ivory,white,umber,wood,coal,gold} from './architecture'
import {edgeAt,roof,chimney,cornice,archedLight,showcase,drain} from './nikolskayaShops'

const {PI,sin,cos}=Math
const sides=[-1,1],iron=0x354447,stone=0x958477,clay=0xc38d5e,pale=0xeed4ab
function band(k,w,y,depth=.34){
 k.box(0,y,.145,w+.039,.18,depth,ivory)
 k.box(0,y+.142,.18,w+.047,.072,depth+.065,white)
 k.box(0,y-.131,.117,w+.025,.053,depth-.08,pale)
}
function scallops(k,x,y,w,n){
 for(let j=0;j<n;j++){
  const p=w/n,u=x-w/2+p*(j+.5)
  k.box(u,y,.125,p+.006,.16,.12,ivory)
  for(const s of sides)k.box(u+s*p*.348,y-.113,.134,p*.167,.185,.135,ivory,s*.65)
 }
}
function hat(k,x,y,z,c){
 k.box(x,y,z,.35,.048,.057,c)
 k.box(x,y+.094,z,.199,.151,.049,c)
 k.box(x,y+.051,z+.019,.215,.025,.044,gold)
}
function display(k,x,coat){
 k.box(x,1.79,.333,.63,2.52,.144,umber)
 k.box(x,1.8,.416,.542,2.403,.043,0xf6e0b6)
 if(coat){
  k.box(x,2.02,.459,.262,.765,.038,iron)
  for(const s of sides){
   k.box(x+s*.167,2.027,.466,.087,.676,.038,iron,s*.088)
   k.box(x+s*.075,1.285,.466,.116,.844,.046,coal)
   k.box(x+s*.043,2.282,.489,.048,.214,.031,ivory,-s*.275)
  }
  hat(k,x,2.576,.458,umber)
 }else for(let j=0;j<5;j++)hat(k,x,.814+.449*j,.458,[iron,wood,coal][j%3])
}
function school(k,{a,h},year,board,balcony){
 const old=year<1918
 const ring=a.slice()
 const dx=a[8]-a[6],dz=a[9]-a[7],bx=a[10]-a[0],bz=a[11]-a[1]
 const t=((a[0]-a[8])*bz-(a[1]-a[9])*bx)/(dx*bz-dz*bx)
 ring.splice(8,4,a[8]+dx*t,a[9]+dz*t)
 roof(k,ring,h,[124.6,-250],[133,-244.7],2.42)
 for(const [x,z] of [[124,-250],[131,-246.5],[135,-248]])chimney(k,x,z,h+2.29)
 for(const edge of [3,4,0]){
  const front=edge===3,street=edge===4,n=street?9:7
  const w=edgeAt(k,ring,edge),p=w/n
  k.box(0,h/2,-.08,w,h,.32,0xd19c69)
  k.box(0,2.11,.062,w,4.22,.103,old?0xad7858:0xcb9879)
  k.box(0,.224,.117,w,.445,.229,stone)
  for(const y of [4.08,8.52,9.1,11.86])band(k,w,y)
  for(let j=0;j<=n;j++){
   const x=p*(j-n*.5)
   k.box(x,6.17,.145,.357,12.05,.222,ivory)
   for(const y of [4.26,8.212,9.25,10.32,11.649]){
    k.box(x,y,.213,.424,.134,.193,white)
    k.box(x,y-.094,.186,.39,.066,.19,pale)
   }
   if(j===n)continue
   const u=x+p*.5
   scallops(k,u,7.99,p-.252,5)
   scallops(k,u,3.763,p-.238,5)
   archedLight(k,u,5.25,7.129,1.183,j)
   for(const s of sides){
    for(let i=0;i<8;i++)k.box(u+s*.729,5.268+i*.26,.334,.095,.074,.128,ivory)
    k.box(u+s*.42,4.707,.139,.362,.26,.124,0xb87e52)
    k.box(u+s*.42,4.706,.17,.277,.188,.113,clay)
   }
   k.box(u,4.431,.14,1.57,.087,.182,ivory)
   k.box(u,4.954,.14,1.57,.087,.182,ivory)
   for(const s of sides)k.box(u+s*.674,4.696,.147,.097,.526,.134,ivory)
   k.part('c',u,4.711,.178,.479,.106,.479,ivory,0,0,PI/2)
   k.part('c',u,4.711,.241,.326,.065,.326,clay,0,0,PI/2)
   for(let i=-4;i<=4;i++)k.box(u+i*.183,7.63-.014*i*i,.238,.207,.106,.231,white,-i*.137)
   // The top storey has short windows with a toothed brick surround.
   k.box(u,10.423,.151,1.134,1.46,.149,umber)
   k.box(u,10.427,.228,1.023,1.383,.074,[0x2d3f41,0x354953,0x546265][j%3])
   k.box(u,10.811,.273,1.069,.074,.069,ivory)
   k.box(u,10.244,.27,.058,1.1,.069,ivory)
   k.box(u,9.647,.198,1.358,.137,.327,white)
   for(let i=-4;i<=4;i++)k.box(u+i*.145,11.254-.007*i*i,.148,.086,.173,.147,ivory,-i*.085)
   for(const s of sides)for(let i=0;i<6;i++)k.box(u+s*.589,9.83+i*.232,.18,.114,.082,.135,ivory)
   if(old&&edge!==0){
    showcase(k,u,1.51,3.151,street?j===4||j===8:j===0||j===4,j)
    if(year>=1900&&front&&j>0)display(k,x,j%2===0)
   }else if(street&&(j===4||j===8))showcase(k,u,1.294,3.202,true,j)
   else archedLight(k,u,.755,3.019,1.216,j)
  }
  if(street){
   balcony(k,-p*.5,4.318,p*1.94)
   for(let i=0;i<13;i++){
    const x=-p*.5+(i-6)*p*.141
    for(const s of sides)k.box(x,4.78,1.464,.029,.698,.039,iron,s*.493)
   }
   k.box(-p*.5,4.81,.233,1.059,1.13,.089,iron)
  }
  if(old&&year>=1900&&edge!==0){
   k.box(0,3.6,.366,w,.776,.162,0x33231b)
   for(const y of [3.209,3.991])k.box(0,y,.447,w,.05,.077,gold)
   if(front){
    // A long fascia between floors is visible on the lateral view.
    // The full lettering cannot be resolved.
    k.box(0,8.805,.512,w-.21,.801,.118,umber)
    k.box(0,8.805,.588,w-.364,.644,.058,0xd7b67c)
    for(let i=0;i<38;i++)k.box(w*((i+.5)/39-.487),8.805,.63,.094,.291,.055,0x92704d)
    const awning=w*.337
    k.box(awning,3.136,1.235,3.21,.138,2.021,iron,0,0,.146)
    for(const s of sides)k.rod([awning+s*1.485,3.76,.49],[awning+s*1.485,3.004,2.134],.045,iron)
    k.box(awning,2.952,2.203,3.29,.201,.106,pale)
    board(k,'ПЛАТЬЕ',-w*.289,3.601,.486,4.26,.62,'#31211d')
    for(let j=0;j<8;j++)hat(k,p*.9+j*.42,3.52,.482,ivory)
   }
  }
  cornice(k,w,h)
  for(const x of (street?[-p*1.5,p*1.5]:[0])){
   drain(k,x,h,.565)
   k.box(x,h+.642,-1.7,1.01,1.118,1.191,iron)
   k.box(x,h+.697,-1.063,.664,.804,.062,umber)
   k.box(x,h+.768,-1.013,.064,.781,.058,wood)
   for(const s of sides)k.box(x+s*.317,h+1.236,-1.746,.86,.084,1.584,iron,-s*.482)
  }
  k.pop()
 }
}
// Evidence for the three ranges and for the limits of the shop addresses
// is collected separately in NIK_PHOTOS.md and NIK_DIRECTORY.md.
function shell(k,w,h,body){
 k.box(0,h/2,.016,w,h,.12,body)
 k.box(0,.229,.093,w,.458,.171,stone)
 cornice(k,w,h)
}
function gate(k,x,w,h){
 k.box(x,h*.5,.254,w,h,.204,0x231e1d)
 for(let i=0;i<13;i++){
  const t=(i-6)*PI/13
  k.box(x+sin(t)*w*.55,h+cos(t)*.866,.271,w*.155,.24,.31,ivory,-t)
  k.box(x+sin(t)*w*.499,h+.365*cos(t),.223,w*.144,.78*cos(t),.21,0x231e1d)
 }
 for(let i=-5;i<=5;i++)k.box(x+w*i/12,h*.496,.38,w*.073,h*.973,.056,i%2?0x43332a:0x49332a)
 for(const s of sides){
  k.box(x+s*w*.544,h*.456,.217,.279,h*.98,.347,ivory)
  k.box(x+s*.155,1.37,.439,.076,.294,.074,gold)
 }
 k.box(x,h+.824,.344,.328,.408,.249,white)
}
function inn(k,w,h,n,side,balcony){
 const p=w/n,arch=side?5:9
 shell(k,w,h,0xd4a365)
 band(k,w,4.23)
 const sections=side?[0,5,7,n]:[0,5,8,11,15,n]
 for(let j=0;j<n;j++){
  const x=p*(j+.5-n/2)
  if(j===arch)gate(k,x,p*.748,2.973)
  else if(side)archedLight(k,x,.814,3.184,1.337,j)
  else showcase(k,x,p*.607,3.47,[1,7,14].includes(j),j)
  scallops(k,x,8.231,p-.29,5)
  archedLight(k,x,5.037,7.464,1.27,j)
  for(const s of sides){
   for(const y of [4.78,7.82])k.box(x+s*.744,y,.177,.153,.144,.163,ivory)
   k.box(x+s*.735,6.239,.18,.091,2.83,.148,pale)
  }
  k.box(x,4.623,.149,1.39,.077,.146,ivory)
  if(j===arch){
   k.box(x,8.775,.065,p*1.56,1.342,.373,0xc08956)
   k.box(x,9.52,.092,p*1.651,.194,.422,pale)
   for(let i=-1;i<=1;i++)k.box(x+i*.82,8.81,.283,.564,.671,.192,iron)
  }
 }
 for(const i of sections){
  const x=(i-n/2)*p
  k.box(x,6.56,.169,.336,4.663,.245,ivory)
  for(let r=0;r<3;r++)k.box(x,8.124+.204*r,.202,.443+r*.108,.142,.369,pale)
  if(i>0&&i!==n)drain(k,x+.219,h)
 }
 if(!side)balcony(k,-p,4.433,3.78)
}
function row(k,w,h,n,side,balcony){
 shell(k,w,h,0xdfb07b)
 band(k,w,4.179)
 const p=w/n
 for(let j=0;j<n;j++){
  const x=p*(j+.5-n/2),y=8.164
  if(j===2&&!side)gate(k,x,p*.721,2.845)
  else if(!side)showcase(k,x,1.94,3.402,j%3===0,j)
  else archedLight(k,x,.75,3.21,1.29,j)
  archedLight(k,x,5.27,7.607,1.214,j)
  k.box(x,y,.23,1.972,.122,.387,white)
  for(const s of sides){
   const f=x+s*.839
   k.box(f,6.512,.166,.149,2.972,.23,ivory)
   k.box(f,y-.123,.273,.227,.28,.266,white)
   k.box(f,4.926,.203,.262,.312,.238,white)
   k.box(x+s*.406,4.844,.164,.561,.212,.142,0xc79462)
   k.box(x+s*.426,y+.212,.174,.922,.122,.309,ivory,-s*.287)
  }
  k.box(x,8.676,.247,.315,.304,.32,ivory)
  if(j%3===0){
   const X=x-p*.5
   k.box(X,4.8,.132,.344,8.693,.218,white)
   k.box(X,8.616,.213,.554,.298,.437,ivory)
   k.box(X,h+.16,0,.68,.432,.496,ivory)
   drain(k,X+.215,h)
  }
 }
 if(!side){
  balcony(k,0,4.42,p*2.56)
  for(let j=-10;j<=10;j++){
   const x=j*.372
   for(const s of sides)k.box(x,4.85,1.475,.028,.713,.046,iron,s*.499)
  }
  for(const s of sides){
   for(let r=0;r<6;r++)k.box(s*(w/2-.199),.87+r*.492,.15,.392,.365,.316,pale)
   k.box(s*(w/2-.199),6.34,.138,.371,4.768,.312,white)
  }
 }
}
function bankRange(k,w,h,n,side,y,board,drape){
 const p=w/n
 shell(k,w,h,0xdba46a)
 band(k,w,4.29)
 for(let j=0;j<n;j++){
  const x=p*(j+.5-n/2)
  if(side)archedLight(k,x,.821,3.18,1.31,j)
  else showcase(k,x,1.997,3.378,j===2||j===6||j===9,j)
  archedLight(k,x,5.05,7.061,1.246,j)
  k.box(x,4.674,.179,1.784,.155,.245,pale)
  for(const s of sides){
   k.box(x+s*.812,6.067,.151,.167,2.327,.139,ivory)
   k.box(x+s*.713,7.513,.211,.413,.363,.234,pale)
  }
  if(j%3===0)drain(k,x-p*.46,h)
 }
 if(!side){
  board(k,'ВОЛЖСКО-КАМСКІЙ БАНКЪ',-w*.153,3.876,.362,12.22,.669,'#273632')
  if(y===1912){
   board(k,'КАРАВАНЪ',w*.339,3.868,.362,6.24,.644,'#632e25')
   drape(k,w*.34,3.382,6.325,0x476253)
   for(let i=0;i<11;i++){
    const x=w*.339+(i-5)*.49
    k.box(x,1.242,.436,.364,.416,.249,i%2?0x854438:0x264338)
    k.box(x,1.258,.571,.213,.176,.027,gold)
   }
  }
 }
}
function shops(k,w,h,n,storeys,kind,drape){
 const p=w/n,half=storeys===1?h:h/2,c=[0xdbad73,0xdeac86,0xc1815e,0xe7be82,0xdfb890,0xcb8d6a][kind]
 shell(k,w,h,c)
 if(storeys===2)band(k,w,half)
 for(let j=0;j<n;j++){
  const x=p*(j+.5-n/2)
  if(kind===1&&j===n-1)gate(k,x,p*.69,2.79)
  else showcase(k,x,p*.626,half-.682,j===0||j%3===2,j)
  if(storeys===2){
   if(kind===1&&j===1){
    const y=h-.52-half*.428
    for(const [d,z,t] of [[2.55,.18,ivory],[2.28,.25,0xb27b56],[2.16,.33,white],[1.921,.413,iron]])k.part('c',x,y,z,d,.094,d,t,0,0,PI/2)
    for(const s of sides)k.box(x+s*.351,y,.496,.065,1.804,.073,pale)
    k.box(x,y+.312,.489,1.882,.078,.073,pale)
    for(let i=-3;i<=3;i++)k.egg(x+i*.17,y+1.32-.057*Math.abs(i),.342,.197,.256,.238,ivory)
   }else archedLight(k,x,half+.544,h-1.128,1.253,j)
  }
  for(const s of sides){
   k.box(x+s*p*.41,half*.48,.139,.147,half*.873,.179,ivory)
   k.box(x+s*p*.411,half-.513,.197,.287,.241,.285,pale)
  }
  if(j===1&&kind!==2)drape(k,x,half-.557,p*1.27,kind%2?0x4a7262:0x813e34)
 }
 drain(k,w*.465,h)
}

export function nikEast(k,site,year,board,balcony,drape){
 const {key,a,h}=site
 if(key===29685){school(k,site,year,board,balcony);return true}
 if(year!==1896&&year!==1912)return false
 const face=(edge,draw,...args)=>{
  const w=edgeAt(k,a,edge)
  draw(k,w,h,...args)
  k.pop()
 }
 switch(key){
  case 3151:
   face(11,inn,19,false,balcony)
   face(0,inn,17,true,balcony)
   face(10,inn,15,true,balcony)
   break
  case 3247:
   face(3,row,13,false,balcony)
   face(2,row,12,true,balcony)
   face(0,row,12,true,balcony)
   break
  case 15265:
   face(1,bankRange,11,false,year,board,drape)
   face(2,bankRange,11,true,year,board,drape)
   break
  case 3153:
   face(1,shops,7,2,1,drape)
   face(0,shops,4,2,1,drape)
   break
  case -600002:face(2,shops,12,1,0,drape);face(1,shops,3,1,0,drape);break
  case 29604:face(1,shops,3,2,4,drape);break
  case 29687:face(1,shops,6,2,3,drape);face(0,shops,3,2,2,drape);break
  case 29688:face(1,shops,4,2,2,drape);break
  case 29690:face(1,shops,3,1,4,drape);break
  case 29689:face(1,shops,1,1,5,drape);break
  default:return false
 }
 return true
}
