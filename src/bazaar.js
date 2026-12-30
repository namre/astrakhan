// The Kalmyk Bazaar on the right bank, above the city: wooden houses with felt
// tents beside them (Krukovskaya, 1904, pp. 89–95). Guides put it 4 to 7 versts
// away. The spot, the number of tents and their order are ours.
import {PI,sin,cos,animal,person} from './figures'
export const bazaar=[-530,-4460]
const felt=[0x9a7b5c,0x8a6d52,0xb09672],band=0xdcc7a0,door=0x7b3f2c,log=0x8d6244,plank=0x5e4636
function tent(k,x,z,yaw,i){
 const size=.92+.17*(i%3)/2,c=felt[i%3]
 k.push(x,0,z,yaw,size)
 k.part('c',0,.95,0,5.4,1.9,5.4,c)
 k.part('c',0,1.15,0,5.48,.14,5.48,band)
 k.part('t',0,2.42,0,5.7,1.08,5.7,c)
 k.part('p',0,3.16,0,3.76,.72,3.76,c)
 k.part('c',0,3.42,0,1.05,.2,1.05,plank)
 k.box(2.66,.85,0,.16,1.62,1.05,door)
 k.pop()
}
function house(k,x,z,yaw,w){
 k.push(x,0,z,yaw)
 k.box(0,1.7,0,w,3.4,6,log)
 for(let i=0;i<8;i++)k.box(0,3.5+i*.22,0,w+.5,.24,6.8-i*.84,plank)
 for(let i=-1;i<=1;i++)k.box(i*w*.29,1.85,3.03,1,1.4,.08,i?0x34505a:door)
 k.pop()
}
function sheep(k,x,z,yaw){
 k.push(x,0,z,yaw)
 k.egg(0,.62,0,1.1,.62,.56,0xe6d9bd);k.egg(.6,.84,0,.36,.28,.24,0x4b3a30)
 for(const a of [-.3,.3])for(const b of [-.14,.14])k.box(a,.2,b,.08,.4,.08,0x4b3a30)
 k.pop()
}
export function kalmykBazaar(k,year){
 if(year<1896||year>1912)return
 k.push(bazaar[0],0,bazaar[1])
 for(let i=0;i<15;i++){
  const a=.5+i*.37,r=19+(i%3)*9+4*sin(i*2.1)
  tent(k,-r*cos(a),r*sin(a)*1.25,a+PI*.02*(i%5),i)
 }
 house(k,-52,-26,1.2,13);house(k,-58,2,1.62,16);house(k,-51,29,1.9,12)
 for(let i=0;i<4;i++){k.push(9+2.9*i,0,17+1.3*sin(i*3),.4*i);animal(k,i,'horse',i);k.pop()}
 for(let i=0;i<16;i++)sheep(k,17+2.1*(i%5)+.7*sin(i*5),-19+2.2*(i%4)+.8*cos(i*3),i*1.7)
 // The game itself: four children around a ring.
 for(let i=0;i<4;i++){
  const a=.6+i*1.45
  k.push(2.3*cos(a),0,2.3*sin(a),PI-a,.72);person(k,60+i*3,1900,i,null,'stand');k.pop()
 }
 for(let i=0;i<5;i++)k.egg(-.5+i*.25,.05,0,.14,.1,.1,0xf0dfbd)
 k.pop()
}

// The holiday of 19 August on the plain between the Armenian hill and the Kazachy Yerik:
// tents along the road, a crowd and riders (Rybushkin, 1841, p. 177). Neither the spot
// nor the tents, clothes and numbers are recorded, and 1858 itself has no such account.
export const plain=[5180,-400]
function booth(k,x,z,yaw,c){
 k.push(x,0,z,yaw)
 for(const s of [-1,1])k.box(s*1.02,1.3,0,.07,3.3,3.6,c,s*.67)
 k.box(0,2.6,0,.12,.12,3.8,plank);for(const e of [-1.75,1.75])k.box(0,1.3,e,.1,2.6,.1,plank)
 k.pop()
}
export function cossackFair(k,year){
 if(year!==1858)return
 k.push(plain[0],0,plain[1],.5)
 k.box(0,.03,0,120,.05,6,0xcfb17c)
 for(let i=0;i<20;i++){const s=i%2?1:-1;booth(k,-48+i*5,s*(11+i%3*1.6),.12*(i%4),[0xf2ead8,0xe2d0a8,0xd6dcdc][i%3])}
 for(let i=0;i<3;i++){
  k.push(-14+i*15,0,(i-1)*1.3);animal(k,i,'horse',i,.7+i*.9)
  k.push(-.05,.98,0);person(k,3+i*6,1858,i,null,'sit',true,0x2f4a6b);k.pop();k.pop()
 }
 for(let i=0;i<34;i++){const s=i%2?1:-1;k.push(-42+i*2.6,0,s*(5+i%3*.8),s*PI/2);person(k,200+i,1858,i,null,'stand');k.pop()}
 k.pop()
}

// Nogai huts within a mile of the town, a falcon or an eagle beside each one, and cattle
// treading out millet around a stake (Olearius, 1663, pp. 373, 383). The spot is ours.
export const nogai=[1500,700]
function perch(k,x,z,yaw,eagle){
 const s=eagle?1.35:1,back=eagle?0x4d3626:0x5c6872
 k.push(x,0,z,yaw)
 k.box(0,.75,0,.09,1.5,.09,plank);k.box(0,1.5,0,.1,.09,.8,plank)
 k.egg(0,1.5+.26*s,0,.24*s,.5*s,.24*s,back,-.18);k.egg(.07*s,1.5+.25*s,0,.17*s,.38*s,.19*s,0xe5d9bd,-.18)
 k.egg(.06*s,1.5+.55*s,0,.19*s,.18*s,.17*s,back);k.box(.17*s,1.5+.54*s,0,.09,.05,.05,0xe0ac3c)
 k.box(-.13*s,1.5+.01*s,0,.07,.3*s,.12*s,back,-.35)
 k.pop()
}
export function nogaiCamp(k,year){
 if(year!==1636)return
 k.push(nogai[0],0,nogai[1])
 for(let i=0;i<9;i++){
  const a=i*.7-.4,r=15+(i%3)*8,x=r*cos(a),z=r*sin(a)
  tent(k,x,z,PI-a,i);perch(k,x-3.4*cos(a-.25),z-3.4*sin(a-.25),PI-a,i%4===2)
 }
 k.box(0,.8,0,.14,1.6,.14,plank);k.part('c',0,.03,0,8.4,.06,8.4,0xcdb068)
 for(let i=0;i<3;i++){k.push(3*cos(i*.55),0,3*sin(i*.55),-i*.55-PI/2);animal(k,i,'horse',i);k.pop()}
 for(let i=0;i<4;i++){k.push(-5.5-.9*i,0,3.4+1.1*(i%2),.3*i-.6);person(k,40+i*4,1636,i,null,'stand');k.pop()}
 k.pop()
}
