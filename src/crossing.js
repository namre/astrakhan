// What stands round the bend of turn.js: the pavilion, the stalls, two lorries, the masts.
// Forms by eye from https://pastvu.com/p/671581, places from the same picture, see turn.js.
import {Solid} from './temples'
import {beam} from './childhood'
import {turn,lorries} from './turn'
const {PI,sin,cos}=Math
const white=0xf0ece0,iron=0x4a5052,tin=0xb4b7b4,wood=0x7d6a55,dark=0x2c2f30,glass=0x30434c,green=0x5e7460,grey=0x8d9290
// u runs east, v south.
function pavilion(s,u,v){
 // The front with a leaning canopy looks at the rails, a row of script letters on the roof
 // cannot be read on the picture and is left out.
 s.box(u-5,v,0,10,9,2.9,white,tin);s.quad([u-.2,3.5,v-5],[u-.2,3.5,v+5],[u+1.5,3,v+5],[u+1.5,3,v-5],0x55504a);s.quad([u-10.4,2.95,v-5],[u-10.4,2.95,v+5],[u-.2,3.5,v+5],[u-.2,3.5,v-5],tin)
 s.quad([u+1.5,3,v-5],[u+1.5,3,v+5],[u+1.5,2.8,v+5],[u+1.5,2.8,v-5],white)
 for(const o of [-5,5])s.tri([u-10.4,2.95,v+o],[u-.2,3.5,v+o],[u-.2,2.9,v+o],0x55504a)
 for(let i=0;i<=8;i++)s.box(u+.03,v-4.5+i*1.125,0,.06,.07,2.9,0xc6c1b4)
 s.pane(u+.02,v-.2,.05,0,1,2.3,'',.1,dark,grey)
 for(const [o,k] of [[-3.4,0xa8362f],[-2.2,0x4d7180],[1.6,0x4d7180],[3,0xa8362f]])s.box(u+.06,v+o,1.1,.05,.7,.7,k)
 for(let i=0;i<=8;i++)s.box(u-9.6+i*1.15,v+4.53,0,.07,.06,2.9,0xc6c1b4);for(const o of [-6.4,-7.5])s.pane(u+o,v+4.52,2.2,PI/2,.9,.5,'',.05,glass,white);s.pane(u-9.2,v+4.52,.05,PI/2,.9,2.1,'',.05,grey)
}
function stall(s,u,v){
 // Boarded stalls under gables of corrugated sheet.
 for(const [o,l,h] of [[0,7,2.5],[-4.4,4,2.1]]){
  s.box(u+o,v,0,3.6,l,h,wood);s.roof(u+o,v,l+1.2,4.6,h,1.1,tin,0,0,tin,true)
  for(const e of [-1,1])s.tri([u+o-1.8,h,v+e*l/2],[u+o+1.8,h,v+e*l/2],[u+o,h+1,v+e*l/2],dark)
  for(let i=0;i<7;i++)s.box(u+o-1.5+i*.5,v+l/2+.04,.9,.06,.05,h-.9,white)
 }
}
// A lorry of Gorky, nose to +u: c is its place, a its turn to the south, load the body.
function lorry(s,x,z,a,van){
 const C=cos(a),S=sin(a),P=(u,y,v)=>[x+u*C-v*S,y,z+u*S+v*C]
 const block=(u,U,w,y,Y,k,top=k,nose=0)=>{const a=[[u,-w],[U,-w],[U,w],[u,w]],t=[[u,-w],[U-nose,-w],[U-nose,w],[u,w]];for(let i=0;i<4;i++){const j=(i+1)%4;s.quad(P(a[i][0],y,a[i][1]),P(a[j][0],y,a[j][1]),P(t[j][0],Y,t[j][1]),P(t[i][0],Y,t[i][1]),k)}s.quad(...t.map(([u,v])=>P(u,Y,v)),top)}
 const cab=van?0xa9c0b8:0x7f8a72
 block(-3.4,3,.45,.55,.85,dark);block(.3,1.7,1,.85,1.6,cab);block(.35,1.65,.93,1.6,2.15,glass,cab,.35);block(.3,1.35,.97,2.15,2.25,cab);block(1.7,3,.72,.85,1.55,cab,cab,.15);block(3,3.12,1,.6,.8,white)
 for(const e of [-1,1]){block(2,2.9,1.02,.95,1.05,cab);const c=[3.02,1.15,e*.6];s.quad(P(c[0],c[1]-.12,c[2]-.12),P(c[0],c[1]-.12,c[2]+.12),P(c[0],c[1]+.12,c[2]+.12),P(c[0],c[1]+.12,c[2]-.12),0xf6ecc9)}
 if(van){block(-3.5,.1,1.12,.95,1.75,green);block(-3.5,.1,1.12,1.75,2.7,white);block(-3.4,0,.85,2.7,2.95,white);for(const e of [-1,1])for(const u of [-2.8,-1.8,-.8])s.quad(P(u-.25,2,e*1.14),P(u+.25,2,e*1.14),P(u+.25,2.4,e*1.14),P(u-.25,2.4,e*1.14),glass)}
 else{block(-3.5,.1,1.1,1,1.15,wood);for(const e of [-1,1])s.quad(P(-3.5,1.1,e*1.1),P(.1,1.1,e*1.1),P(.1,1.75,e*1.1),P(-3.5,1.75,e*1.1),0x8a7863);for(const u of [-3.5,.1])s.quad(P(u,1.1,-1.1),P(u,1.1,1.1),P(u,1.75,1.1),P(u,1.75,-1.1),0x8a7863);for(let i=0;i<9;i++)block(-3.3+i%3*1.1,-2.4+i%3*1.1,1,1.15,1.6+i*5%4*.16,0xd8d3c6)}
 for(const u of [2.35,-2.3])for(const e of [-1,1])for(let i=0;i<10;i++){const f=(j,v)=>P(u+.45*cos(j*PI/5),.45+.45*sin(j*PI/5),e*v);s.tri(P(u,.45,e*1.06),f(i,1.06),f(i+1,1.06),dark);s.quad(f(i,.8),f(i+1,.8),f(i+1,1.06),f(i,1.06),dark)}
}
function crossing(){
 const s=new Solid(turn.x,turn.z),at=(x,z)=>[x-turn.x,z-turn.z]
 pavilion(s,...at(1399,-1356.5));stall(s,...at(1402,-1334))
 lorries.forEach(([x,z,a],i)=>lorry(s,...at(x,z),a,!i))
 // A concrete mast inside the bend, telegraph poles behind it.
 for(const [x,z,h,r] of [[1434,-1325,9.5,.17],[1408,-1347,8,.12],[1411,-1366,8,.12],[1395,-1330,8,.12]])s.lathe(...at(x,z),[[0,r*1.3],[h,r*.8],[h,0]],h>9?0xc9c4b8:0x6b5440,7)
 const masts=[[1395,-1330],[1408,-1347],[1411,-1366]].map(a=>at(...a));for(let i=1;i<3;i++)for(const y of [7.4,7.8]){const [a,b]=[masts[i-1],masts[i]],m=[(a[0]+b[0])/2,y-.4,(a[1]+b[1])/2];beam(s,[a[0],y,a[1]],m,.03,iron);beam(s,m,[b[0],y,b[1]],.03,iron)}
 return s
}
export const turnGrounds=[{id:'turn75',from:turn.from,to:turn.to,x:turn.x,z:turn.z,make:crossing}]
