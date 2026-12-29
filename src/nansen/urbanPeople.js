// Anonymous passers-by. Angles, gestures and dress follow the plates.
// Faces are invented, unidentifiable, with no attempt to reconstruct a likeness.
import {PI,abs,sqrt,sides,cos,sin,tau,tint,bark,shade,cream,soot,coal,iron,wood} from './urbanKit.js'
const bone=0xf5ebd6,skinTone=0xc38d66,hairColor=0x5d402c,jacket=0x615744,navy=0x39454a
function head(k,skin,hair,hat,cloth,beard,child,bald){
 k.e(0,0,-.8,16.3,21.5,19,skin)
 k.e(0,-4,1.8,14.2,13,13.2,skin)
 k.e(0,-8.4,3.8,8,4,7,skin)
 k.rod([0,.6,8.48],[0,-3.1,10.8],1.3,skin,1.8)
 k.e(0,-3.6,9.3,3.8,1.9,3.5,tint(skin,.9))
 k.e(0,-6,8.12,4.7,.53,1.19,tint(0x7d4634,.86))
 for(const s of sides){
  k.e(8*s,-1.7,-.9,2.4,5.4,3.8,skin,0,-s*.2)
  k.e(8.5*s,-1.5,-.35,1.54,3.18,2.4,tint(skin,.74))
  k.e(s*3.47,1.74,7.23,4.35,.76,1.07,hair,.32*s,.05*s)
  k.e(s*3.2,.06,7.82,2.94,1.09,.72,tint(cream,.73),s*.32)
  k.e(s*3.2,.06,8.21,.96,1.02,.7,soot)
  k.rod([s*4.9,.13,7.55],[s*1.94,.39,8.13],.38,shade)
  if(beard){
   k.e(s*2.7,-5.27,8.6,6.37,2.6,2.21,hair,s*.20,s*-.34)
   k.e(s*5.7,-6.8,3.8,3.27,9,6.6,hair,s*.23,s*-.24)
  }
 }
 if(beard){
  k.e(0,-10.65,5,12,9.52,10,hair)
  for(let i=0;i<18;i++)k.rod([(k.rnd()-.5)*8,-8,8.6],[(k.rnd()-.5)*6,-15-k.rnd()*4,7.6],1.59,tint(hair,.63+k.rnd()*.6),.21)
 }
 k.e(0,1.1,-3.2,17.1,21.26,16.6,hair)
 if(!bald&&hat!=='crop'){
  k.e(0,6.57,-1,17.26,10.77,18,hair)
  for(let i=0;i<11;i++){
   const a=tau*i/11
   k.e(6.5*cos(a),4.45+1.6*sin(a)+k.rnd(),7.4*sin(a)-1,4.55,7.34,4.61,tint(hair,.75+k.rnd()*.4))
  }
 }else if(hat==='crop')k.e(0,4.19,-1.41,16.9,14.95,19.36,hair)
 else k.e(0,4.6,-1.4,16.87,16.12,17.21,skin)
 if(hat==='cap'||hat==='flat'){
  k.e(0,5.43,7.1,20.72,1.79,18,cloth,0,0,.146)
  k.cyl(0,6,-.21,20,3.4,21,tint(cloth,.73))
  k.e(0,7.91,-.21,23.5,hat==='flat'?9.5:6.76,25,cloth,0,.09,.13)
  k.e(0,11.89,-2,1.51,1.24,1.45,tint(cloth,.94))
 }
 if(hat==='scarf'){
  k.e(0,6,-1,20,13.4,21,cloth)
  k.e(0,0,-6.5,20,20.3,13,cloth)
  k.rod([0,5,-12],[4,-17,-14],14,cloth,.48)
  for(const s of sides)k.rod([8.22*s,6,0],[4*s,-12,7],3.76,cloth,.68)
 }
 if(hat==='bun'){
  k.e(0,-.32,-12.1,14.32,12.76,12.2,hair)
  for(let j=0;j<25;j++)k.e((k.rnd()-.5)*15,k.rnd()*10.7-5,-13-3*k.rnd(),4.4,5,4,tint(hair,.64+.73*k.rnd()))
 }
 if(hat==='straw'){
  k.cyl(0,6,0,33,1.35,32,cloth)
  k.e(0,7.8,0,19,11,19,cloth);k.cyl(0,7.45,0,20,2.5,20,0xab6443)
 }
}
function hand(k,x,y,z,skin,dir){
 k.e(x,y,z,6,9,7,skin)
 for(let i=0;i<4;i++)k.rod([x,y-2,z+2.7-i*1.7],[x+dir,y-6.2-i*.23,z+2.35-i*1.49],1.61,skin,.85)
 k.e(x-.8*dir,y-1,z+3.1,3.1,7.56,2.85,skin,0,dir*.6)
}
export function person(k,x,y,h,angle,shirt=bone,pants=navy,options={}){
 const {d=k.depth(y),step=0,turn=0,seat=false,pose='',hat='cap',cap=jacket,woman=false,barefoot=false,beard=false,hair=hairColor,skin=skinTone,child=false,bald=false}=options
 const hip=seat?(child?18:49):step?85:89,hw=woman?12:9
 k.at(x,y,d,angle,h/177)
 for(const s of sides){
  const swing=step*s,b=seat?39:0
  const ank=[s*(seat?14:11),swing>0?7:5,seat?b-4:swing]
  const knee=[s*(seat?13:10.1),seat?(child?41:55):48,seat?b:3+swing*.5]
  const thigh=[s*hw,hip,0]
  k.rod(thigh,knee,20.7,pants,.82)
  k.e(...knee,16.54,18.3,16.26,pants)
  k.rod(knee,ank,16.17,pants,.78)
  if(seat||h>135){
   for(let j=0;j<4;j++)k.e(knee[0],knee[1]+4-j*3,knee[2]+2,16.58,5.26,14.5,tint(pants,.85+k.rnd()*.2),0,s*(.42-j*.19))
   for(let j=0;j<3;j++)k.e(ank[0],ank[1]+2+j*3,ank[2],14,5,14,tint(pants,.87+k.rnd()*.22),0,.06+j*.04)
  }
  k.e(ank[0],ank[1]-1,ank[2]+5,11,8,23,barefoot?skin:soot,.1*s,0,0)
  if(!barefoot)k.e(ank[0],ank[1]-3,ank[2]+5,12,3,23.4,coal,s*.1)
  if(woman){
   k.rod([0,14,0],[0,hip+11,0],54,pants,.66)
   for(let j=0;j<9;j++){
    const a=PI*j/9
    k.rod([24*cos(a)*s,14,24*sin(a)*s],[16*cos(a)*s,hip+10,16*sin(a)*s],8.87,tint(pants,j%2?.93:1.04),.56)
   }
  }
 }
 k.e(0,hip,0,hw*2+21,28,30,pants)
 k.push(0,hip,0,0,1,0,pose==='lean'?.46:seat?.208:step?.078:0)
 k.e(0,31,0,40,59,25,shirt)
 k.e(0,18,0,37,32,29,shirt)
 k.e(0,51,0,44,20,23,shirt)
 k.rod([0,9,0],[0,54,0],32,shirt,1.1)
 k.rod([0,8,0],[0,12,0],34,tint(pants,.82),1)
 if(!seat&&!woman&&!child)k.rod([0,-3,0],[0,35,0],39,shirt,.91)
 k.rod([0,54,0],[0,68,0],12,skin)
 if(h>110){

  k.rod([0,15,16.13],[0,54,17.8],.86,tint(shirt,.77))
  for(let i=0;i<4;i++)k.e(0,22+i*9,16.66+.48*i,1.6,1.6,1.6,tint(shirt,.49))
  for(const s of sides)k.poly(tint(shirt,1.05),[s*1,57,15],[s*9,63,5.7],[s*14.35,56,11],[s*10,49,15.2])
  for(let j=0;j<6;j++){
   const a=j*1.05
   k.e(15*cos(a),17+k.rnd()*6,12*sin(a),7,12,9,tint(shirt,.87+k.rnd()*.11),a,.33)
  }
 }
 for(const s of sides){
  const reach=step*-.68*s
  let elbow=[22*s,28,reach*.45-3]
  let palm=[23*s,2,reach+5]
  if(seat){elbow=[21*s,26,10];palm=[s*13,12,34]}
  if(pose==='fold'){elbow=[s*24,27,2];palm=[s*-3,20,19]}
  if(pose==='board'&&s===1){elbow=[27,32,10];palm=[18,41,20]}
  if(pose==='row'){elbow=[33*s,30,4];palm=[25*s,24,27]}
  if(pose==='shade'&&s===1){elbow=[23,23,0];palm=[19,36,23]}
  const shoulder=[s*17,50,0],short=woman||child||pose==='row'
  k.e(...shoulder,15.77,15.68,19,shirt)
  k.rod(shoulder,elbow,16.75,shirt,.85)
  k.e(...elbow,14,14,14,shirt)
  k.rod(elbow,palm,short?9.8:13,short?skin:shirt,.63)
  if(!short)k.rod(palm,palm.map((p,j)=>p*.82+elbow[j]*.18),10.85,tint(shirt,.93))
  hand(k,...palm,skin,s)
 }
 k.push(0,69,2,turn,child?1.12:1,0,pose==='lean'?-.15:seat?-.09:-.028)
 head(k,skin,hair,hat,cap,beard,child,bald)
 k.pop();k.pop();k.pop()
}
export function parasol(k,x,y,d,w,h,top,cloth){
 k.at(x,y,d);const r=w*.5,panels=12
 k.rod([0,0,0],[0,h+4,0],w*.013,soot)
 for(let j=0;j<panels;j++){
  const a=j*tau/panels,b=(j+1)*tau/panels
  for(let l=0;l<5;l++){
   const pt=(a,t)=>[cos(a)*r*t,h-top*(1-Math.sqrt(1-.99*t*t)),sin(a)*r*t]
   const t=l/5,q=(l+1)/5
   k.poly(tint(cloth,j%2?.93:1.04),pt(a,t),pt(b,t),pt(b,q),pt(a,q))
   k.rod(pt(a,t),pt(a,q),w*.004,shade)
  }
 }
 k.pop()
}
