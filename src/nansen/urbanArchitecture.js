import {PI,abs,sqrt,sides,cos,sin,tau,tint,bark,shade,cream,soot,coal,iron,wood} from './urbanKit.js'
const plaster=0xeedebe,willow=0x5d784e,lime=0xf5ebd6,gold=0xd49d41,dark=0x493931
function cross(k,x,y,z,s){
 k.rod([x,y,z],[x,y+s,z],s*.054,gold)
 for(const [dy,l] of [[.67,.54],[.84,.32],[.27,.32]])k.b(x,y+s*dy,z,l*s,.045*s,.043*s,gold,0,dy===.27?.35:0)
 k.e(x,y,z,.22*s,.25*s,.22*s,gold)
}
function arch(k,x,y,z,w,h,color=shade,stone=plaster){
 k.e(x,y+h-w/2,z,w,w,.54,color)
 k.b(x,y+(h-w*.5)*.5,z,w,h-w*.5,.48,color)
 k.item('arch',x,y+h-w/2,z+.19,w*1.11,w*1.11,w*.88,stone)
 for(const s of sides)k.b(x+s*w*.529,y+(h-w/2)*.5,z+.19,w*.075,h-w*.5,w*.08,stone)
}
function tower(k){
 // Upper tiers, clock, small drum and finial measured from the arch sill.
 k.b(0,51,-25,92,102,50,plaster)
 for(const s of sides){
  k.b(s*75,49,-22,59,103,39,plaster)
  k.b(s*75,92,0,59,5,4,lime)
  arch(k,77*s,0,1.2,17,40,0x443425,lime)
  for(const dx of [-13,13])k.b(77*s+dx,25,2.4,6,50,6,lime)
  k.poly(lime,[s*55,53,4],[s*98,53,4],[s*76,68,4])
  k.poly(plaster,[s*64,102,0],[s*91,102,0],[s*77,116,0])
  arch(k,77*s,90,1,7,14,coal,lime)
  k.b(29*s,41,0,10,78,10,lime)
  k.b(s*31,70,3,14,16,5,plaster)
  k.poly(lime,[s*24,79,6],[s*39,79,6],[s*31,90,6])
  for(const y of [0,11,56,86,98])k.b(32*s,y,4,19,3,6,plaster)
  k.b(41*s,47,1,8,90,6,plaster)
  for(let i=0;i<8;i++)k.b(31*s,18+5*i,4.6,13,1.4,2,plaster)
 }
 arch(k,-11,0,1,20,69,0xaf9e80,lime)
 arch(k,11,0,1,20,69,0x523e2f,lime)
 k.b(-11,11,2,20,19,1,0x988061);k.b(8,21,2.3,4,41,1.8,bark)
 k.b(4,13,2.4,20,26,.67,0xdac99f);k.b(14,32,2.6,3,62,2,bark)
 k.b(-9,55,2,3,23,1,dark);k.e(-9,48,3,7,8,2,dark)
 for(const y of [101,106])k.b(0,y,-18,109,4,49,lime)
 k.b(0,130,-26,94,46,54,plaster)
 k.e(0,106,2,55,53,4,0xe7d2ab);k.b(0,95,5,60,21,2.4,plaster)
 k.item("arch",0,108,3,65,56,76,lime)
 for(const s of sides){
  k.b(s*41,123,3,12,25,9,lime)
  k.item('cone',s*41,142,3,18,18,15,0x938872)
  k.e(41*s,152,3,5,5,5,gold)
 }
 for(const [base,H,w,columns] of [[148,114,99,3],[266,63,70,3],[329,39,59,1],[368,35,43,1]]){
  k.b(0,base+H/2,-w*.31,w,H,w*.59,plaster)
  k.cyl(0,base+H*.5,-w*.24,w*.99,H,w*.54,plaster)
  for(const y of [base,base+H*.07,base+H*.17,base+H*.80,base+H*.94,base+H]){
   k.b(0,y,-w*.29,w*1.07,Math.max(1.25,H*.03),w*.66,lime)
  }
  for(const s of sides){
   for(let j=0;j<columns;j++){
    const x=s*w*(.19+j*.105),l=w*.066
    k.cyl(x,base+H*.50,w*.031,l,H*.63,l,lime)
    for(const dy of [.18,.23,.77,.81])k.b(x,base+dy*H,w*.036,l*1.3,H*.034,l*1.3,lime)
   }
   for(let j=0;j<6;j++)k.b(.46*w*s,base+H*(.24+j*.10),0,.072*w,H*.064,.029*w,lime)
   k.b(s*.44*w,base+H*.90,4,w*.08,H*.08,4,lime)
   k.item('cone',s*w*.42,base+H*1.049,0,w*.186,H*.158,w*.186,0x817662)
   k.e(s*w*.42,base+H*1.14,0,w*.041,w*.067,w*.041,gold)
  }
  if(base===329){
   k.e(0,base+H*.51,3,18,18,3,gold);k.e(0,base+H*.51,4,14,14,3,soot)
   for(let a=0;a<tau;a+=PI/6)k.b(5.8*cos(a),base+H*.51+5.8*sin(a),5.5,1.2,.64,.31,gold,0,a)
   for(const a of [-.3,1.32])k.rod([0,base+H*.51,5.7],[5*cos(a),base+H*.51+5*sin(a),5.7],.91,lime)
  }else{
   arch(k,0,base+H*.212,2,w*.241,H*.50,0x493c31,lime)
   if(base<320){
    const y=base+H*.315
    k.b(0,y+H*.101,3,w*.22,1.5,1,bark)
    k.rod([0,y,3],[0,y+H*.103,3],.95,iron)
    k.rod([0,y-H*.04,3],[0,y+H*.034,3],w*.121,0x9a8b5a,.55)
    k.cyl(0,y-H*.04,3,w*.139,H*.02,w*.139,0xb5aa7d)
   }
  }
  if(base===148||base===266)k.poly(lime,[-w*.31,base+H,4],[w*.31,base+H,4],[0,base+H+11,4])
 }
 k.cyl(0,406,-11,46,6,29,lime);k.e(0,407,-11,46,16,29,0x858065)
 k.cyl(0,418,-11,12,11,14,soot);k.e(0,425,-11,17,16,16,gold)
 k.item('cone',0,433,-11,12,11,12,gold)
 cross(k,0,443,-11,31)
}
function cupola(k,x,y,s){
 k.push(x,y,-4,0,s)
 k.cyl(0,25,-20,43,49,43,plaster)
 for(let i=0;i<10;i++){
  k.push(0,0,-20,i*tau/10)
  arch(k,0,6,21.5,5.2,26,0x625043,lime)
  k.b(5,20,21,2.4,34,2,lime)
  k.pop()
 }
 for(const y of [0,3,37,42,45])k.cyl(0,y,-20,49,2,49,lime)
 k.e(0,46,-20,47,48,47,0x488170);k.cyl(0,67,-20,11,12,11,0x375d59)
 k.e(0,78,-20,15,18,15,gold);k.item('cone',0,86,-20,11,12,11,gold)
 cross(k,0,91,-20,20)
 k.pop()
}
function church(k){
 k.b(-220,64,-39,211,129,73,plaster)
 k.b(-220,135,-28,211,88,60,plaster)
 for(let j=0;j<4;j++){
  const x=-142-j*47
  arch(k,x,144,2,35,28,soot,lime)
  for(let u=-2;u<=2;u++)k.b(x+u*5,156,3,1,15,1,bark)
  for(const dx of [-15,15]){
   k.b(x+dx,64,3,5,63,6,lime)
   for(let y of [37,90])k.b(x+dx,y,4,9,6,6,lime)
  }
  for(const dx of [-6,6]){
   k.b(x+dx,67,1,10,42,5,lime)
   k.b(x+dx,67,4,6,32,2,dark)
   k.b(x+dx,67,5.2,.7,32,1,plaster)
  }
  k.poly(lime,[x-23,104,4],[x+23,104,4],[x,117,4])
 }
 for(const y of [30,107,117,132,142,148,177,181])k.b(-220,y,4,217,3.8,11,lime)
 cupola(k,-144,177,.96);cupola(k,-231,177,.96);cupola(k,-189,182,1.20)
}
export function kremlin(k,x,y,d,s){
 k.at(x,y,d,0,s);k.push(0,0,0,0,1,.047)
 tower(k);church(k)
 k.pop();k.pop()
}
export function tree(k,x,y,z,height,green=willow){
 k.push(x,y,z,0,height/100)
 k.rod([0,0,0],[-2,55,0],5,0x66523a,.5)
 for(let i=0;i<11;i++){
  const a=i*2.35,m=16+23*k.rnd(),u=cos(a)*m,v=sin(a)*m,h=43+k.rnd()*27+(40-m)*.85
  k.rod([0,15+23*k.rnd(),0],[u,h,v],2.7,bark,.33)
  for(let j=0;j<13;j++){
   const angle=j*2.24,dx=cos(angle)*11,dz=sin(angle)*11,dy=(k.rnd()-.5)*18
   k.item('rock',u+dx,h+dy,v+dz,15,19,17,tint(green,.57+k.rnd()*.82),angle,k.rnd())
  }
 }
 k.pop()
}
export function facade(k,x,y,z,ry,w,h,N,c,arcs=false){
 k.push(x,y,z,ry,h/100)
 const W=w*100/h,g=W/N
 k.b(0,50,-35,W,100,70,c)
 k.b(0,103,-35,W*.99,6,64,0x726454)
 for(const q of [4,45,47,54,92,97,100])k.b(0,q,.4,W+1,2.2,3.2,tint(c,1.21))
 for(let i=0;i<N;i++){
  const u=g*(i-(N-1)/2)
  for(const a of [0,1]){
   const y=a*46+6,ww=Math.min(g*.53,16)
   if(!a&&arcs)arch(k,u,y-5,.6,ww,36,shade,tint(c,1.19))
   else{
    k.b(u,y+19,.5,ww+3,32,2,tint(c,1.24))
    k.b(u,y+19,1.7,ww,28,1,a?0x5b5e58:0x372d29)
    k.b(u,y+17,2.35,.95,27,1,0x97816c)
    k.b(u,y+25,2.34,ww,1,1,0x948272)
    k.b(u,y+4,2,ww+5,2.1,3,tint(c,1.27))
    k.b(u,y+34,2,ww+3.4,1.7,2.2,tint(c,1.2))
    if(a)k.poly(tint(c,1.31),[u-ww*.7,y+35,2.3],[u+ww*.7,y+35,2.3],[u,y+39,2.3])
   }
   k.b(u+g*.471,y+18,.3,g*.127,43,2,tint(c,1.16))
   k.b(u+g*.471,y+36,1.5,g*.203,2.2,3.1,tint(c,1.3))
  }
  for(let j=-2;j<3;j++)k.b(u+g*j/5,95,2,1.77,3.5,2,tint(c,1.12))
 }
 k.pop()
}
export function pole(k,x,y,h,s=1){
 k.at(x,y)
 k.rod([0,0,0],[h*.046*s,h,0],h*.041,0x846143,.63)
 for(let j=0;j<3;j++)k.b(h*.041*s,h*(.78+j*.076),0,h*.066,h*.009,h*.044,iron)
 k.pop()
}
export function wire(k,x,y,d,a,b,z,th=.7){k.rod(k.project(x,y,d),k.project(a,b,z),th,0x676056)}
export function gate(k){
 k.pavement();kremlin(k,257,499,k.depth(499),1)
 facade(k,115,-k.g,-780,-1.345,640,111,12,0xdfba8e,true)
 k.at(518,512,666,-1.34,.96)
 k.b(0,96,0,121,192,15,0xd7b481);arch(k,0,0,10,76,125,0x78604c,lime)
 for(const s of sides){
  k.b(49*s,87,9,10,164,9,lime)
  k.e(50*s,177,8,21,27,19,plaster)
 }
 for(const y of [143,162,183,187])k.b(0,y,9,130,4,11,lime)
 k.poly(lime,[-59,191,8],[59,191,8],[0,215,8])
 k.e(0,194,12,30,31,9,plaster);k.ring(0,194,16,21,23,11,0xbaa383)
 k.pop()
 // Rough heaps cover the foreground of the former market.
 for(let i=0;i<33;i++){
  const x=k.rnd()*650,y=520+180*k.rnd()
  k.at(x,y)
  const w=(70+95*k.rnd())*(y-455)/114
  k.e(0,-w*.11,0,w,w*.64,w*.83,0xc0a37a)
  for(let j=0;j<104;j++){
   const a=k.rnd()*tau,l=k.rnd()*.52,px=l*cos(a),pz=l*sin(a)
   const R=(.03+.111*k.rnd())*w
   k.item('rock',px*w,(.32*sqrt(Math.max(0,1-l*l*4))-.11)*w,pz*w*.84,R,R*.71,R*.94,tint(0xbea27b,.65+k.rnd()*.58),a,k.rnd())
  }
  k.pop()
 }
 const pos=[]
 for(const x of [331,348,369,390,425,474,539,597,681]){
  const y=509+(x-331)*.135,d=k.depth(y)
  k.at(x,y);const h=(y-k.h)*.74;k.b(0,h/2,0,h*.099,h,h*.097,bark);k.pop()
  pos.push([x,y,h,d])
 }
 for(let i=1;i<pos.length;i++){
  for(const t of [.4,.85])k.rod([...(k.project(pos[i-1][0],pos[i-1][1]-pos[i-1][2]*t,pos[i-1][3]))],k.project(pos[i][0],pos[i][1]-pos[i][2]*t,pos[i][3]),2,bark)
 }
 pole(k,417,537,195,-1)
 for(const x of [377,435]){
  k.at(x,x===377?515:527)
  k.cyl(0,27,0,2.4,53,2.4,iron)
  k.cyl(0,6,0,5,12,5,iron)
  k.rod([0,48,0],[0,57,0],3.7,cream,1.8)
  k.item('cone',0,59,0,11,5,11,iron)
  k.pop()
 }
 tree(k,...k.project(43,506,985),71)
}
