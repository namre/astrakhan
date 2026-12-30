import {PI,cream,gold,black,leather,sides} from './kit'
export function wheel(k,x,y,z,r,spin,spokes=false){
 const side=z<0?-1:1
 k.push(x,y,z,0,1,-spin)
 if(spokes){
  k.part('ring',0,0,0,r*2,r*2,1,leather)
  for(let i=0;i<6;i++)k.box(0,0,0,r*1.83,.038,.045,0x985732,i*PI/6)
 }else{
  k.part('c',0,0,0,r*2,.213,r*2,0x24252b,0,0,PI/2)
  k.part('c',0,0,.108*side,r*1.29,.032,r*1.29,0xb7b8ad,0,0,PI/2)
  k.box(0,0,.129*side,r*.96,.058,.018,0x545353)
 }
 k.egg(0,0,.137*side,.174,.174,.09,spokes?gold:0x88847b);k.pop()
}
const paint=[0xd5cfb4,0xa8412a,0x35596b,0xe7a729,0x527a71,0xeddfc9,0x563946,0x8db7bb,0x3e4351]
const glass=0x2d4550
export function car(k,id,year,dist,bus=false){
 const early=year<1940,modern=year>1999,c=early?0x304438:paint[id%paint.length]
 if(bus){
  k.shade(0,0,7.45,2.71)
  k.part('r',0,1.615,0,7.23,2.494,2.212,modern?0x41929a:0xdfa039)
  k.box(0,1.938,0,7.208,1.118,2.24,glass)
  for(let i=-3;i<=3;i++)k.box(i,1.971,0,.094,1.167,2.27,cream)
  k.part('r',0,2.717,0,7.18,.324,2.28,cream)
  for(let s of sides){
   for(let x of [-2.26,2.3])wheel(k,x,.441,s*1.103,.44,dist/.44)
   k.part('lit',3.615,.864,.74*s,.05,.22,.35,cream)
   k.box(0,1.239,1.105*s,7.1,.103,.071,cream)
  }
  return
 }
 k.shade(0,0,4.811,2.02)
 k.part('r',0,.729,0,4.432,.775,1.811,c)
 k.part('r',-.196,1.271,0,2.54,.794,1.678,c)
 k.part('r',-.209,1.35,0,2.408,.515,1.714,glass)
 k.part('r',-.194,1.627,0,2.389,.137,1.652,c)
 if(early){
  k.box(1.509,1.056,0,1.26,.741,1.242,c);k.box(2.132,.987,0,.088,.824,1.088,0x161b22)
  k.part('c',-2.186,.961,0,.795,.236,.795,black,PI/2)
  k.box(-.223,1.667,0,2.604,.13,1.788,black)
 }
 for(let s of sides){
  k.box(-.271,1.323,.867*s,.095,.621,.038,c)
  k.box(.838,1.259,.986*s,.184,.128,.234,c)
  if(!modern)k.box(-.03,.86,.906*s,4.115,.046,.026,cream)
  for(let a of sides){
   let X=a*1.385
   wheel(k,X,.367,.851*s,.365,dist/.365)
   if(early)k.part('r',X,.8,.813*s,1.24,.132,.467,black)
  }
  k.part('lit',2.219,.862,.608*s,.045,.19,modern?.463:.262,cream)
  k.part('lit',-2.22,.851,.606*s,.046,.161,.368,0xfa5738)
 }
 for(let x of [-2.17,2.17])k.box(x,.512,0,.213,.096,1.797,modern?black:0xd9d3be)
 k.box(2.219,.821,0,.052,.281,.756,glass);k.box(2.251,.613,0,.046,.143,.402,cream)
}
