import {PI,ease} from './figures'
import {tram,gauge,contact,support} from './transit'
import {house,bankFront,wood,glass,ivory,white,coal,umber,sides,fort} from './architecture'
export function lineSet(k,id,y,add){
 const first=id==='tram',last=id==='tram07'
 if(first){
  k.push(3.91,0,-7,0,.875);fort(k);k.pop()
  add('church',-5,-23,.291)
 }else if(last){
  k.box(0,-.015,-9.82,160,.044,8.2,0x817d78)
  for(let j=-4;j<5;j++)house(k,j*13,-17,0,5,'low',j+4)
  house(k,17,-18,0,6,'corner',3,1.9)
  for(let i=-110;i<110;i++)for(let side of [-1.56,1.56])k.box(i*.706,.013,-1.346+side,.191,.038,2.201,0x88654a)
 }else{
  k.box(0,.017,-1.72,120,.05,7.84,0x887d72)
  k.push(-16.8,0,-7.038,0,.85);bankFront(k,1912,true);k.pop()
  house(k,18.31,-8.161,0,7,'shop',3)
 }
 k.push(0,0,last?-1.346:-1.7)
 for(let offset of last?[-1.564,1.564]:[0]){
  for(let i of sides)k.box(0,.069,offset+i*gauge(y)*.5,125,.063,.082,coal)
  k.box(0,contact+.101,offset,122,.032,.032,coal)
 }
 for(let x of [-43,-14,first?6.907:10.127,34.971]){
  k.push(x,.101,0)
  support(k,y,true,last?4.91:4.16,last,last)
  k.pop()
 }
 k.pop()
}
export function lineAction(k,id,y,t,actor){
 const first=id==='tram',last=id==='tram07'
 const x=first?-12+11.15*ease(-2,7,t)+16*ease(11,20,t):-25+24.042*ease(-2,8,t)+24*ease(11,20,t)
 k.push(x,.101,last?.218:-1.7);tram(k,y,x,true,first?'graz':last?'605a':'605',first?{number:'13'}:last?{number:'136',route:'3',paint:0x4286b3}:{number:'255',route:'2'});k.pop()
 if(first){
  actor(1,3.026,0,1.348-.64*ease(6,10,t),2.262,'wave')
  actor(5,4.093,0,1.83,2.163,'trade')
  actor(3,-2.814,0,1.567,1.45)
 }else{
  actor(8,-5.48,0,4.31,1.34,'trade')
  actor(1,-4.371,0,4.147,2.18)
  actor(6,9-1.13*t,0,4.82,PI,'',1.13*t)
  actor(2,-8+t*1.014,0,-6.448,0,'',1.014*t)
 }
}
// After sheet 82, principal elevation and corner bay.
export function realSchool(k){
 const brick=0xc19474,pale=0xf0cd9d
 for(const [x,n,z] of [[-5.224,2,.46],[.001,4,0],[5.224,2,.46]]){
  k.push(x,0,z)
  const width=n*1.742
  k.box(0,3.714,-.211,width,7.428,.492,brick)
  for(let j=0;j<n;j++){
   const u=(j+.5-n/2)*1.742
   k.box(u,1.883,.061,1.053,1.822,.161,umber)
   k.box(u,1.88,.164,.897,1.694,.074,glass)
   k.part('c',u,5.856,.148,1.41,.204,1.41,pale,0,0,PI/2)
   k.part('c',u,5.856,.224,1.016,.094,1.016,glass,0,0,PI/2)
   k.box(u,5.151,.219,1.016,1.441,.094,glass)
   k.box(u,5.256,.272,.049,2.033,.036,ivory)
   k.box(u,5.712,.271,1.01,.062,.044,ivory)
   k.box(u,4.346,.149,1.259,.147,.371,pale)
   for(let a of sides)k.box(u+a*.658,5.162,.153,.166,1.633,.168,pale)
   if(n===4){
    k.box(u,1.42,.246,1.233,2.757,.267,umber)
    k.box(u,1.478,.407,1.031,2.279,.082,glass)
    k.box(u,2.847,.395,1.799,.186,.633,wood)
   }
   for(let a of sides)k.box(u+.44*a,7.126,.131,.157,.308,.268,pale)
  }
  for(let h of [.442,3.281,3.677,6.813,7.341])k.box(0,h,.062,width+.1,.152,.401,pale)
  k.box(0,7.514,0,width+.23,.209,.913,coal)
  if(x>5)k.part('p',0,8.449,-.987,4.516,2.126,4.313,coal)
  if(x<0)k.box(0,7.959,-.994,width+.082,.808,2.144,coal)
  k.pop()
 }
}
export function schoolSet(k){
 k.push(0,0,-5.037);realSchool(k)
 k.push(-6.931,0,.483,-PI/2,.94);house(k,-7.944,0,0,7,'plain',0);k.pop()
 k.pop()
 house(k,15,-6,0,7,'low',0);house(k,-17,-8,0,6,'plain',2)
 k.box(0,.018,.72,14,.051,6.415,0x756963)
 k.box(.01,.078,-3.581,14,.164,2.148,0xc9b39a)
}
