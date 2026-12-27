// Cross sections of the same canal. Structures are illustrative, not measured elevations.
import {sin,cos,PI,TAU,hash,ease,mod} from './figures'
import {tree,house,bridge,wood,umber,coal,gold,green,ivory,sides} from './architecture'
export const hydro=['drain','canalwork','canal','promenade','water']
const soil=0xbd9667
export function hydroSet(k,id){
 const pump=id==='water',early=id==='drain',work=id==='canalwork',walk=id==='promenade'
 const edge=early?-6:-14
 k.box(0,-1.28,-9,180,1.48,99,early?0x817649:work?0x66928b:0x42939c)
 k.box(0,-.62,26,180,1.23,54,soil)
 k.box(0,-.62,edge-(pump?68:34),180,1.23,68,soil)
 if(pump){
  for(let i=0;i<5;i++)house(k,i*11-2,-54,0,6,'low',5)
  house(k,10,-5,.09,6,'plain',2)
  // Pump cylinder, bolted flanges, guide bars and delivery pipe.
  k.box(-.566,.174,.65,4.62,.348,1.55,0x8e7460)
  for(let s of sides){
   k.rod([.77+s*.57,.32,.6],[.77,1.53,.6],.213,green)
   k.box(-.787,1.294+s*.303,.99,1.337,.11,.147,coal)
  }
  k.part('c',-2.044,1.289,.989,1.116,1.363,1.116,green,PI/2)
  k.box(-2.044,.58,.989,1.46,.513,.99,coal)
  for(let i of [-2.739,-2.579,-1.536,-1.359]){
   k.part('c',i,1.289,.989,1.202,.072,1.202,gold,PI/2)
   for(let j=0;j<12;j++)k.part('c',i,1.289+.532*cos(j*PI/6),.989+.532*sin(j*PI/6),.084,.126,.084,coal,PI/2)
  }
  for(let [a,b] of [[[-2.18,1.29,.99],[-2.18,1.29,-2]],[[-2.18,1.29,-2],[-2.18,-1,-2]],[[-2.33,1.29,.99],[-2.33,2.36,.99]],[[-2.33,2.36,.99],[-4.06,2.36,.99]],[[-4.06,2.36,.99],[-4.06,.1,.99]]]){
   k.rod(a,b,.31,coal);k.egg(...a,.399,.399,.399,green)
  }
  for(let i of [1.91,2.18])k.part('c',-2.33,i,.99,.424,.104,.424,gold)
  k.part('c',-2.18,1.18,-1,.38,.112,.38,gold,0,0,PI/2)
  k.box(-5.1,.289,1,3.2,.562,1.4,0x907b6b)
  return
 }
 for(let j=-4;j<=4;j++)house(k,j*12+1,edge-11-hash(j)*4,0,5,j%2?'low':'plain',j+4,early?.6:.94)
 for(let side of [0,1]){
  k.push(0,0,side?edge:-1,side?PI:0)
  if(early||work){
   for(let i=0;i<110;i++){
    let x=hash(i+side*4)*51-26,z=hash(i*4)
    k.part('l',x,-.292,z-.283,.59+hash(i)*.81,.526+hash(4+i)*.649,.834,i%3?soil:0xa27a4e)
    if(early||x<-6)for(let j=0;j<5;j++){
     let X=x+hash(j)*.74,Z=-hash(i)*1.15,H=.122+hash(i+j)*.991
     k.rod([X,-.548,Z],[X-.27*hash(i+j),H,Z],.039,j%3?0x91803d:0xc9a15c)
     if(j===1)k.part('c',X-.23*hash(i+j),H,Z,.066,.247,.066,0x794320)
    }
   }
  }
  if(!early){
   for(let i=-29;i<=29;i++){
    if(work&&i>-1)continue
    k.part('c',i*1.521,-.32,-.061,.232,1.357,.232,umber)
    k.part('c',i*1.521,.358,-.061,.213,.032,.213,0xd6a474)
    for(let j=0;j<4;j++)k.box(i*1.521,-.103-j*.177,.057,1.519,.17,.118,j%2?0x935932:0xb4804d)
    if(walk){
     for(let j=0;j<6;j++)k.box(i*1.521+j*.2534,.012,1.629,.245,.101,3.188,[0xb68557,0xbf9160,0xa9764a][j%3])
     if(i%4===0&&(side||i<=-1||i>=9))tree(k,i*1.521,3.94,5.18+hash(i)*1.98)
    }
   }
  }
  k.pop()
 }
 if(!early&&!work){
  k.push(-9.32,-1.018,-7.54,PI/2,.531);bridge(k,0,0);k.pop()
 }
 if(work)for(let i=0;i<8;i++)k.part('c',4,.158+Math.floor(i/3)*.293,1.377+(i%3)*.324,.319,3.62,.321,wood,PI/2)
}
export function hydroAction(k,id,t,actor,boat){
 const early=id==='drain',work=id==='canalwork',walk=id==='promenade'
 for(let i=0;i<135;i++){
  const x=hash(i)*48-24,z=-1.133-hash(i+94)*(early?4.8:id==='water'?38:12.6)
  k.box(x+.3*cos(i+t),-.51+.022*sin(t*1.8+i),z,.24+hash(i+41)*1.25,.018,.07,i%4&& !early?0x81bdbc:0xe2c895)
 }
 if(id==='water'){
  const a=3.11*Math.max(0,t-1.7)*ease(1.7,4,t)
  k.push(.77,1.535,1.23,0,1,a)
  k.part('ring',0,0,0,2.34,2.34,2.64,green)
  k.part('ring',0,0,.106,2.29,2.29,.944,coal)
  for(let j=0;j<8;j++)k.box(0,0,0,2.11,.048,.106,j%2?0x26564d:green,PI*j/8)
  k.part('c',0,0,0,.381,.67,.381,gold,0,0,PI/2)
  k.pop()
  let x=.77+.387*cos(a),h=1.535+.387*sin(a),p=x-Math.sqrt(1.49**2-(h-1.289)**2)
  k.rod([p,1.289,1.504],[x,h,1.504],.131,0xc99759)
  k.rod([p,1.289,1.504],[-1.83,1.289,1.504],.096,0xccc2a9)
  k.part('c',x,h,1.504,.208,.21,.208,gold,0,0,PI/2)
  actor(5,2.586,0,.683,PI,t<3?'work':'')
  actor(11,-3.184,0,1.968,.352,'trade')
  boat(k,-14+1.146*t,-16,1.39,t,true)
  return
 }
 if(early||work){
  for(let i=0;i<4;i++){
   let x=2.26-2.832*i,z=-.518+(i%2)*.23,a=t*2.687+i*2
   actor(6+i*3,x,0,z,1.11,'work')
   let end=[x+.371,.23+.243*sin(a),z-.654+.23*cos(a)]
   k.rod([x+.076,1.328,z-.094],end,.059,wood)
   k.box(...end,.267,.366,.066,coal,.06,-.39,-.58)
   if(i%2===1)actor(5+i,x,0,early?-6.813:-14.859,-1.801,'work')
  }
  actor(9,-8+t*.81,0,1.72,0,'carry',t*.81)
 }else{
  let x=-6+.69*t
  boat(k,x,-5.6,.855,t,false)
  actor(6,x,-.042,-5.6,PI,'row')
  for(let s of sides)k.rod([x,1.05,-5.6],[x+.93*sin(t*2.7),-.456-.206*cos(t*2.7),-5.6+s*2.126],.075,wood)
  const Y=walk?.066:0
  for(let i=0;i<(walk?6:2);i++){
   let f=t*(.924+.125*hash(i))
   actor(i+3,(mod(4*i+f+3,25)-12)*(i%2?1:-1),Y,(i%2?1.424:-.162),i%2?0:PI,'',f)
  }
  actor(5,-1.501,Y,-14.81,-.42,'trade');actor(9,-.111,Y,-14.38,2.794,'trade')
 }
}
