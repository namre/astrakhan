// People on the ice of the winter stories, shown from the opening of such a story to the next story or year.
// That they skated and rode here is recorded, their number and places are ours.
import {PI,sin,cos,person} from './figures'
const steel=0x7d8a92,wood=0xa9774a,trousers=0x33363f
function chunki(k,x,z,yaw,coat,hat,i){
 k.push(x,0,z,yaw)
 k.box(0,.3,0,1.1,.08,.6,wood);for(const s of [-1,1])k.box(0,.13,s*.2,1.1,.26,.04,steel)
 k.box(.02,.46,0,.7,.24,.42,trousers)
 k.egg(.1,.88,0,.44,.78,.5,coat,-.3);k.egg(.3,1.36,0,.28,.32,.28,0xe0a987);k.egg(.26,1.46,0,.34,.24,.35,hat)
 for(const s of [-1,1]){const r=i%2?.45:-.15;k.rod([.2,1.05,s*.26],[.35-r*.4,.72,s*.5],.13,coat);k.rod([.35-r*.4,.85,s*.5],[-r,.02,s*.62],.045,steel)}
 k.pop()
}
const coats=[0x2f5f8a,0xa23b32,0x4f6b45,0x6a4a78,0x8a6a34],hats=[0x5a3b28,0x2d2a2c,0x7a5a3a]
// Above the water, below the bridges.
export const ICE=.16,CANAL=.263
export const winters={
 chunki:{at:[100,590],people(k){
  // The race goes along the canal, which bends little here.
  k.push(0,0,0,CANAL)
  for(let i=0;i<4;i++)chunki(k,3-i*2.6,[-2.4,.9,-.6,2.6][i],.05*sin(i*4),coats[i],hats[i%3],i)
  for(let i=0;i<5;i++)chunki(k,-22-i*4,3*sin(i*2.3),.2*sin(i),coats[(i+2)%5],hats[i%3],i+1)
  for(let i=0;i<4;i++){k.push(14+i*3.1,0,i%2?4.6:-4.6,i);person(k,320+i*3,1975,i,null,'stand',true,coats[i]);k.pop()}
  k.pop()
 }},
 skates:{at:[-588,436],people(k){
  for(let i=0;i<34;i++){
   const a=i*2.4,r=.25+.7*(i*7%34)/34,x=48*r*cos(a),z=30*r*sin(a)
   k.push(x,.12,z,-a-PI/2,i%6===5?.62:1);person(k,400+i,1958,i*.6,null,i%4?'':'stand',true,coats[i%5])
   for(const s of [-1,1])k.box(.04,-.08,s*.1,.42,.07,.03,steel);k.pop()
  }
 }}
}
