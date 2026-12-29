import {PI,abs,sqrt,sides,cos,sin,tau,tint,bark,shade,cream,soot,coal,iron,wood} from './urbanKit.js'
import {person,parasol} from './urbanPeople.js'
import {kremlin,tree,facade,pole,wire} from './urbanArchitecture.js'
const paper=0xf5ebd6,plaster=0xeedebe
const shirts=[0xbaa98c,0x998466,0x567172,paper,0xe6d0a6,0xe3dbc0,0x915c3a,0x544844]
const trousers=[0x484035,0x424542,0x645747,0x643a2e,0x3c4748]
function extra(k,x,y,h,s=0){
 const woman=s%3===0
 person(k,x,y,h,k.rnd()*6,shirts[s%shirts.length],trousers[s%trousers.length],{woman,hat:woman?'scarf':'cap',cap:woman?paper:0x836950,step:k.rnd()*15})
}
export function approach(k){
 k.pavement(true)
 kremlin(k,342,385,2570,.487)
 // Building anchoring the left corner. Arcades face the camera.
 facade(k,-296,-k.g,-1520,-.045,235,199,6,0xe3c598)
 facade(k,-168,-k.g,-1751,1.52,445,194,10,0xcea879)
 k.at(155,400,1512)
 k.b(0,51,7,48,100,17,0xe0c599)
 k.b(0,18,16,20,36,1,shade);k.e(0,34,16,20,23,1,shade)
 k.b(0,69,16,20,15,2,shade);k.e(0,74,16,20,10,2,shade)
 for(const s of sides){
  k.cyl(s*16,50,16,5.6,92,6,plaster)
  k.b(s*5,69,17,1,15,1,plaster)
  k.b(s*23,54,16,6.1,102,5.5,plaster)
 }
 for(const v of [3,49,59,86,94,97])k.b(0,v,17,49,3,5,plaster)
 k.poly(0x7f6851,[-77,132,0],[82,132,0],[21,151,-2],[-16,151,-2])
 k.b(-6,146,-32,15,18,16,0xbdaf8c)
 k.item('cone',-6,165,-32,18,23,19,0x7a8677)
 k.cyl(-6,178,-32,2,19,2,0xd3ad59)
 for(let i=0;i<31;i++)k.b((i-15)*4,123,.62,1.29+k.rnd()*2.4,3.8,1.33,tint(0x755e45,1+k.rnd()))
 k.pop()
 // Shopfronts along the receding right-hand side.
 facade(k,135,-k.g,-1025,-1.365,489,179,12,0xe4cfad)
 facade(k,191,-k.g,-620,-1.40,456,233,9,0xcfa77a)
 for(const x of [613,651,693]){
  const y=411+(x-435)*.184
  k.at(x,y,k.depth(y),-1.42)
  for(const s of sides)k.b(34*s,64,3,17,96,10,0x755242,-s*.45)
  k.pop()
 }
 k.at(539,446)
 k.poly(plaster,[-16,57,0],[20,75,-2],[20,43,17],[-16,55,17])
 k.pop()
 for(const x of [65,38,77,424,429,481,452,449,463,416]){
  const d=x<250?1720+k.rnd()*500:1560+k.rnd()*330
  const h=x<250?72+20*k.rnd():x<440?88+20*k.rnd():145+k.rnd()*46
  tree(k,...k.project(x,k.h+k.g*1000/d,d),h*d*.001,x<250?0x728351:0x445431)
 }
 for(const [x,y,h] of [[198,410,213],[480,423,247],[403,405,126],[264,407,197],[292,394,70]]){
  pole(k,x,y,h,1)
 }
 for(let j=0;j<5;j++)wire(k,205+j,218,1220,6+j*14,-12,463,.32)
 for(const [x,y] of [[198,211],[490,176],[403,282]])wire(k,x,y,1120,324,322,2110,.74)
 // Posts and railings.
 for(let i=0;i<8;i++){
  const x=125+i*22,y=424-i*2.7
  k.at(x,y);k.cyl(0,12,0,2.4,24,2.4,iron);k.e(0,24,0,4,4,4,iron);k.pop()
 }
 for(let i=0;i<24;i++){
  const y=399+k.rnd()*14,x=k.rnd()>.5?222+k.rnd()*151:351+k.rnd()*92
  extra(k,x,y,(y-352)*(.46+.25*k.rnd()),i)
 }
 for(let i=0;i<5;i++)extra(k,3+i*15,417+k.rnd()*23,53+k.rnd()*30,3+i)
 person(k,92,422,56,2.78,paper,0x9b896d,{step:19,cap:0xd9c699})
 person(k,147,412,45,2.65,paper,0xd5c0a3,{woman:true,hat:'scarf',cap:paper})
 person(k,208,474,124,1.56,0xf6eedd,0x594638,{step:41,cap:0x65523d})
 person(k,396,432,51,3.2,0xece3cd,0x453731,{step:11})
 person(k,589,438,53,2.62,0xa88b63,0x594633,{woman:true,hat:'scarf',cap:paper})
 person(k,647,532,181,-.12,0xaa895e,0x463b32,{step:15,turn:.24,cap:0x746048,hat:'flat'})
 person(k,480,429,62,3.02,0xb19565,0x595043,{pose:'board',step:12})
 k.at(511,392,k.depth(429)-44);k.b(0,0,0,102,6,6,0xbaa383,0,-.12);k.pop()
}
export function market(k){
 k.pavement()
 facade(k,-377,-k.g,-1565,1.34,1350,344,14,0xb27952)
 for(let i=0;i<15;i++){
  const x=165+i*40,y=293+6*k.rnd()
  k.at(x,y,3470+k.rnd()*1800)
  k.b(0,13,0,42,38,31,tint(0xd2b68c,.72+k.rnd()*.4))
  k.b(0,36,0,46,9,37,iron)
  k.pop()
 }
 for(let i=0;i<7;i++){
  const x=65+i*20,y=369-i*8
  k.at(x,y);k.cyl(0,60,0,4,117,4,bark)
  k.b(0,127,4,57,9,73,i%2?paper:0xd5ba86,0,0,.2)
  k.pop()
 }
 for(let i=0;i<10;i++){
  const x=704-i*14,y=411-i*12,d=k.depth(y)
  k.at(x,y,d,-1.19,(y-246)/164)
  k.b(0,30,1,80,55,40,wood)
  for(let j=0;j<7;j++)k.b(0,j*7,22,82,6,4,tint(wood,k.rnd()*.43+.75))
  k.b(0,116,0,79,123,17,tint(0x786146,.7+.6*k.rnd()))
  for(const s of sides)k.b(s*39,89,27,6,178,6,bark)
  k.b(0,181,31,116,7,102,tint(0xe4bf87,.86+k.rnd()*.31),0,0,.071)
  for(let j=0;j<6;j++){
   const fabric=shirts[(j+i)%shirts.length]
   k.b(j*12-29,109+k.rnd()*25,37,19,86,8,fabric,0,k.rnd()*.16)
   k.e(j*11-29,58+k.rnd()*4,31,21,16,18,tint(0x98683d,k.rnd()+.74))
  }
  k.pop()
 }
 for(let i=0;i<32;i++){
  const x=62+k.rnd()*642,y=286+k.rnd()*59
  extra(k,x,y,(y-255)*1.13,i)
 }
 for(const [x,y,h,a,shirt,pants] of [
  [204,373,134,.8,0xb59365,0x463128],[237,404,166,-.25,paper,0x715b47],[294,405,167,2.36,0x71543c,0x8a6e53],
  [395,404,161,-.8,paper,0x605447],[509,390,128,-1.68,0xede5d6,0x8a633e],[617,400,143,3.5,0xa97b59,0x55403a],
  [95,456,204,1.61,cream,0xbb996c]
 ])person(k,x,y,h,a,shirt,pants,{step:8,cap:0x907347})
 person(k,345,442,193,2.68,paper,0xf4ddae,{woman:true,hat:'straw',cap:0xdabb89})
 person(k,142,535,351,2.78,paper,0x574139,{woman:true,hat:'bun',cap:0x6a4836})
 person(k,15,597,411,3.05,paper,paper,{woman:true,hat:'scarf',cap:cream})
 person(k,5,435,192,2.39,0x6f5842,0x574432,{woman:true,hat:'scarf',cap:0xad594a})
 // Low outdoor traders. Their wares and scales follow the diagonal.
 for(let i=0;i<12;i++){
  const x=314+i*23,y=613-.7*(x-310)
  k.at(x,y,undefined,-.5,k.rnd()*.4+.8)
  const c=tint(0x926f48,.74+k.rnd()*.54)
  k.b(0,8,0,50,16,43,c)
  for(const s of sides)k.b(0,12,21*s,53,18,3,tint(c,.87))
  for(let j=0;j<4;j++)k.b(0,4+4*j,23,49,1.3,1.4,tint(c,1.15))
  for(let j=0;j<9;j++){
   const x=(j%3-1)*11,z=(Math.floor(j/3)-1)*10
   k.e(x,20,z,11,9,10,tint(0xb28949,.64+.54*k.rnd()))
  }
  k.pop()
 }
 k.at(549,681);k.b(0,63,0,240,54,88,bark,0,.23);k.pop()
 person(k,468,630,341,-1.2,0x413837,0x453a33,{seat:true,hat:'scarf',cap:0x513932,turn:.69,pose:'shade',woman:true})
 parasol(k,432,500,334,254,197,70,0xb38a5d)
 person(k,550,753,544,-1.06,0xe5d5b9,0xa28762,{seat:true,cap:cream,bald:true,hat:'',beard:true,hair:0xe9e0ca,turn:.41})
 // Folded umbrella lying from the bearded man's hands to the near edge.
 k.at(366,623,265);k.rod([-72,-83,0],[64,78,0],4.7,bark)
 for(let j=0;j<5;j++)k.rod([-79+j*2,-88,0],[55+j*4,52,1],4.4,tint(0x594c3d,.7+j*.14),2.24)
 k.pop()
 person(k,669,844,668,-.91,0xeee3cc,0x7c6249,{seat:true,cap:paper,hat:'flat',turn:-.17})
}
