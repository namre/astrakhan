// Mosques and churches of the Tatar quarter, St Vladimir and the crossings of
// the Varvatsi canal. Shapes by year are named in dated.js. Lengths in metres.
import * as T from 'three'
import earcut from 'earcut'
import {temples,formOf,crossingsAt} from './dated'
import {overRoad,crossingRise} from './bridges'
import {lostAt,summerTheatre} from './leisure'
import {footprint} from './layers'
import {shrines} from './shrines20'
import {survivors} from './survivors'
import {stationsAt,circus,hotel,fireHouse} from './landmarks20'
import {communal,institute,club,cinemasAt} from './soviet20'
import {childhoodAt} from './childhood'
const {PI,sin,cos,hypot,atan2}=Math
// Levels by drawing or photo and how each is known. stated: printed in a source
// or on a drawing. scaled: measured off a drawing with printed levels. estimate:
// by eye from photos, ±20 %. `ground` is the level of the yard on that drawing.
// Everything else in the builders below is an estimate as well.
export const sizes={
 // Section and facade of the 2001 project. The inner crown of 13.20 is not visible.
 523:{ground:-.25,source:'https://jarkanon.ru/whitemosque',
  stated:{balcony:16.46,cornice:20.46,cupola:22.71,lantern:25.35},
  scaled:{eaves:6.9,ridge:9.7,base:7.1,cube:11.1,spring:12,shell:17.5,finial:23.4,crescent:28.5}},
 // Facades and section on the site of the project. Levels read at full size.
 526:{ground:-1.8,source:'https://jarkanon.ru/kriuschinskayamosque',
  stated:{cornice:7.32,apse:5.14,apseTop:6.64,balcony:17.38,shaft:23.86,finial:17,crescent:30.72}},
 // 23.5 sazhen in all. The diameter of the main dome is 12 m.
 4031:{ground:0,source:'https://sobory.ru/article/?object=02861',stated:{cross:50.1},
  estimate:{body:10,exedra:21,shell:25.6,mass:30.5,drum:37.3,dome:44,bells:34}},
 524:{ground:0,estimate:{eaves:6,drum:12.5,dome:16.8,cross:24,tower:22}},
 528:{ground:0,estimate:{eaves:7.3,balcony:13,shaft:18.5,finial:23}},
 525:{ground:0,estimate:{eaves:7.5,dome:12.4,stage:13,balcony:18,shaft:23,cap:26.5}},
 4251:{ground:0,estimate:{cornice:9.5,dome:15,turret:15.5}},
 23931:{ground:0,estimate:{eaves:6.4,quad:12.6,belfry:16,caps:18.5,tent:23.4,cross:27.6}},
 4634:{ground:0,estimate:{eaves:5.6,drum:11.6,dome:15,cross:18}},
 24068:{ground:0,estimate:{plinth:6,eaves:6.1,ridge:10.9,brick:18,chamber:24.4,roof:27.2,spire:32.6}},
 4413:{ground:0,estimate:{terrace:1.7,cornice:7.2,lantern:11.4}},
 3093:{ground:-3.6,estimate:{cornice:21,dome:29.6,tower:37}},
 3083:{ground:0,estimate:{wall:8.2,dome:18,lantern:20.2}},12:{ground:0,estimate:{base:4.4,storey:3.15,top:26.45}},23171:{ground:0,estimate:{eaves:6.4,base:10.1,gallery:16.2,cap:19.7}},
 1480:{ground:0,estimate:{shops:4.4,storey:3.35,edge:21.15,stairs:24.2}},156:{ground:0,estimate:{storey:3.5,eaves:15,lookout:20.2}},17167:{ground:0,estimate:{eaves:11.8,front:14.5}},
 4598:{ground:0,estimate:{eaves:9,ridge:11.5,belfry:21.5,spire:32,flats:13.5}}
}
const white=0xf1eee4,trim=0xfaf7ee,glass=0x2d3b45,gold=0xf0bb45,brick=0xb25a41,leaf=0x2f7d57,steel=0x9ea6a8,slate=0x3e4346,opal=0x2f5f78,wood=0x8a6241
const cache=new Map(),rgb=k=>cache.get(k)||(cache.set(k,new T.Color(k).toArray()),cache.get(k))
const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true})
material.shadowSide=T.DoubleSide
// One building in its own frame: u along the axis, v across, y up.
export class Solid{
 constructor(x,z,a=0,ground=0){this.p=[];this.c=[];this.x=x;this.z=z;this.cos=cos(a);this.sin=sin(a);this.ground=ground}
 at([u,y,v]){return [this.x+u*this.cos-v*this.sin,y-this.ground,this.z+u*this.sin+v*this.cos]}
 tri(a,b,c,k){
  const {x,z,cos:C,sin:S,ground:g}=this,[r,G,B]=rgb(k)
  this.p.push(x+a[0]*C-a[2]*S,a[1]-g,z+a[0]*S+a[2]*C,x+b[0]*C-b[2]*S,b[1]-g,z+b[0]*S+b[2]*C,x+c[0]*C-c[2]*S,c[1]-g,z+c[0]*S+c[2]*C)
  this.c.push(r,G,B,r,G,B,r,G,B)
 }
 quad(a,b,c,d,k){this.tri(a,b,c,k);this.tri(a,c,d,k)}
 box(u,v,y,w,d,h,k,top=k){
  const [a,b,c,e]=[u-w/2,u+w/2,v-d/2,v+d/2],r=[[a,c],[b,c],[b,e],[a,e]]
  r.forEach(([x,z],i)=>{const [X,Z]=r[(i+1)%4];this.quad([x,y,z],[X,y,Z],[X,y+h,Z],[x,y+h,z],k)})
  this.quad(...r.map(([x,z])=>[x,y+h,z]),top)
 }
 // The contour of the map itself, extruded.
 local(a){return a.flatMap((x,i)=>i%2?[]:[[(x-this.x)*this.cos+(a[i+1]-this.z)*this.sin,(a[i+1]-this.z)*this.cos-(x-this.x)*this.sin]])}
 outline(a,y,h,k,top){
  const path=this.local(a)
  path.forEach(([u,v],i)=>{const [U,V]=path[(i+1)%path.length];this.quad([u,y,v],[U,y,V],[U,y+h,V],[u,y+h,v],k)})
  if(top){const t=earcut(path.flat());for(let i=0;i<t.length;i+=3)this.tri(...[0,1,2].map(j=>[path[t[i+j]][0],y+h,path[t[i+j]][1]]),top)}
 }
 // Rings of [height, radius, colour]. A part of a turn makes an apse.
 lathe(u,v,points,k,n=16,from=0,turn=2*PI){
  let old
  const m=turn<6.28?n:n-1
  for(const [y,r,color] of points){
   const ring=Array.from({length:m+1},(_,i)=>[u+r*cos(from+i*turn/n),y,v+r*sin(from+i*turn/n)])
   if(old)for(let i=0;i<n;i++){
    const j=(i+1)%ring.length
    if(r)this.tri(old[i],ring[j],ring[i],color||k)
    if(old.r)this.tri(old[i],old[j],ring[j],color||k)
   }
   old=ring;old.r=r
  }
 }
 dome(u,v,y,r,h,k,n=16,from,turn,top=0){
  this.lathe(u,v,Array.from({length:6},(_,i)=>[y+h*sin(i*PI/10),i===5?top:Math.max(top,r*cos(i*PI/10))]),k,n,from,turn)
 }
 // Ridge along u (or v), its ends drawn in by i0 and i1. 0 leaves a gable.
 roof(u,v,len,d,y,h,k,i0=0,i1=0,end=k,across=false){
  const p=(a,b,c)=>across?[u+c,b,v+a]:[u+a,b,v+c],l=len/2,q=d/2
  const [A,B]=[p(i0-l,y+h,0),p(l-i1,y+h,0)]
  for(const s of [-q,q])this.quad(p(-l,y,s),p(l,y,s),B,A,k)
  this.tri(p(-l,y,-q),p(-l,y,q),A,i0?k:end);this.tri(p(l,y,-q),p(l,y,q),B,i1?k:end)
 }
 vault(u,v,len,y,r,k,end,across=false){
  const p=(a,b,c)=>across?[u+c,b,v+a]:[u+a,b,v+c],n=10,f=i=>[y+r*sin(i*PI/n),r*cos(i*PI/n)]
  for(let i=0;i<n;i++){
   this.quad(p(-len/2,...f(i)),p(len/2,...f(i)),p(len/2,...f(i+1)),p(-len/2,...f(i+1)),k)
   for(const s of [-1,1])this.tri(p(s*len/2,y,0),p(s*len/2,...f(i)),p(s*len/2,...f(i+1)),end)
  }
 }
 // An opening on the wall that faces the angle t, with an optional surround.
 pane(u,v,y,t,w,h,shape='r',border=0,k=glass,edge=trim){
  const r=w/2,up=(x,z)=>[[x,z],[-x,z]]
  let side
  if(shape==='r')side=[90,60,30,0].map(a=>[r*cos(a*PI/180),h-r+r*sin(a*PI/180)])
  if(shape==='f')side=[90,67,45,22,0].map(a=>[r*cos(a*PI/180),h*sin(a*PI/180)])
  if(shape==='o')side=[90,54,18,-18,-54,-90].map(a=>[r*cos(a*PI/180),r+r*sin(a*PI/180)])
  if(shape==='g')side=[60,40,20,0].map(a=>[w*cos(a*PI/180)-r,h-.866*w+w*sin(a*PI/180)])
  if(shape==='k')side=[[0,h],[.07*w,h-.17*w],[.3*w,h-.33*w],[.48*w,h-.55*w],[r,h-.85*w]]
  if(!shape)side=[[r,h]]
  if(shape!=='o'&&shape!=='f')side.push([r,0])
  const rim=[...side,...side.toReversed().map(([x,z])=>[-x,z])],mid=h/2
  const put=(gx,gy,off,color)=>{
   const f=([x,z])=>[u+cos(t)*off-sin(t)*x*gx,y+mid+(z-mid)*gy,v+sin(t)*off+cos(t)*x*gx]
   rim.forEach((a,i)=>{const b=rim[(i+1)%rim.length];if(a[0]!==b[0]||a[1]!==b[1])this.tri(f([0,mid]),f(a),f(b),color)})
  }
  if(border)put(1+2*border/w,1+2*border/h,.05,edge)
  put(1,1,.1,k)
 }
 row(u,v,y,t,n,step,...rest){for(let i=0;i<n;i++){const s=(i-(n-1)/2)*step;this.pane(u-sin(t)*s,v+cos(t)*s,y,t,...rest)}}
 // The same along side i of a contour.
 side(a,i,...rest){const path=this.local(a),[u,v]=path[i],[U,V]=path[(i+1)%path.length];this.row((u+U)/2,(v+V)/2,rest[0],atan2(u-U,V-v),...rest.slice(1))}
 // Four openings on a round shaft, d from its axis.
 around(u,v,y,d,...rest){for(const t of four)this.pane(u+d*cos(t),v+d*sin(t),y,t,...rest)}
 // The same opening on every face of an n-sided drum.
 ring(u,v,y,r,n,from,...rest){for(let i=0;i<n;i++){const t=from+(i+.5)*2*PI/n,d=r*cos(PI/n);this.pane(u+d*cos(t),v+d*sin(t),y,t,...rest)}}
 rail(u,v,y,r,n,k,h=1,from=0){
  this.lathe(u,v,[[y-.35,r*.72],[y,r],[y,r*.5]],k,n,from)
  this.lathe(u,v,[[y+h-.12,r],[y+h,r]],k,n,from)
  for(let i=0;i<n*2;i++){
   const a=from+i*PI/n,q=r*(i%2?cos(PI/n):1),c=q*cos(a),s=q*sin(a),x=-.05*sin(a),z=.05*cos(a)
   this.quad([u+c-x,y,v+s-z],[u+c+x,y,v+s+z],[u+c+x,y+h,v+s+z],[u+c-x,y+h,v+s-z],k)
  }
 }
 cross(u,v,y,h){
  const w=h*.07
  this.box(u,v,y,w,w,h,gold);this.box(u,v,y+h*.62,w,h*.48,w,gold);this.box(u,v,y+h*.8,w,h*.24,w,gold)
 }
 // Spike, ball and an upright crescent whose horns end at the given level.
 crescent(u,v,y,top,r=.45){
  const h=top-2*r-y
  this.lathe(u,v,[[y,.16],[y+h*.3,.09],[y+h*.34,.3],[y+h*.46,.38],[y+h*.58,.3],[y+h*.62,.07],[y+h,.05]],gold,6)
  const f=(i,q)=>{const a=(-90+i*22)*PI/180;return [u,q?y+h+r*1.24+r*.78*sin(a):y+h+r+r*sin(a),v+(q?.78*cos(a):cos(a))*r]}
  for(let i=-6;i<6;i++)this.quad(f(i,0),f(i+1,0),f(i+1,1),f(i,1),gold)
  // The horns reach the level read on the drawing.
  for(const s of [-1,1])this.tri(f(6*s,0),f(6*s,1),[u,top,v+s*r*.55],gold)
 }
 mesh(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3))
  const mesh=new T.Mesh(g,material);mesh.castShadow=mesh.receiveShadow=true;return mesh
 }
}
const four=[0,PI/2,PI,-PI/2],L=i=>{const {stated,scaled,estimate}=sizes[i];return {...estimate,...scaled,...stated}}
// The frame starts at the north end: veranda, minaret, nave, cube hall, apse.
// The direction follows the contour, the drawings have no north arrow.
function whiteMosque(form){
 const s=new Solid(-42,787.6,1.438,sizes[523].ground),l=L(523),g=s.ground,full=form!=='cut',roof=form==='blue'?0x2b83ba:0x4d5356
 s.box(3.2,0,g,6.4,10.4,3.55-g,white);s.roof(3.4,0,6.8,11.2,3.55,1.7,roof,4.6)
 for(const t of [PI/2,-PI/2])s.row(3.2,sin(t)*5.2,.35,t,4,1.55,1.2,2.6,'r',.08,0x6b5b4a)
 s.row(0,0,.35,PI,5,1.9,1.4,2.6,'r',.08,0x6b5b4a)
 s.box(9.2,0,g,5.6,5.6,6.5-g,white);s.box(9.2,0,6.3,5.95,5.95,.25,trim)
 if(full){
  s.lathe(9.2,0,[[6.55,3.9],[l.base,2.6]],roof,4,PI/4)
  s.lathe(9.2,0,[[l.base,2.15],[8.5,2.15],[8.5,2]],white,16)
  s.lathe(9.2,0,[[8.5,2],[16,2],[16,2.14,trim],[l.balcony,2.14,trim],[l.balcony,2],[19.9,2],[20.1,2.15,trim],[l.cornice,2.6,trim]],white,16)
  s.around(9.2,0,10.4,1.97,1.35,2.7,'',.13,0x39434a);s.around(9.2,0,13.9,1.97,1.35,.7,'f',.1)
  s.around(9.2,0,l.balcony+.05,1.97,1.25,2.5,'',.13,0x39434a);s.around(9.2,0,19.15,2,1.9,.45,'g',0,trim)
  for(const y of [10.4,l.balcony+.05])s.around(9.2,0,y,2.03,1.35,.85,'',0,0xb99b62)
  s.lathe(9.2,0,[[l.cornice,2.6],[l.cornice+.35,1.92],[21.3,1.82],[21.9,1.5],[22.4,1],[l.cupola,.45]],roof,16)
  s.lathe(9.2,0,[[l.cupola,.45],[24.3,.45],[24.3,.8,roof],[24.8,.45,roof],[l.lantern,.1,roof]],white,8)
  s.crescent(9.2,0,l.lantern,l.crescent,.42)
 }else s.roof(9.2,0,6.2,6.2,6.55,1.1,roof,3.1,3.1)
 s.box(18.3,0,g,12.6,10,l.eaves-g,white);s.box(18.3,0,l.eaves-.35,12.6,10.4,.35,trim)
 s.roof(18.3,0,12.7,10.7,l.eaves,l.ridge-l.eaves,roof,3.4)
 for(const t of [PI/2,-PI/2]){
  s.row(18.3,sin(t)*5,.55,t,5,2.15,1,2.15,'',.1);s.row(18.3,sin(t)*5,4.2,t,5,2.15,1,1,'',.1)
 }
 s.box(30.05,0,g,10.9,10.9,10.5-g,white);s.box(30.05,0,10.4,11.6,11.6,l.cube-10.4,trim)
 for(const a of [-1,1])for(const b of [-1,1])s.box(30.05+a*5.05,b*5.05,g,1.15,1.15,10.4-g,trim)
 for(const t of four){
  const [u,v]=[30.05+5.45*cos(t),5.45*sin(t)]
  if(t!==PI)s.pane(u,v,6.75,t,5.3,2.65,'f',.22)
  if(Math.abs(sin(t))>.5){s.row(u,v,.55,t,3,2.1,1,2.15,'',.1);s.row(u,v,4.2,t,3,2.1,1,1,'',.1)}
 }
 s.lathe(30.05,0,[[l.cube,5.95],[11.55,5.5],[l.spring,5.45],[l.spring,5.3]],roof,8,PI/8)
 s.ring(30.05,0,11.62,5.5,8,PI/8,3,.32,'',0,form==='blue'?0xd9b45c:trim)
 s.dome(30.05,0,l.spring,5.3,l.shell-l.spring,roof,8,PI/8,2*PI,.6)
 s.lathe(30.05,0,[[l.shell,.62],[19.4,.62],[19.4,.95,roof],[20,.7,roof],[20.5,.15,roof]],white,8)
 s.ring(30.05,0,17.8,.66,8,0,.26,1.4,'r')
 s.crescent(30.05,0,20.5,l.finial,.35)
 if(full){
  s.lathe(35.4,0,[[g,2.7],[6.6,2.7],[6.6,2.95,trim],[7,2.95,trim]],white,10,-PI/2,PI)
  s.dome(35.4,0,7,2.95,1.9,roof,10,-PI/2,PI)
  for(const y of [.75,4.2])for(const t of [-.63,0,.63])s.pane(35.4+2.62*cos(t),2.62*sin(t),y,t,.8,y<1?1.9:1,'',.08)
 }
 return s
}
// Main dome above the centre, bells at the west end. Tiers by eye from photos,
// only the full height and the diameter of the dome are stated.
function vladimir(form,outline){
 const s=new Solid(-1153.5,1202.5,-.07),l=L(4031),wall=0xeee6d2,band=0xddd2b8,closed=form==='station',gate=0x7a4633
 const lower=closed?band:glass
 s.outline(outline,0,1.6,0xc9bda4);s.outline(outline,1.6,1.2,wall)
 for(let i=0;i<4;i++){s.outline(outline,2.8+1.75*i,.5,band);s.outline(outline,3.3+1.75*i,1.25,wall)}
 s.outline(outline,9.8,l.body-9.8,trim,leaf)
 // Cross arms below the half domes, with low roofs.
 s.box(0,0,l.body,21,30,2.6,wall);s.box(0,0,l.body,28,20,2.6,wall)
 s.roof(0,0,30.6,21.6,l.body+2.6,2.6,leaf,4,4,wall,true);s.roof(0,0,28.6,20.6,l.body+2.6,2.4,leaf,4,4)
 for(const t of four){
  const [u,v]=[7.6*cos(t),7.6*sin(t)]
  s.lathe(u,v,[[l.body+2,6.7],[14.5,6.7],[14.5,6.95,band],[15,6.95,band],[15,6.5],[19.8,6.5],[19.8,6.95,trim],[l.exedra,7,trim]],wall,10,t-PI/2,PI)
  s.dome(u,v,l.exedra,7,l.shell-l.exedra,leaf,10,t-PI/2,PI)
  for(let i=0;i<7;i++){const a=t+(i-3)*PI/10*1.02,d=6.42;s.pane(u+d*cos(a),v+d*sin(a),15.4,a,1.15,4,'r',.3,i%2?wall:glass)}
 }
 s.box(0,0,l.body,15.4,15.4,14.6,wall);s.box(0,0,24.3,15.8,15.8,.4,band)
 // Round gables on the four sides of the central mass.
 for(const across of [false,true]){s.vault(0,0,15.6,l.shell-2.2,6.6,leaf,wall,across);s.vault(0,0,15.75,l.shell-2.2,5.2,leaf,band,across)}
 s.box(0,0,24.6,13,13,3.6,wall);s.lathe(0,0,[[28.2,9.4],[l.mass,6.6]],leaf,4,PI/4)
 s.lathe(0,0,[[28.2,6.6],[l.mass,6.6],[l.mass,6.8,band],[31,6.8,band],[31,6.3],[36.2,6.3],[36.2,6.8,trim],[l.drum,6.8,trim],[l.drum,6]],wall,16)
 s.ring(0,0,31.5,6.35,16,0,1.15,4.4,'r',.32)
 s.dome(0,0,l.drum,6,l.dome-l.drum,leaf,16,0,2*PI,.7)
 s.lathe(0,0,[[l.dome,.7],[45.4,.6],[45.8,1],[46.5,.75],[47.1,.12]],leaf,8);s.cross(0,0,47,l.cross-47)
 // Bell tower over the west porch.
 const b=-20.4,c=1.6
 s.box(b+.6,c,l.body,11.4,13.4,4,wall);s.roof(b+.6,c,12,14,l.body+4,2.4,leaf,3,3,wall,true)
 s.vault(b-.1,c,12.8,l.body-.2,5.4,leaf,wall);s.vault(b-.1,c,13,l.body-.2,4.3,leaf,band)
 s.lathe(b,c,[[l.body+4,5],[17.8,5],[17.8,5.3,band],[18.3,5.3,band],[18.3,4.7],[24.8,4.7],[24.8,5.2,trim],[26,5.25,trim]],wall,8,PI/8)
 s.ring(b,c,18.9,4.75,8,PI/8,1.9,5.2,'r',.4)
 s.dome(b,c,26,5,4.2,leaf,8,PI/8,2*PI,.5);s.lathe(b,c,[[30.2,.5],[30.9,.4],[31.2,.7],[31.9,.1]],leaf,8);s.cross(b,c,31.8,l.bells-31.8)
 // Low roof over the altar apses.
 s.dome(13.5,-.5,l.body,8.6,3.6,leaf,10,-PI/2,PI)
 s.pane(-26.7,c,1.7,PI,3.6,5.6,'r',.5,closed?band:gate);s.pane(-26.75,c,7.7,PI,4.2,1.9,'f',.4)
 // Which lower openings were bricked up for the bus station is not known.
 for(const t of [PI/2,-PI/2]){
  s.side(outline,t>0?10:2,3.6,3,3.1,1.3,4,'r',.4,lower);s.side(outline,t>0?12:0,3.6,1,1,1.3,3.6,'r',.4,lower)
  s.row(0,sin(t)*15,l.body+.4,t,3,3.1,.9,1.9,'r',.25)
 }
 for(const i of [4,5,6,7,8])s.side(outline,i,3.6,1,1,1.2,3.6,'r',.35,lower)
 return s
}
function kirche(form,outline){
 const s=new Solid(817.5,663.2,-.119),l=L(4598)
 if(form==='flats'){
  const pale=0xd9ccb2,y=10.5
  s.outline(outline,0,.8,0xa39a8a);s.outline(outline,.8,y-.8,pale)
  for(const h of [3.9,7.1,y-.3])s.outline(outline,h,.22,0xeee6d6)
  s.roof(0,0,25.6,18.4,y,l.flats-y,0x8b8d8b,0,0,pale)
  for(const a of [-1,1]){
   s.box(-3,a*8.3,.8,6.4,2,9.4,pale);s.roof(-3,a*8,4,6.8,10.2,2.2,0x8b8d8b,0,0,pale,true)
   for(let f=0;f<3;f++){
    const h=1.4+3.2*f,t=a*PI/2
    s.row(-3,a*9.3,h,t,3,1.5,1,1.6,'',.1)
    for(const u of [-10,3,9.7])s.row(u,a*8.95,h,t,2,1.9,1.05,1.6,'',.1)
    s.row(a*12.55,0,h,a>0?0:PI,5,3.1,1.05,1.6,'',.1)
    if(f)for(const u of [-7.6,6.2]){s.box(u,a*9.2,h-.6,2.2,1.1,.12,0x8f8a80);s.box(u,a*9.7,h-.5,2.2,.06,.95,0xb9b3a6)}
   }
  }
  return s
 }
 const red=0x8c4436,tin=0xa9b0b1,lancet=0x2a2f33
 s.box(3,0,0,18.6,11,l.eaves,red);s.box(3,0,0,18.9,11.5,1,0x7a3a2e);s.box(3,0,l.eaves-.5,18.9,11.5,.5,0x7a3a2e)
 s.roof(3,0,19,11.9,l.eaves,l.ridge-l.eaves,tin,0,0,red)
 for(const t of [PI/2,-PI/2]){
  s.row(3.4,sin(t)*5.5,1.9,t,6,2.9,1.55,4.1,'g',.2,lancet,0xa35846)
  for(let i=0;i<7;i++){const u=3.4+(i-3)*2.9;s.box(u,sin(t)*5.95,0,.55,.9,5.6,red);s.box(u,sin(t)*5.95,5.6,.65,1.05,.3,trim);s.box(u,sin(t)*5.75,5.9,.5,.5,1.6,red)}
 }
 // Which end carried the tower is not recorded, west is likely.
 const a=-9.2
 s.box(a,0,0,6.4,6.4,12.2,red)
 for(const across of [false,true])s.roof(a,0,6.7,6.8,12.2,3.8,tin,0,0,red,across)
 for(const i of [-1,1])for(const j of [-1,1]){s.box(a+i*3.2,j*3.2,0,1,1,8.6,red);s.box(a+i*3.2,j*3.2,8.6,1.15,1.15,.3,trim);s.box(a+i*3.2,j*3.2,8.9,.8,.8,3.4,red)}
 s.pane(a-3.2,0,1,PI,1.9,4.2,'g',.3,0x4b3126,0xa35846);s.pane(a-3.2,0,6.9,PI,2.3,2.3,'o',.3,lancet,trim)
 for(const t of [PI/2,-PI/2])s.pane(a,sin(t)*3.2,6,t,1.2,4,'g',.2,lancet,0xa35846)
 for(const t of [PI,PI/2,-PI/2])for(const x of [0,1]){const k=[a+3.42*cos(t),3.42*sin(t)];x?s.pane(...k,13.1,t,.3,1.2,'',0,trim):s.pane(...k,13.55,t,1.1,.3,'',0,trim)}
 s.lathe(a,0,[[12.6,2.95],[15.9,2.95],[15.9,2.65],[20.7,2.65],[20.7,2.9],[l.belfry,3.05]],red,8,PI/8)
 s.ring(a,0,16.2,2.7,8,PI/8,.75,4.2,'g',.14,lancet,0xa35846)
 s.lathe(a,0,[[l.belfry,3.2],[l.belfry+1.4,2.5],[28.6,.55],[29.4,.16]],tin,8,PI/8)
 for(const t of four){const [u,v]=[a+2*cos(t),2*sin(t)];s.box(u,v,22.9,.9,.9,1.3,tin);s.lathe(u,v,[[24.2,.75],[25.6,0]],tin,4,PI/4);s.pane(u+.45*cos(t),v+.45*sin(t),23,t,.45,1.1,'g',0,lancet)}
 s.cross(a,0,29.3,l.spire-29.3)
 return s
}
function chrysostom(form,outline){
 const s=new Solid(-503.5,957.3,-.05),l=L(524),now=form==='tower',wall=now?0xd9a55c:0xe6e0d0,roof=now?0x3f8f68:0x4c5a52,cap=now?0x2f7142:0x3b4a44
 s.outline(outline,0,.8,now?0xa4704a:0xbdb6a6);s.outline(outline,.8,l.eaves-1.4,wall);s.outline(outline,l.eaves-.6,.6,trim)
 // Two crossing roofs, pediments to the north and south.
 s.roof(.8,-.3,35.6,12.8,l.eaves,2.9,roof,0,0,wall,true)
 s.roof(-3.4,.3,30.4,22.6,l.eaves,3,roof,9,9)
 for(const a of [-1,1]){
  const v=a>0?17.3:-17.8,t=a*PI/2,u=a>0?1.15:.4
  for(let i=0;i<4;i++)s.box(u+(i-1.5)*3.3,v,.8,.6,.35,4.6,trim)
  s.side(outline,a>0?8:2,1.3,3,3.3,1.5,3.4,'r',.18);s.pane(.8,a>0?17.55:-18.15,l.eaves+.55,t,2.7,1.2,'f',.15)
  s.box(.8,a>0?17.3:-17.9,l.eaves,12.8,.5,.3,trim)
 }
 for(const i of [0,10])s.side(outline,i,1.5,3,4,1.2,3,'r',.18)
 for(const i of [5,11])s.side(outline,i,1.5,4,4.4,1.2,3,'r',.18)
 s.lathe(0,0,[[l.eaves,5.5],[7.6,5.5],[7.6,5.3],[11.4,5.3],[11.4,5.75,trim],[l.drum,5.8,trim],[l.drum,4.6]],wall,8,PI/8)
 s.ring(0,0,8.1,5.35,8,PI/8,1.5,2.9,'r',.22)
 s.dome(0,0,l.drum,4.6,l.dome-l.drum,cap,16,0,2*PI,.95)
 s.lathe(0,0,[[l.dome,.95],[l.dome+1.7,.9],[l.dome+1.7,1.2,cap],[l.dome+2.5,.35,cap]],trim,8);s.ring(0,0,l.dome+.3,.97,8,0,.4,1.2,'r')
 s.lathe(0,0,[[19.2,.35],[19.6,.75],[20.1,.85],[20.7,.4],[21.2,.1]],cap,8);s.cross(0,0,21.1,l.cross-21.1)
 if(form==='bare')return s
 const u=-15.8,v=.6
 // The first two bell towers are documented, their shape is not: a plain shaft.
 if(form==='shaft'){s.box(u,v,0,4.6,4.6,15,wall);s.box(u,v,14.6,5,5,.4,trim);s.lathe(u,v,[[15,3.4],[17.5,.1]],cap,4,PI/4);s.cross(u,v,17.3,1.9);return s}
 s.box(u,v,0,4.8,4.8,8,wall);s.box(u,v,7.7,5.2,5.2,.35,trim);s.box(u,v,8,4.5,4.5,6,wall);s.box(u,v,13.7,5.2,5.2,.6,trim)
 s.box(u,v,14.3,3.6,3.6,2.9,wall);s.box(u,v,17,4.1,4.1,.35,trim)
 for(const t of four){
  const c=cos(t),d=sin(t)
  s.pane(u+2.25*c,v+2.25*d,8.5,t,1.7,4.6,'r',.2);s.pane(u+2.3*c,v+2.3*d,8.5,t,1.7,.9,'',0,trim);s.pane(u+1.8*c,v+1.8*d,15.1,t,1.15,1.15,'o',.18)
 }
 s.dome(u,v,17.35,2.1,1.7,roof,8,PI/8,2*PI,.3);s.lathe(u,v,[[19,.3],[19.3,.62],[19.8,.68],[20.3,.1]],cap,8);s.cross(u,v,20.2,l.tower-20.2)
 return s
}
// Street front to the north. Heights and the depth of the porches by eye.
function redMosque(form){
 const s=new Solid(257,736),l=L(528),now=form==='painted',wall=now?0x8e2f2c:0x9f5c45,metal=0xa9b1b4,cap=now?0x2f8a5c:metal
 const teeth=(u,v,y,w,d)=>{s.box(u,v,y,w+.5,d+.5,.35,trim);for(const a of [-1,1]){
  for(let i=0;i<w/.95;i++)s.pane(u-w/2+.5+i*.95,v+a*d/2,y-.6,a*PI/2,.34,.6,'',0,trim)
  for(let i=0;i<d/.95;i++)s.pane(u+a*w/2,v-d/2+.5+i*.95,y-.6,a>0?0:PI,.34,.6,'',0,trim)}}
 s.box(.2,2.6,0,19,16,l.eaves,wall);teeth(.2,2.6,l.eaves-.35,19,16);s.roof(.2,2.6,19.9,16.9,l.eaves,1.8,metal,8.4,8.4)
 s.dome(.2,3.6,8.2,5,3.4,metal,16,0,2*PI,.2);s.crescent(.2,3.6,11.5,13.4,.3)
 for(const a of [-1,1]){
  s.box(a*6.6,-7.8,0,5.4,5,4.9,wall);s.box(a*6.6,-7.8,4.7,5.8,5.4,.25,trim)
  s.dome(a*6.6,-7.8,4.95,2.6,2,cap,12);s.pane(a*6.6,-10.3,.9,-PI/2,1.3,2.9,'k',.35)
  s.row(a*9.6+.1,2.6,1,a>0?0:PI,5,3,1.2,3,'k',.3);s.row(a*9.6+.1,2.6,4.6,a>0?0:PI,5,3,.9,1.3,'k',.2)
 }
 s.row(.2,10.6,1,PI/2,5,3.5,1.2,3,'k',.3)
 s.box(0,-7.5,0,7.4,6.6,7.9,wall);teeth(0,-7.5,7.8,7.4,6.6);s.lathe(0,-7.5,[[8.15,5.4],[9.6,2.9]],metal,4,PI/4)
 s.pane(0,-10.8,.3,-PI/2,2.6,4.4,'k',.55,0x7d5231);s.pane(0,-10.8,5.4,-PI/2,1.1,1.5,'o',.2)
 const z=-7.5
 s.lathe(0,z,[[8.6,2.75],[17.2,2.7],[17.2,3,trim],[17.5,3,trim],[17.5,3.05],[l.shaft,3.35]],wall,8,PI/8)
 s.rail(0,z,l.balcony,3.8,8,trim,1,PI/8)
 for(const y of [10.1,l.balcony+.1]){const h=y<11?2:2.7;s.ring(0,z,y,2.75,8,PI/8,.8,h,'r',.2);s.ring(0,z,y+h-.75,2.78,8,PI/8,.8,.8,'o',.16)}
 s.lathe(0,z,[[l.shaft,3.5],[l.shaft+.35,2.1],[19.9,1.9],[20.7,1.2],[21.1,.45],[21.6,.35]],cap,8,PI/8)
 s.crescent(0,z,21.5,l.finial,.3)
 return s
}
// Rebuilt in 2005-2008. The annexe stands outside the contour.
function blackMosque(){
 const s=new Solid(181.5,777,PI/2),l=L(525),pink=0xe3b9b0,dark=0x3a3d3f
 s.box(14.2,0,0,17.6,10.8,4.2,pink);s.roof(14.2,0,18,11.3,4.2,.7,dark,.6,.6);s.box(14.2,0,4.2,16.4,9.4,l.eaves-4.2,pink)
 s.box(14.2,0,l.eaves-.3,17,10,.3,trim);s.roof(14.2,0,17,10,l.eaves,.8,dark,4.9,4.9);s.box(14.2,0,0,17.8,11,.7,0xc4837b)
 for(const t of [PI/2,-PI/2]){
  s.row(14.4,sin(t)*5.4,1.2,t,6,2.7,.95,2.2,'',.15)
  for(const d of [-.42,.42])s.row(14.4+d,sin(t)*4.7,5.1,t,5,3.1,.62,1.6,'r',.12)
 }
 s.row(23,0,1.2,0,3,2.8,.95,2.2,'',.15);s.row(22.4,0,5.1,0,3,2.8,.62,1.6,'r',.12)
 s.lathe(15.4,0,[[l.eaves,5],[8.5,5],[8.5,5.15,trim]],pink,8,PI/8);s.ring(15.4,0,8,5,8,PI/8,.45,.45,'o',.08)
 s.lathe(15.4,0,[[8.5,5.15],[8.7,4.75]],dark,16);s.dome(15.4,0,8.7,4.75,l.dome-8.7,dark,16,0,2*PI,.45)
 s.lathe(15.4,0,[[l.dome,.42],[13.4,.42],[13.4,.62],[13.7,.1]],trim,8);s.crescent(15.4,0,13.7,14.9,.22)
 // Three stages and two balconies over the north entrance.
 s.box(3.2,0,0,5.8,5.8,l.stage,pink);for(const y of [4.4,8.6])s.box(3.2,0,y,6.05,6.05,.25,trim)
 for(const v of [-4.05,4.05]){s.box(3.7,v,0,4.4,2.4,3.9,pink);s.roof(3.7,v,4.8,2.8,3.9,.9,dark,1.2,1.2);s.pane(1.5,v,1.1,PI,.9,2.1,'',.15)}
 for(const t of [PI,PI/2,-PI/2])for(const y of [5.6,9.8])s.pane(3.2+2.9*cos(t),2.9*sin(t),y,t,.95,1.9,'',.15)
 s.pane(.3,0,.2,PI,1.7,3,'r',.2,0x3d2a22);s.vault(-.3,0,1.5,3.2,1.5,0x1f7d5c,0x1f7d5c)
 s.box(3.2,0,l.stage,6.4,6.4,.2,trim)
 for(const a of [-1,1])for(const [w,d,u,v] of [[6.3,.07,0,a*3.1],[.07,6.3,a*3.1,0]]){s.box(3.2+u,v,l.stage+1.05,w,d,.08,dark);for(let i=0;i<9;i++)s.box(3.2+(u||(i-4)*.77),v||(i-4)*.77,l.stage+.2,.05,.05,.9,dark)}
 s.lathe(3.2,0,[[l.stage,1.85],[17.2,1.75],[17.2,1.9],[l.balcony-.3,2.3],[l.balcony-.3,1.7],[l.shaft-1,1.7],[l.shaft-.6,1.95],[l.shaft,2.05]],pink,16)
 s.rail(3.2,0,l.balcony,2.75,8,dark,1.05,PI/8)
 s.ring(3.2,0,l.stage+.3,1.85,8,0,.62,2.3,'g',.14);s.ring(3.2,0,l.balcony+.1,1.78,8,0,.6,2,'r',.14)
 s.lathe(3.2,0,[[l.shaft,2.35],[l.shaft+.4,1.75],[24.4,1.45],[25.6,.6],[l.cap,.05]],dark,12);s.crescent(3.2,0,l.cap-.1,27.4,.22)
 return s
}
// The address leads to this contour, the engraving shows a shorter building.
function persianMosque(form,outline){
 const s=new Solid(471,760.3,-.115),l=L(4251),old=form==='domed',wall=old?0xe6dcc4:0xd2a24a
 s.outline(outline,0,4.1,old?0xd8cbb0:wall);s.outline(outline,4.1,.3,trim);s.outline(outline,4.4,l.cornice-.8-4.4,wall);s.outline(outline,l.cornice-.8,.5,trim)
 if(old)for(const y of [.9,1.8,2.7,3.5])s.outline(outline,y,.07,0xb5a789)
 const tin=old?0x7c8285:0x8a8f8c
 for(let i=0;i<4;i++){const n=i%2?4:8;s.side(outline,i,.7,n,3.1,1.25,2.6,i%2?'g':'r',.14);s.side(outline,i,5,n,3.1,1.3,2.9,'g',.18)}
 s.box(0,0,l.cornice-.3,27.2,14.9,.3,trim)
 s.roof(0,0,27.6,15.3,l.cornice,old?1.3:2.4,tin,7.4,7.4)
 if(!old)return s
 for(let i=0;i<18;i++)for(const a of [-1,1])s.box((i-8.5)*1.5,a*7.15,l.cornice-.75,.25,.6,.45,trim)
 s.lathe(0,0,[[9.6,4.9],[11.4,4.9],[11.4,5.3,trim],[11.7,5.3,trim],[11.7,4.7]],wall,8,PI/8);s.ring(0,0,10.6,4.92,8,PI/8,1.5,.7,'f',.1)
 s.dome(0,0,11.7,4.7,l.dome-11.7,tin,16,0,2*PI,.15);s.crescent(0,0,l.dome,16.6,.28)
 // Three corner turrets are visible on the engraving, the text counts four.
 for(const a of [-1,1])for(const b of [-1,1]){
  const x=a*12,z=b*5.9
  s.box(x,z,9.4,1.9,1.9,1.3,wall);s.box(x,z,10.6,3,3,.18,trim)
  for(const c of [-1,1]){s.box(x,z+c*1.42,11.45,3,.08,.1,trim);s.box(x+c*1.42,z,11.45,.08,3,.1,trim);for(const d of [-1.42,-.47,.47,1.42]){s.box(x+d,z+c*1.42,10.75,.08,.08,.75,trim);s.box(x+c*1.42,z+d,10.75,.08,.08,.75,trim)}}
  s.box(x,z,10.75,1.5,1.5,2.6,wall);s.box(x,z,13.35,1.95,1.95,.2,trim)
  for(const t of four)s.pane(x+.75*cos(t),z+.75*sin(t),11,t,.7,2,'g',.1)
  s.dome(x,z,13.55,.95,1,tin,8,0,2*PI,.1);s.crescent(x,z,14.5,l.turret,.16)
 }
 return s
}
// Apse south beyond the contour, minaret over the north entrance. The facade is
// captioned "western" with the apse on the left. The horizontal sizes are scaled.
function kriusha(){
 const s=new Solid(946.5,918,PI/2,sizes[526].ground),l=L(526),g=s.ground,pale=0x9cc4b8,deep=0x8f3f31
 s.box(12,0,g,24.2,13.2,1.3,deep);s.box(12,0,-.5,23.9,12.9,l.cornice-.4+.5,brick);s.box(12,0,3.75,24.05,13.05,.18,deep);s.box(12,0,l.cornice-.4,24.3,13.3,.4,deep)
 // Stepped parapet.
 for(const a of [-1,1]){
  for(let i=0;i<13;i++)s.box(.3+i*1.95,a*6.45,l.cornice,1.05,.4,i%4?.5:.95,brick)
  for(let i=0;i<7;i++)s.box(12+a*11.9,(i-3)*1.9,l.cornice,.4,1,i%3?.5:.95,brick)
  for(const u of [.2,23.8])s.lathe(u,a*6.5,[[8.2,.32],[8.7,.42],[9.1,.3],[9.5,.03]],leaf,6)
  s.row(12,a*6.45,.2,a*PI/2,6,3.75,1.55,3.1,'r',.3);s.row(12,a*6.45,4.65,a*PI/2,6,3.75,1.15,1.15,'o',.22)
  for(let i=0;i<7;i++)s.box(12+(i-3)*3.75,a*6.5,-.5,.5,.35,l.cornice,brick)
 }
 s.roof(12,0,23.8,12.8,l.cornice+.02,.9,pale,5,5)
 for(const [u,t] of [[-.02,PI],[24,0]]){s.row(u,0,4.65,t,2,8,1.15,1.15,'o',.22);s.row(u,0,.2,t,2,8,1.55,3.1,'r',.3)}
 s.pane(-.05,0,0,PI,1.7,3.6,'r',.3,0x5d8f7c);s.box(-.6,0,3.9,1.3,2.8,.12,pale)
 s.lathe(13.8,0,[[7.7,5.9],[8.4,5.35],[8.7,5.1],[10.2,4.6],[11.5,3.6],[12.4,2.2],[12.9,1.2],[13.6,.85],[14.2,.2]],pale,20);s.crescent(13.8,0,14.1,l.finial,.35)
 s.lathe(23.8,0,[[g,2.85],[-.5,2.85],[-.5,2.7],[4.7,2.7],[4.7,2.9,deep],[l.apse,2.9,deep]],brick,12,-PI/2,PI)
 s.dome(23.8,0,l.apse,2.9,l.apseTop-l.apse,steel,12,-PI/2,PI);s.pane(26.42,0,.2,0,1.4,3,'r',.25)
 const m=2.6
 s.lathe(m,0,[[7.6,2.9],[8.6,2]],pale,8,PI/8)
 s.lathe(m,0,[[7.6,1.85],[15.9,1.8],[15.9,1.95,deep],[16.2,1.95,deep],[16.2,1.75],[22.6,1.7],[22.9,1.95,deep],[l.shaft-.2,2.2,deep]],brick,8,PI/8)
 s.lathe(m,0,[[l.shaft-.2,2.35],[l.shaft,2.35],[l.shaft+.3,1.7]],pale,8,PI/8)
 s.rail(m,0,l.balcony,2.55,12,trim,1)
 s.ring(m,0,11.2,1.82,8,PI/8,.85,3.4,'r',.17);s.ring(m,0,l.balcony+.1,1.74,8,PI/8,.8,2.6,'r',.17);s.ring(m,0,21.2,1.74,8,PI/8,.55,.55,'o',.1)
 s.lathe(m,0,[[l.shaft+.3,1.5],[24.7,1.65],[25.7,1.7],[26.5,1.45],[27.2,.7],[27.7,.3]],pale,12);s.crescent(m,0,27.6,l.crescent,.45)
 return s
}
const builders={523:whiteMosque,4031:vladimir,4598:kirche,524:chrysostom,528:redMosque,525:blackMosque,4251:persianMosque,526:kriusha,3093:opera,23931:saviour,24068:waterworks,4413:pavilion,4634:presentation,3083:form=>circus(form),12:(...a)=>hotel(...a),23171:form=>fireHouse(form),1480:()=>communal(),156:(...a)=>institute(...a),17167:()=>club()}
// The Black mosque before its rebuilding and the shrines without a builder here are in shrines20.js and survivors.js.
export function buildTemple(key,year,D){
 const form=formOf(key,year),build=key===525&&form!=='new'?shrines[key]:builders[key]||shrines[key]||survivors[key]
 return build(form,footprint(D,key))
}
// Timber crossing. Without a drawn road the deck rises in a low arch on raking
// trestles. Where a road runs along the ground it stays flat, and a bridge that
// the road layer already draws only gets its railings, at the height of that deck.
export function crossing(c,roads,deckAt){
 const [,x,z,dx,dz,from,to]=c,{over,wide}=overRoad(c,roads),high=over==='rail'&&deckAt,l=hypot(dx,dz),s=new Solid(x,z,atan2(dz,dx))
 // On a raised deck the railing follows it down to the street.
 const more=high?12:0,a=from-2.5-more,b=to+2.5+more,n=2*Math.round((b-a)/(high?4.8:6.4)),step=(b-a)/n
 const rise=over==='arch'?1.15:0,h=wide/2
 const deck=i=>deckAt(x+dx*(a+i*step)/l,z+dz*(a+i*step)/l),y=i=>high?deck(i)??-1:over==='rail'?.14:crossingRise(over,i/n)
 const here=i=>!high||y(i)>.3
 for(let i=0;i<n;i++){
  if(!here(i)||!here(i+1))continue
  const [u,U,p,P]=[a+i*step,a+(i+1)*step,y(i),y(i+1)]
  if(over!=='rail'){
   s.quad([u,p,-h],[U,P,-h],[U,P,h],[u,p,h],i%2?0x9b7550:0x92694a)
   for(const v of [-h,h])s.quad([u,p-.3,v],[U,P-.3,v],[U,P,v],[u,p,v],0x6b4a33)
  }
  for(const v of [-h,h]){
   const w=.05,bar=(e,f)=>s.quad([u,p+e,v],[U,P+f,v],[U,P+f+.09,v],[u,p+e+.09,v],wood)
   s.quad([u,p+1.05,v-w],[U,P+1.05,v-w],[U,P+1.05,v+w],[u,p+1.05,v+w],wood)
   bar(.98,.98);bar(.1,.95);bar(.95,.1)
  }
 }
 for(let i=0;i<=n;i++)for(const v of [-h,h]){
  if(!here(i))continue
  const u=a+i*step
  s.box(u,v,y(i)-.1,.16,.16,1.2,wood)
  if(rise&&i%2===0&&i&&i<n){
   const e=v>0?.9:-.9,q=.13
   for(const o of [-q,q])s.quad([u+o,-.05,v+e-q],[u+o,-.05,v+e+q],[u+o,y(i),v+q],[u+o,y(i),v-q],0x5c4230)
   s.box(u,v*.45,-.05,.24,.24,y(i),0x5c4230)
  }
 }
 return Object.assign(s,{over,rise})
}
// The opera house. u runs from the park entrance in the north to the south stairs,
// v to the west. No drawing with levels was found: every height is measured off two
// photographs against the width of the contour, so ±15 %. The 52 m of the newspapers
// do not fit them and may count the basement. The square rests on a mound, see grounds.js.
export const operaFrame=[1009,-1129,1.6928]
const tiles=0x1f6f55,railing=0x54655f,pale=0xf5f3ec,belt=0xd6d1c3
function mansard(s,u,v,r,y,n,turn){
 // Drum, tiled slope, flat top and the wrought crest round it.
 s.lathe(u,v,[[y,r],[y+2.6,r]],pale,n,turn);s.lathe(u,v,[[y+2.6,r+.5],[y+8.6,r*.6],[y+8.6,0]],tiles,n,turn)
 s.ring(u,v,y+.7,r,n,turn,1.5,1.4,'f')
 for(let i=0;i<n;i++){
  const p=j=>[u+r*.6*cos(turn+j*2*PI/n),v+r*.6*sin(turn+j*2*PI/n)],[a,b]=[p(i),p(i+1)]
  for(const h of [8.7,9.7])s.quad([a[0],y+h,a[1]],[b[0],y+h,b[1]],[b[0],y+h+.14,b[1]],[a[0],y+h+.14,a[1]],railing)
  {const [x,z]=a,w=.09;s.tri([x-w,y+8.6,z-w],[x+w,y+8.6,z+w],[x,y+10.5,z],railing)}
 }
}
function opera(form,plan){
 const [x,z,a]=operaFrame,s=new Solid(x,z,a,sizes[3093].ground),h=L(3093).cornice
 const grown=k=>plan.map((q,i)=>i%2?z+(q-z)*k:x+(q-x)*k)
 s.outline(plan,0,h,pale,0x8d9490)
 // Belts over the ground floor, under the attic and the cornice.
 for(const [y,t,k] of [[5.4,.5,1.006],[16.4,.5,1.006],[h-1.1,.85,1.011]])s.outline(grown(k),y,t,belt,y>17&&belt)
 const path=s.local(plan),turned=path.reduce((q,[u,v],i)=>{const [U,V]=path[(i+1)%path.length];return q+u*V-U*v},0)>0
 path.forEach(([u,v],i)=>{
  const [U,V]=path[(i+1)%path.length],l=hypot(U-u,V-v),n=Math.floor(l/4.9)||(l>3.1?1:0),step=l/n
  if(!n)return
  const t=turned?atan2(u-U,V-v):atan2(U-u,v-V),m=[(u+U)/2,(v+V)/2],w=Math.min(3,step*.62)
  s.row(...m,.5,t,n,step,w,4.1,'f',0,opal);s.row(...m,6.9,t,n,step,w,8.6,'r',.35,opal)
  s.row(...m,17.6,t,n,step,w*.9,1.5,'',0,opal)
  // Piers between the bays, the strongest shadow of this facade.
  const c=cos(t)*.32,e=sin(t)*.32
  for(let j=0;j<=n;j++){
   const f=j/n,p=.42/l,at=q=>[u+(U-u)*q,v+(V-v)*q],[A,B]=[at(Math.max(0,f-p)),at(Math.min(1,f+p))]
   s.quad([A[0]+c,0,A[1]+e],[B[0]+c,0,B[1]+e],[B[0]+c,h-.9,B[1]+e],[A[0]+c,h-.9,A[1]+e],belt)
  }
 })
 mansard(s,62,.4,10.5,h,8,PI/8);mansard(s,-62,-1.5,10.5,h,8,PI/8)
 mansard(s,-19,33,8.6,h,8,PI/8);mansard(s,-19,-32,8.6,h,8,PI/8)
 for(const v of [18,-19.5]){
  // Towers on both sides of the park entrance.
  s.box(-66,v,h,8.6,8.6,6,pale);s.box(-66,v,h+6,9.3,9.3,.5,trim);s.box(-66,v,h+6.5,7,7,4.6,pale)
  for(const t of four)s.row(-66+cos(t)*3.5,v+sin(t)*3.5,h+7.1,t,2,2.2,1.6,3.4,'f')
  s.box(-66,v,h+11.1,8,8,.6,trim);s.lathe(-66,v,[[h+11.7,4.4],[h+16,0]],opal,4,PI/4)
 }
 for(const v of [10,-9.3])s.lathe(51,v,[[h,3.4],[h+4,0]],opal,4,PI/4)
 return s
}
// The church of the Transfiguration on the right bank, after photographs of 1984 and
// of today. West front with the bell tower, the quadruple with five domes behind.
function saviour(form,plan){
 const s=new Solid(-2350,-337.5,.06),l=L(23931),blue=0x2f62c4,sky=0x8fc4e2,full=form==='domes',shorn=form==='shorn',roof=full?blue:0x4f7f62,cap=full?0x3a3034:roof
 s.outline(plan,0,l.eaves,white);s.outline(plan,l.eaves-.5,.5,trim,roof)
 s.roof(-1.6,-.2,27,20.4,l.eaves,2.6,roof,0,5,white)
 plan.forEach((_,i)=>{if(i<5){const p=s.local(plan),[u,v]=p[i],[U,V]=p[(i+1)%5],n=Math.floor(hypot(U-u,V-v)/4.6);if(n)s.side(plan,i,1.9,i?n:2,i?4.6:11.6,1.5,2.7,'r',.3,glass,sky)}})
 s.pane(-14.6,0,.2,PI,2,3.8,'r',.4,0x4c79a8,sky)
 const four5=[[0,0,1.25],[-2.7,-2.7,.75],[2.7,-2.7,.75],[-2.7,2.7,.75],[2.7,2.7,.75]],q=5.6
 s.box(q,0,l.eaves,9.6,9.6,l.quad-l.eaves-1.4,white);s.box(q,0,l.quad-1.7,10.1,10.1,.35,trim)
 for(const t of four)s.row(q+4.8*cos(t),4.8*sin(t),l.eaves+1.9,t,2,2.4,1,2.4,'r',.2,glass,sky)
 s.lathe(q,0,[[l.quad-1.4,6.9],[l.quad+.9,2.2]],roof,4,PI/4)
 for(const [u,v,r] of four5){
  const y=u?l.quad-.8:l.quad+.4,h=u?2.3:3.2
  s.lathe(q+u,v,[[y,r],[y+h,r],[y+h,r*1.12]],white,8)
  if(full)s.lathe(q+u,v,[[y+h,r*1.05],[y+h+r*.7,r*1.5],[y+h+r*1.5,r*1.1],[y+h+r*2.4,.12]],cap,8)
  else s.lathe(q+u,v,[[y+h,r*1.15],[y+h+r*(shorn?.1:.9),.1]],cap,8)
  if(!shorn)s.cross(q+u,v,y+h+r*(full?2.3:.8),u?1.5:2.1)
 }
 const w=-10.6
 s.box(w,0,0,6.2,6.6,9.3,white);s.roof(w,0,6.4,7,9.1,1.1,roof,0,0,white)
 s.lathe(w,0,[[9.3,3.5],[l.belfry-.5,3.3],[l.belfry-.5,3.7,trim],[l.belfry,3.7,trim]],white,8,PI/8)
 s.ring(w,0,10.7,3.42,8,PI/8,1.3,3.3,'r',.25,glass,sky)
 if(full){
  s.lathe(w,0,[[l.belfry,3.4],[l.tent,.55],[l.tent+.6,.55]],blue,8,PI/8);s.ring(w,0,17.2,2.75,4,PI/4,.7,1.3,'g',.15,glass,white)
  s.lathe(w,0,[[l.tent+.5,.6],[l.tent+1,1],[l.tent+1.6,.75],[l.tent+2.4,.1]],cap,8);s.cross(w,0,l.tent+2.3,l.cross-l.tent-2.3)
 }else{s.lathe(w,0,[[l.belfry,3.9],[shorn?l.belfry+.5:l.caps,.15]],roof,8,PI/8);if(!shorn)s.cross(w,0,l.caps-.1,2.1)}
 return s
}
// The Presentation church after photographs of the 1950s and 2000s on the page of its
// source: one storey, a faceted drum with a tin dome, a gable to either side.
function presentation(form,outline){
 const s=new Solid(2325.5,93.2,.09),l=L(4634),wall=0xece0c4,tin=0xa9b0ae
 s.outline(outline,0,.7,0xb9a58a);s.outline(outline,.7,l.eaves-1.1,wall);s.outline(outline,l.eaves-.4,.4,trim)
 s.outline(outline,l.eaves-.15,.15,trim,tin)
 s.lathe(-1.5,0,[[l.eaves,14.5],[l.eaves+1.5,6]],tin,4,PI/4)
 for(const [i,n] of [[1,6],[7,6]])s.side(outline,i,1.5,n,4.1,1.1,2.4,'r',.2)
 s.side(outline,0,1.5,4,5.6,1.1,2.4,'r',.2)
 // Gables over the side doors.
 for(const v of [-13.9,14.1]){
  s.roof(0,v-Math.sign(v)*3,7,8.4,l.eaves,1.9,tin,0,0,wall,true)
  s.pane(0,v+Math.sign(v)*.52,l.eaves+.35,Math.sign(v)*PI/2,1.6,.9,'f',.12)
 }
 s.lathe(0,0,[[l.eaves,5.7],[7.1,5.7],[7.1,5.3],[l.drum-.5,5.3],[l.drum-.5,5.75,trim],[l.drum,5.75,trim],[l.drum,5.5]],wall,8,PI/8)
 s.ring(0,0,8.1,5.3,8,PI/8,1.15,2.1,'r',.2)
 s.lathe(0,0,[[l.drum,5.6],[l.drum+.9,5.2],[l.drum+2,4.1],[l.drum+2.9,2.6],[l.dome,1.2],[l.dome+.5,1.1],[l.dome+.5,1.55],[l.dome+.75,1.4],[l.dome+1,.2]],tin,8,PI/8)
 s.cross(0,0,l.dome+.9,l.cross-l.dome-.9)
 return s
}
// The waterworks after the measured elevation by S. A. Berezkin (2019): the tower at the
// north corner, the engine hall along the street, a wing with a gable to the river.
function waterworks(form,plan){
 const s=new Solid(-1988.7,-293.2,1.908),l=L(24068),block=0xc9b27c,red=0xb5583a,timber=0x7d5638,scale=0x8f3b30,green=0x5f9a92,cream=0xe0cfa0
 // u runs along the street from the tower, v from the street into the plot. The lean-to
 // on the south side is later and stays out.
 const flip=s.local(plan).reduce((a,p)=>a+p[1],0)>0?1:-1,at=v=>v*flip,street=-PI/2*flip,H=[29.3,15.7,34.8,16]
 const walls=[[0,0],[H[0],0],[H[0],H[2]],[H[1],H[2]],[H[1],H[3]],[0,H[3]]].flatMap(([u,v])=>{const [x,,z]=s.at([u,0,at(v)]);return [x,z]})
 s.outline(walls,0,1.7,block);s.outline(walls,1.7,l.eaves-2.5,red);s.outline(walls,l.eaves-.8,.8,cream,green)
 s.roof(11.25,at(8),22.5,16.4,l.eaves,l.ridge-l.eaves,green,6,0,red)
 s.roof(22.5,at(17.4),34.8,14,l.eaves,l.ridge-l.eaves,green,flip>0?7:0,flip>0?0:7,red,true)
 for(let i=0;i<4;i++)s.pane(11.2+i*4.15,at(0),1.4,street,3,4.1,'k',.2,glass,cream)
 s.box(28,at(.35),0,2.6,1.2,l.eaves+1,block);s.pane(28,at(-.25),3.6,street,.5,1.7,'r',.15,glass,cream)
 for(let i=0;i<3;i++)s.pane(18.6+i*3.9,at(H[2]),1.5,-street,2.2,3.9,'k',.2,glass,cream)
 // The sides away from the street and the river are walled up behind sheds, their windows are a guess.
 for(let i=0;i<2;i++)s.pane(0,at(10.8+i*3.2),1.5,PI,2.2,3.7,'k',.2,glass,cream)
 for(let i=0;i<6;i++)s.pane(H[0],at(4.4+i*5.2),1.6,0,2.3,3.6,'k',.2,glass,cream)
 for(let i=0;i<3;i++)s.pane(H[1],at(20+i*5.2),1.6,PI,2.3,3.6,'k',.2,glass,cream)
 for(let i=0;i<3;i++)s.pane(3+i*4.6,at(H[3]),1.6,-street,2.3,3.6,'k',.2,glass,cream)
 const u=4.3,v=at(4.3)
 s.lathe(u,v,[[0,6.6],[l.plinth,6.4],[l.plinth,5.7]],block,4,PI/4);s.lathe(u,v,[[l.plinth,5.6],[l.brick-1,5.6],[l.brick,6,cream]],red,4,PI/4)
 s.box(u,v,l.brick,8.4,8.4,.8,cream);s.box(u,v,l.brick+.8,8,8,l.chamber-l.brick-.8,timber);s.box(u,v,l.chamber-.5,8.6,8.6,.5,cream)
 s.lathe(u,v,[[l.chamber,6],[l.chamber+.8,5.5],[l.roof,1.4]],scale,4,PI/4)
 s.box(u,v,l.roof,1.7,1.7,1.2,glass);s.lathe(u,v,[[l.roof+1.2,1.5],[l.roof+2,1.2],[l.roof+3.4,0]],scale,4,PI/4);s.box(u,v,l.roof+3.2,.09,.09,l.spire-l.roof-3.2,iron)
 for(const t of four){
  const c=Math.round(cos(t)),d=Math.round(sin(t)),f=k=>[u+k*c,v+k*d]
  // The bay window of the timber storey, on a keel below.
  s.box(...f(4.1),l.brick+.4,c?1.2:4.4,c?4.4:1.2,l.chamber-l.brick-1.2,timber);s.row(...f(4.73),l.brick+2.1,t,3,1.2,.8,2.5,'',.1,glass,cream);s.box(...f(4.15),l.chamber-.95,c?1.7:5,c?5:1.7,.25,scale)
  for(const [o,y] of [[-1.04,11.4],[0,11.9],[1.04,12.5]])s.pane(u+3.99*c-o*d,v+3.99*d+o*c,y,t,.6,3.2,'r',.18,glass,block)
  s.row(...f(4.6),2.4,t,3,1.9,1.1,2.1,'',0);s.pane(...f(4.5),l.plinth-1.25,t,1.25,1.5,'f',.4,glass,cream)
 }
 return s
}
const iron=0x2f3436
// The pavilion of 1958 by Swan lake, later the planetarium. After one photograph.
function pavilion(form,plan){
 const s=new Solid(-648,395,2.266),l=L(4413),cream=0xe6c98c,path=s.local(plan),us=path.map(p=>p[0]),a=Math.min(...us),b=Math.max(...us)
 s.outline(plan,0,l.terrace,cream,0xd9d2c4);s.outline(plan,l.terrace-.2,.2,trim)
 // The house is a bar, the round terrace with the columns lies to the park.
 const [ou,ov]=s.local([-651.5,394])[0],side=Math.sign(ov)||1,bar=-side*1.6,d=7
 s.box((a+b)/2,bar,l.terrace,b-a-1.6,d,l.cornice-l.terrace-.6,cream);s.box((a+b)/2,bar,l.cornice-.6,b-a-.9,d+.7,.6,trim,0xc9c4b8)
 for(const w of [-1,1]){
  const t=w*PI/2
  for(let i=0;i<8;i++)s.box(a+2.2+i*(b-a-4.4)/7,bar+w*(d/2+.08),l.terrace,.55,.3,l.cornice-l.terrace-.6,trim)
  s.row((a+b)/2,bar+w*d/2,l.terrace+.7,t,7,(b-a-4.4)/7,1.5,3.1,'r',.18,glass,trim)
 }
 const r=6.1,n=14
 for(let i=0;i<n;i++){
  const t=i*2*PI/n,u=ou+r*cos(t),v=ov+r*sin(t)
  if(side*(v-bar)<d/2+.2)continue
  s.lathe(u,v,[[l.terrace,.36],[l.cornice-.7,.29]],trim,6)
 }
 // Entablature ring over the columns and the open lantern on the roof.
 s.lathe(ou,ov,[[l.cornice-.75,r-.45],[l.cornice-.75,r+.5],[l.cornice-.05,r+.6],[l.cornice-.05,r-.45],[l.cornice-.75,r-.45]],trim,20)
 s.lathe(ou,bar,[[l.cornice,2],[l.cornice+.5,2],[l.cornice+.5,0]],trim,12)
 for(let i=0;i<8;i++)s.lathe(ou+1.5*cos(i*PI/4),bar+1.5*sin(i*PI/4),[[l.cornice+.5,.15],[l.cornice+2.3,.13]],trim,5)
 s.lathe(ou,bar,[[l.cornice+2.3,0],[l.cornice+2.3,1.85],[l.cornice+2.7,1.85],[l.cornice+2.7,1.6],[l.cornice+3.5,1.3],[l.lantern,0]],trim,12)
 return s
}
// Entries of the tile grid. Each is built when the camera first comes near.
export function sites(year,D,roads,deckAt){
 const list=[]
 for(const [key,{phases}] of temples)if(phases&&year>=phases[0].from&&formOf(key,year)){
  const [x,z]=D.b[key][2];list.push({x,z,make:()=>buildTemple(key,year,D).mesh()})
 }
 for(const {x,z,key} of lostAt(year))list.push({x,z,key,make:()=>summerTheatre().mesh()})
 for(const {x,z,key,make} of [...stationsAt(year),...cinemasAt(year),...childhoodAt(year)])list.push({x,z,key,make:()=>make().mesh()})
 for(const c of crossingsAt(year))list.push({x:c[1],z:c[2],make:()=>crossing(c,roads,deckAt).mesh()})
 return list
}
