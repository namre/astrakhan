// The wooden arch at the landward end of the gallery of pier no. 17, after the postcard
// https://commons.wikimedia.org/wiki/File:Астрахань_Триумфальная_арка_в_порту.jpg
// Proportions are read off it with the people as the scale, the colours are assumed.
import {PI,sin,cos} from './figures'
const timber=0xa9784d,dark=0x6d4630,pale=0xe6d2a8,roof=0x7d5a45
const R=3.7,spring=5.2
function tower(k,x){
 for(const a of [-1,1])for(const b of [-1.1,1.1]){
  k.box(x+a*1.55,.45,b,.75,.9,.75,dark);k.part('c',x+a*1.55,2.5,b,.4,3.3,.4,timber)
  k.part('c',x+a*1.55,6.25,b,.32,2.5,.32,timber)
 }
 k.box(x,4.45,0,4.3,.6,3.1,timber);k.box(x,4.85,0,4.7,.2,3.5,dark)
 k.box(x,7.7,0,4.3,.4,3.1,timber);k.box(x,8,0,4.9,.22,3.7,dark)
 for(const b of [-1.2,1.2])for(let i=0;i<5;i++){const t=PI*(i+.5)/5;k.box(x+1.05*cos(t),5+1.05*sin(t),b,.72,.24,.24,pale,t+PI/2)}
}
export function archway(k,z){
 // The covered gallery runs from the bank to the arch.
 const from=5,len=z-from-2
 for(let i=0;i<=6;i++)for(const s of [-2.6,2.6])k.box(s,1.6,from+len*i/6,.22,3.2,.22,timber)
 k.box(0,3.3,from+len/2,6,.2,len+1,roof);k.box(0,3.5,from+len/2,3,.25,len+1,roof)
 k.push(0,0,z)
 tower(k,-R-2.2);tower(k,R+2.2)
 for(const b of [-1.2,0,1.2])for(let i=0;i<11;i++){
  const t=PI*(i+.5)/11
  k.box(R*cos(t),spring+R*sin(t),b,1.12,.42,b?.4:2.1,b?pale:timber,t+PI/2)
 }
 for(const s of [-1,1]){
  for(const b of [-1.3,1.3]){
   k.rod([s*5.6,9,b],[0,12,b],.34,dark);k.rod([s*4.4,8,b],[s*4.4,9.7,b],.3,timber)
   for(let i=1;i<5;i++)k.box(s*i*1.12,12-.6*i-.45,b,.3,.62,.1,pale)
  }
  k.box(s*3,10.75,0,6.7,.16,4,roof,-s*.49)
 }
 k.box(0,9.5,0,8.6,.26,.26,timber)
 k.part('ring',0,13.3,0,1.3,1.3,1.3,pale);k.rod([0,12,0],[0,14.5,0],.16,dark)
 k.pop()
}
