// Churches and mosques that lost their towers and domes in the 20th century and
// mostly got them back: the Kazan cathedral, the church of the Nativity, the Black
// and the Caucasian mosque. Shapes by year are named in dated.js. Lengths in metres.
// Every height is by eye from the photographs named there, ±20 %, scaled by the
// width of the contour. No drawing with printed levels was found.
import {Solid} from './temples'
const {PI,sin,cos}=Math
export const levels={
 1460:{eaves:16.5,drum:24.6,dome:31,cross:34.5,side:28,bells:46,turret:27.5},
 1775:{porch:6.8,eaves:11,low:18.4,cross:28.5,tower:33},
 525:{eaves:7.5,dome:12.6,stage:13,balcony:18,shaft:23,cap:26.2,spire:28.6},
 3559:{eaves:10.4,roof:13.9,balcony:16,shaft:23.4,finial:30.6}
}
const white=0xf1eee4,trim=0xfaf7ee,glass=0x2d3b45,gold=0xf0bb45,tin=0xa3abad,dark=0x3a3d3f,leaf=0x2f7d57,four=[0,PI/2,PI,-PI/2]
// A roof of rectangular rings [height, half length, half width], hipped or curved.
export function rings(s,u,v,list,k){
 let old
 for(const [y,a,b,color=k] of list){
  const r=[[-a,-b],[a,-b],[a,b],[-a,b]].map(([x,z])=>[u+x,y,v+z])
  if(old)r.forEach((p,i)=>s.quad(old[i],old[(i+1)%4],r[(i+1)%4],p,color))
  old=r
 }
 s.quad(...old,list.at(-1)[3]||k)
}
export const onion=(s,u,v,y,r,k,n=10)=>s.lathe(u,v,[[y,r],[y+r*.45,r*1.3],[y+r*1.1,r*1.1],[y+r*1.7,r*.5],[y+r*2.4,.1]],k,n)
// A cross for the small domes, without the short upper bar.
export const small=(s,u,v,y,h)=>{s.box(u,v,y,.16,.16,h,gold);s.box(u,v,y+h*.62,.16,h*.5,.16,gold)}
// White arch of a portal with a small point on top.
const portal=(s,u,v,t,w,h)=>{const c=cos(t)*.04,d=sin(t)*.04;s.pane(u,v,h-.5,t,w*.3,h*.3,'k',0,trim);s.pane(u+c,v+d,.6,t,w,h,'r',0,trim);s.pane(u+c*3,v+d*3,.6,t,w*.55,h*.74,'r',0,0x4b3126)}
// West front with the tower towards Chekhov street, three equal apses in the east.
function kazan(form){
 const s=new Solid(796,-752.5,-.073),l=levels[1460],old=form==='five',tower=old||form==='tower'||form==='gold',towers=old||form==='gold'
 const wall=0xb2896a,edge=0x966650,red=0x9a4a3c,cap=form==='gold'?gold:tin,e=l.eaves
 const belts=(u,v,w,d)=>{for(const [y,h] of [[2,.35],[8.6,.35],[9.7,.25],[e-2.6,.4]])s.box(u,v,y,w+.3,d+.3,h,edge);s.box(u,v,e-.6,w+.7,d+.7,.6,edge)}
 s.box(-2.95,-.4,0,38,28,2,old?edge:red);s.box(-2.95,-.4,2,37.6,27.6,e-2,wall);belts(-2.95,-.4,37.6,27.6)
 rings(s,-2.95,-.4,[[e,19.1,14.1],[e+2.2,12,5]],tin)
 // Gables of the transept.
 s.roof(2.4,-.4,28,12.4,e,2.5,tin,0,0,wall,true)
 for(const a of [-1,1]){
  const t=a*PI/2,v=-.4+a*13.8
  s.box(2.4,v,2,12.4,.7,e-2,wall);portal(s,2.4,v+a*.35,t,5,6.6);s.row(2.4,v+a*.35,10.4,t,3,2,1.3,3.7,'r',.3,glass,edge)
  for(const u of [-15.5,-8.4,13.4])for(const [y,h] of [[3.6,3.9],[10.4,3.5]]){
   s.pane(u,v,y-.4,t,4.2,h+1.7,'k',0,edge);s.row(u,v+a*.06,y,t,2,1.8,1.1,h,'r',0)
  }
  // The round gables along the parapet went with the side domes.
  if(old)s.row(-2,v,e,t,7,5.6,5.2,1.7,'f',0,edge)
 }
 for(const [v,q] of [[-9.4,.93],[-.5,1],[7.9,.9]]){
  s.lathe(17,v,[[0,5.6],[2,5.6,old?edge:red],[2,5.25],[8.6,5.25],[8.6,5.5,edge],[9.9,5.5,edge],[9.9,5.25],[e-2,5.25],[e-.6,5.7,edge]].map(([y,r,k])=>[y,r*q,k]),wall,7,-PI/2,PI)
  s.lathe(17,v,[[e-.6,5.7*q],[e+.5,4.8*q],[e+1.3,2.9*q],[e+1.7,0]],tin,7,-PI/2,PI)
  for(let i=0;i<5;i++){const t=(i-2)*PI/7,p=[17+5.14*q*cos(t),v+5.14*q*sin(t)];s.pane(...p,10.5,t,i%2?1.5:1.2,3.4,'r',0,i%2?edge:glass);if(i%2===0){s.pane(...p,3.3,t,2,5.2,'k',0,edge);s.pane(p[0]+.05*cos(t),p[1]+.05*sin(t),3.8,t,1.3,3.5,'r',0)}}
 }
 // West front: a taller middle with stepped round gables over the white portal.
 s.box(-20.6,-.4,0,4.4,15,2,old?edge:red);s.box(-20.6,-.4,2,4,14.6,e+.6,wall);belts(-20.6,-.4,4,14.6);s.box(-20.6,-.4,e+2.1,4.5,15.1,.5,edge)
 portal(s,-22.6,-.4,PI,6.4,7);s.row(-22.6,-.4,10.6,PI,2,1.7,1.2,3.6,'r',.3,glass,edge);s.row(-22.6,-.4,10.6,PI,2,9,.9,3.4,'r',0);s.row(-22.6,-.4,3.4,PI,2,10.6,1,3,'r',0)
 for(const a of [-1,1])for(const [y,h] of [[3.6,3.9],[10.4,3.5]]){s.pane(-21.8,-.4+a*10.6,y-.4,PI,4.2,h+1.7,'k',0,edge);s.row(-21.86,-.4+a*10.6,y,PI,2,1.8,1.1,h,'r',0)}
 for(const [n,y] of [[6,2.6],[4,3.7]])s.row(-22.3+(y-2.6)*.6,-.4,e+y,PI,n,2.3,2.2,1.3,'f',0,edge)
 for(const a of [-1,1])s.row(-21.7,-.4+a*10.8,e,PI,3,2.1,2,1.2,'f',0,edge)
 // Main dome in the shape of a crown on a drum with eight windows.
 const u=2.4,v=-.4
 s.box(u,v,e,11.6,11.6,2.6,wall)
 s.lathe(u,v,[[e+2,5.2],[e+2.6,5.2,edge],[e+2.6,4.9],[l.drum-2,4.9],[l.drum-.5,5.35,edge],[l.drum,5.35,edge]],wall,12,PI/12)
 for(let i=0;i<8;i++){const t=i*PI/4;s.pane(u+4.88*cos(t),v+4.88*sin(t),e+3.1,t,1.1,2.8,'r',.25,glass,edge)}
 s.lathe(u,v,[[l.drum,5.3],[l.drum+.8,6.1],[l.drum+1.9,6.15],[l.drum+3.2,5.2],[l.drum+4.3,3.6],[l.drum+5.3,1.8],[l.dome,.6],[l.dome+.7,.15]],cap,12,PI/12);s.cross(u,v,l.dome+.6,l.cross-l.dome-.6)
 if(old)for(const a of [-1,1])for(const b of [-1,1]){
  const x=u+a*8.4,z=v+b*8.6
  s.box(x,z,e,4.6,4.6,1.9,wall);s.lathe(x,z,[[e+1.8,1.85],[e+5,1.85],[e+5.7,2.15,edge]],wall,8,PI/8)
  s.around(x,z,e+2.4,1.73,.75,2.1,'r',0,edge);onion(s,x,z,e+5.7,1.9,tin,7);small(s,x,z,e+10,l.side-e-10)
 }
 if(!tower)return s
 // Two tiers of bells and the octagonal tent, white on brick since the rebuilding.
 const pale=old?0xcaa283:trim,m=-17.6,c=-.4
 s.box(m,c,e+.6,8.6,8.6,3.6,wall);s.box(m,c,e+3.9,9.2,9.2,.5,edge)
 s.box(m,c,e+4.4,7.4,7.4,6.4,wall);s.box(m,c,e+10.6,8,8,.5,pale)
 for(const a of [-1,1])for(const b of [-1,1])s.box(m+a*3.5,c+b*3.5,e+4.4,1.2,1.2,3.6,pale)
 for(const t of four){s.pane(m+3.7*cos(t),c+3.7*sin(t),e+4.9,t,3,4.6,'r',.55,0x241d1a,pale);s.pane(m+3.95*cos(t),c+3.95*sin(t),e+11,t,3.4,1.5,'f',.2,wall,pale)}
 const y=e+11
 s.lathe(m,c,[[y,4],[y+1.2,3.4],[y+6,3.4],[y+6.2,3.7,pale],[y+7.4,4,pale]],wall,8,PI/8)
 s.ring(m,c,y+1.7,3.42,8,PI/8,1.4,3.7,'r',.35,0x241d1a,pale)
 s.lathe(m,c,[[y+7.4,4.05],[y+9.2,2.5],[y+13,.75],[y+14.5,.7,pale]],leaf,8,PI/8)
 s.ring(m,c,y+7.7,3.7,8,PI/8,2.2,1.3,'f',0,pale);s.ring(m,c,y+9.2,2.7,8,PI/8,1.2,1.7,'k',0,pale)
 onion(s,m,c,y+14.4,.85,old?tin:gold,8);s.cross(m,c,y+16.3,l.bells-y-16.3)
 if(towers)for(const a of [-1,1]){
  const x=-19.3,z=c+a*11
  s.lathe(x,z,[[e,2],[e+3.2,2],[e+3.3,2.35,pale],[e+3.8,2.3,pale],[e+5,1.4,leaf],[e+7.2,.5,leaf],[e+7.9,.45,pale]],wall,6)
  s.ring(x,z,e+.9,2.02,6,0,1.3,1.8,'',0,pale);onion(s,x,z,e+7.8,.62,old?tin:gold,6);small(s,x,z,e+9.2,l.turret-e-9.2)
 }
 return s
}
// The dome above the middle of the contour, the porch with the tower to the west of
// it. The contour has neither porch nor apses: both are placed by a satellite view.
function nativity(form){
 const s=new Solid(1732,-776,-.124),l=levels[1775],e=l.eaves,old=form==='low'||form==='tent',now=form==='tower',belfry=form!=='bare'
 const roof=now?0x3d5a4c:0x6b9470,wall=now?0xe6dccb:white,cap=now?0x2f4a3f:old?0x56615c:0x7d9f78
 s.box(-1.3,0,0,21.4,23.8,1,0xcfc8b8);s.box(-1.3,0,1,21,23.4,e-1,wall);s.box(-1.3,0,5.6,21.2,23.6,.25,trim);s.box(-1.3,0,e-.7,21.8,24.2,.7,trim)
 rings(s,-1.3,0,[[e,11,12.2],[e+2.2,4.6,5]],roof)
 // Two storeys of openings: arches below, half circles above.
 const bays=(u,v,t,n,step)=>{s.row(u,v,1.9,t,n,step,1.4,2.9,'r',.25);s.row(u,v,7,t,n,step,1.7,1.1,'f',.25)}
 for(const a of [-1,1]){
  const t=a*PI/2,v=a*11.7
  bays(-9,v,t,2,3.7);bays(2.6,v,t,3,3.4)
  s.box(-3.6,v,1,.7,.5,e-1.7,trim);s.box(8.6,v,1,.7,.5,e-1.7,trim)
  // Segmental gable, a low barrel roof runs back to the drum.
  const f=i=>[2.6+6*cos(i*PI/8),e+3*sin(i*PI/8)]
  for(let i=0;i<8;i++){const [p,h]=f(i),[P,H]=f(i+1),q=a*12.1;s.tri([2.6,e,q],[p,h,q],[P,H,q],wall);s.quad([p,h,q],[P,H,q],[P,H,0],[p,h,0],roof)}
 }
 for(const [v,r] of [[-7.4,3.9],[0,4.3],[7.4,3.9]]){
  s.lathe(9.1,v,[[0,r],[6.1,r],[6.1,r+.35,trim],[6.6,r+.35,trim],[8.2,.2,roof]],now?white:wall,7,-PI/2,PI)
  for(let i=0;i<3;i++){const t=(i-1)*2*PI/7;s.pane(9.1+r*.975*cos(t),v+r*.975*sin(t),1.7,t,1.3,3.1,'r',.2,i===1?glass:0xd8cdb9)}
 }
 if(old){
  // The small flat dome that stood until 1911.
  s.lathe(0,0,[[e+1.4,4.3],[e+3,4.3],[e+3,4.6,trim],[e+3.3,4.6,trim]],wall,8,PI/8)
  s.lathe(0,0,[[e+3.3,4.5],[e+3.9,4.9],[e+4.8,4.5],[e+5.7,3],[e+6.4,1.2],[e+7,.4],[l.low,.12]],cap,16);s.cross(0,0,l.low-.1,2.2)
 }else{
  s.lathe(0,0,[[e+.8,6.5],[e+2.4,5.9]],roof,8,PI/8)
  s.lathe(0,0,[[e+2.2,5.7],[e+3.2,5.7],[e+3.2,5.45],[e+7.4,5.45],[e+7.4,5.7,trim],[e+8.5,6,trim],[e+8.8,6,trim]],white,8,PI/8)
  s.ring(0,0,e+3.7,5.47,8,PI/8,1.3,2.9,'r',.3)
  s.lathe(0,0,[[e+8.8,5.9],[e+9.6,6.6],[e+10.6,6.6],[e+11.9,5.4],[e+12.9,3.2],[e+13.6,1.8],[e+14.6,.7],[e+15,.75],[e+15.3,.12]],cap,16);s.cross(0,0,e+15.2,l.cross-e-15.2)
 }
 const tone=now?0x74c4c4:wall,w=-15.2
 s.box(-15.8,0,0,7.8,17,l.porch-.6,tone);s.box(-15.8,0,l.porch-.6,8.2,17.4,.6,trim);rings(s,-15.8,0,[[l.porch,4.1,8.7],[l.porch+1.4,3.3,3.3]],roof)
 s.pane(-19.7,0,.2,PI,2.4,4.2,'r',.35,0x5b3a28);s.row(-19.7,0,1.8,PI,2,10.4,1.3,2.7,'r',.25)
 for(const a of [-1,1])s.row(-16,a*8.5,1.8,a*PI/2,2,3.4,1.2,2.7,'r',.25)
 if(!belfry)return s
 const p=l.porch
 s.box(w,0,p,6.8,6.8,5.6,tone);s.box(w,0,p+5.2,7.4,7.4,.5,trim)
 for(const t of [PI,PI/2,-PI/2])s.row(w+3.4*cos(t),3.4*sin(t),p+2,t,2,1.2,.75,2.1,'r',.2)
 for(const a of [-1,1])for(const b of [-1,1])s.box(w+a*3.3,b*3.3,p+.8,.6,.6,4.4,trim)
 const y=p+5.7
 // Before 1897 the second tier was another one, unknown: a plain shaft with a low roof.
 if(form==='low'){s.box(w,0,y,5.2,5.2,5.4,tone);s.box(w,0,y+5,5.7,5.7,.4,trim);for(const t of four)s.pane(w+2.6*cos(t),2.6*sin(t),y+.8,t,1.6,3.4,'r',.2);s.lathe(w,0,[[y+5.4,4],[y+8,.2]],roof,4,PI/4);s.cross(w,0,y+7.8,2.2);return s}
 s.lathe(w,0,[[y,3.45],[y+.9,3.45],[y+.9,3.2],[y+6.3,3.2],[y+6.3,3.55,trim],[y+6.9,3.8,trim]],tone,8,PI/8)
 s.ring(w,0,y+1.3,3.22,8,PI/8,1.25,4,'r',.25);for(let i=0;i<8;i++){const t=PI/8+i*PI/4;s.lathe(w+3.15*cos(t),3.15*sin(t),[[y+.9,.28],[y+6.3,.28]],trim,4)}
 s.lathe(w,0,[[y+6.9,3.75],[y+8.2,2.7],[y+13.4,.75]],roof,8,PI/8);s.ring(w,0,y+7,3.35,8,PI/8,1.7,1.7,'k',0,cap)
 s.lathe(w,0,[[y+13.2,.8],[y+14.8,.7],[y+14.9,.95]],trim,8);onion(s,w,0,y+14.9,.9,now?gold:cap,8);s.cross(w,0,y+16.9,l.tower-y-16.9)
 return s
}
// u runs south from the street front to the apse. The rebuilding of 2005-2008 is in temples.js.
function oldBlack(form){
 const s=new Solid(181.5,777,PI/2),l=levels[525],old=form==='light',e=l.eaves,wall=old?0xe8e2d2:0xd9c08e,roof=old?0x5b6265:0x6d6256,lead=old?0x596064:0x4a4b4c
 s.box(12.6,0,0,15,10.8,.8,0xbfb09a);s.box(12.6,0,.8,14.6,10.4,e-.8,wall);s.box(12.6,0,4.1,14.9,10.7,.3,trim);s.box(12.6,0,e-.4,15.2,11,.4,trim)
 for(const a of [-1,1]){s.row(13.4,a*5.2,1.4,a*PI/2,5,2.6,1,2,'',.16);s.row(14.6,a*5.2,5,a*PI/2,4,2.6,.9,1.5,'',.1);s.row(7.2,a*5.2,5,a*PI/2,2,.9,.6,1.6,'r',.1)}
 rings(s,12.6,0,[[e,7.7,5.6],[e+.9,5.2,5]],roof)
 // Low octagon under the great ribbed dome.
 s.lathe(13.6,0,[[e,5.5],[e+1.4,5.5],[e+1.4,5.8,roof],[e+1.6,5.8,roof],[e+1.6,form==='ruin'?0:5]],form==='ruin'?0xb59a6c:wall,8,PI/8)
 if(form!=='ruin'){
  s.dome(13.6,0,e+1.6,5,l.dome-e-1.6,lead,20,0,2*PI,.3)
  if(old){s.lathe(13.6,0,[[l.dome-.1,.7],[l.dome+1.5,.7],[l.dome+1.5,.95],[l.dome+1.8,.95],[l.dome+2.7,.08]],trim,8);s.crescent(13.6,0,l.dome+2.6,l.dome+4,.22)}
 }else for(const [u,v,a] of [[12,-1,.7],[13.8,.6,-.5]])s.quad([u-1.6,e+1.6,v],[u+1.6,e+1.6+a*2,v],[u+1.6,e+1.8+a*2,v],[u-1.6,e+1.9,v],0x33302c)
 // One storey with the apse at the south end.
 s.box(21.4,0,0,3.2,10.8,4.1,wall);s.box(21.4,0,3.8,3.5,11.1,.35,trim);s.roof(21.4,0,11.1,3.5,4.15,.8,roof,1.5,1.5,roof,true)
 s.lathe(22.9,0,[[0,2.3],[3.8,2.3],[3.8,2.55,trim],[4.2,2.55,trim]],wall,10,-PI/2,PI);s.dome(22.9,0,4.2,2.5,1.9,lead,10,-PI/2,PI)
 for(const v of [-3.8,3.8])s.pane(23,v,1.2,0,1,2.1,'',.16)
 for(const a of [-1,1])s.pane(21.4,a*5.4,1.2,a*PI/2,1,2.1,'',.16)
 // Corner rooms on both sides of the entrance.
 for(const a of [-1,1]){s.box(2.9,a*3.9,0,5,3,3.9,wall);s.box(2.9,a*3.9,3.7,5.2,3.2,.25,trim);s.roof(2.9,a*3.9,5.3,3.3,3.95,1.3,roof,1.6,.2);s.pane(.4,a*3.9,1.2,PI,1,2.1,'',.16);s.row(2.9,a*5.4,1.2,a*PI/2,2,2.2,.9,2.1,'',.16)}
 s.box(2.7,0,0,5.2,4.9,e,wall)
 if(!old){
  s.box(2.7,0,e-.35,5.6,5.3,.35,trim);s.roof(2.7,0,5.8,5.5,e,1.1,roof,2.6,2.6)
  s.pane(.1,0,1.1,PI,1.4,2.1,'',.16);s.pane(.1,0,4.9,PI,.9,1.7,'',.1);s.box(4.4,-3.2,3.9,.8,.8,e-2.4,0xb58c66)
  return s
 }
 s.pane(.1,0,.1,PI,1.9,3.9,'r',.15,0x2b2420);s.pane(.1,0,5.5,PI,.9,1.4,'',.12);s.box(2.7,0,e-.4,5.6,5.3,.4,trim)
 s.box(2.7,0,e,4.7,4.7,l.stage-e-.2,wall);for(let i=0;i<5;i++)s.box(2.7,0,e+.7+i*.95,4.8,4.8,.12,0xcfc8b8)
 for(const t of four)s.pane(2.7+2.42*cos(t),2.42*sin(t),9.6,t,.9,1.6,'',.1)
 s.box(2.7,0,l.stage-.2,6.2,6.2,.25,dark)
 for(const a of [-1,1])for(const [w,d,u,v] of [[6,.07,0,a*3],[.07,6,a*3,0]]){s.box(2.7+u,v,l.stage+1,w,d,.08,dark);for(let i=0;i<8;i++)s.box(2.7+(u||(i-3.5)*.82),v||(i-3.5)*.82,l.stage+.05,.05,.05,.95,dark)}
 s.lathe(2.7,0,[[l.stage,2],[l.balcony-1.2,1.9],[l.balcony-.3,2.35]],wall,8,PI/8);s.ring(2.7,0,l.stage+.7,2,8,PI/8,.7,2.3,'k',.13)
 s.lathe(2.7,0,[[l.balcony,1.6],[l.shaft-1.6,1.6],[l.shaft-.4,2,trim],[l.shaft,2.1,trim]],wall,12);s.rail(2.7,0,l.balcony,2.6,8,dark,1,PI/8)
 s.around(2.7,0,l.balcony+.1,1.58,.75,2.1,'r',.12)
 s.lathe(2.7,0,[[l.shaft,2.3],[l.shaft+.5,1.6],[l.cap-.9,.6],[l.cap,.15],[l.cap+.4,.32],[l.cap+.8,.08]],lead,12);s.crescent(2.7,0,l.cap+.7,l.spire,.25)
 return s
}
// Until the 1990s only the southern half stood, with the minaret over its north
// front. The northern half repeats it, so the new minaret is in the middle.
function caucasian(form){
 const s=new Solid(1897.7,527.2,1.62),l=levels[3559],e=l.eaves,twin=form==='twin',house=form==='house',wall=twin?0xb0605a:0x9c5a45,edge=twin?0x9b4f4b:0x87493a
 const block=(a,b)=>{
  const u=(a+b)/2,w=b-a
  s.box(u,0,0,w,12.2,.9,twin?0xc9b38c:edge);s.box(u,0,.9,w-.2,12,e-.9,wall);s.box(u,0,5.7,w+.05,12.3,.4,edge);s.box(u,0,e-1.5,w+.05,12.3,.3,edge);s.box(u,0,e-.3,w+.3,12.6,.3,edge)
  for(const c of [-1,1]){
   for(let i=0;i<5;i++)for(const [y,h,k] of [[2,2.9,'r'],[6.9,1.45,'o']])s.pane(u+(i-2)*w/5.4,c*6,y,c*PI/2,1.35,h,k,.28,glass,edge)
   for(let i=0;i<6;i++){const p=u+(i-2.5)*w/5.4;s.box(p,c*6.05,.9,.55,.35,e-1.2,edge);if(i%5===0||!twin)s.box(p,c*5.95,e,.7,.6,.8,edge)}
   for(let i=0;i<5;i++)s.box(u+(i-2)*w/5.4,c*5.95,e,.8,.35,.45,wall)
  }
  // Curved metal roof with a scalloped edge, set back behind the parapet.
  rings(s,u,0,[[e,w/2-1.4,4.7],[e+.5,w/2-1.4,4.7],[e+.5,w/2-1.8,4.3],[e+1.1,w/2-1.8,4.3],[e+1.2,w/2-1.5,4.6],[e+2.1,w/2-2.2,3.8],[e+2.8,w/2-3.2,2.7],[e+3.3,w/2-4.8,1.2]],tin)
  s.lathe(u,0,[[e+3.2,.95],[e+3.8,.3],[e+4.2,.5],[e+4.6,.12]],tin,8)
  if(house)s.box(u,0,e+4.5,.08,.08,4.6,dark);else s.crescent(u,0,e+4.5,e+6.6,.3)
 }
 const front=(u,t)=>{s.row(u,0,2,t,2,8.4,1.5,2.9,'r',.3,glass,edge);s.row(u,0,6.9,t,2,8.4,1.5,1.5,'o',.3,glass,edge);for(let i=0;i<6;i++)s.box(u-.15*cos(t),(i-2.5)*2,e,.35,.8,.45,wall)}
 const m=twin?-.2:1.4
 if(twin)block(-15.6,-1.6)
 block(twin?1.2:-1.4,15.4);front(15.3,0)
 if(house){s.box(16.6,.8,0,2.4,4.6,5.2,0xa8795f);s.roof(16.6,.8,4.8,2.7,5.2,.7,tin,.1,.1,tin,true);for(const v of [-3,2.4])s.box(13.8,v,e,.7,.7,2,white)}
 else{
  s.lathe(15.3,0,[[0,2.75],[5.7,2.75],[5.7,2.95,edge],[6.1,2.95,edge],[6.1,2.75],[7.6,2.75],[7.6,3,edge],[8,3,edge]],wall,10,-PI/2,PI);s.dome(15.3,0,8,2.95,1.9,tin,10,-PI/2,PI)
  s.pane(18.02,0,2,0,1.3,2.9,'r',.25,glass,edge)
 }
 if(twin){
  front(-15.5,PI)
  // The middle bay with the entrance stands out towards the street.
  s.box(m,0,0,3.4,12.9,e+.9,wall);s.box(m,0,e+.5,3.7,13.2,.4,edge)
  for(const c of [-1,1]){s.pane(m,c*6.45,.4,c*PI/2,2.2,4.4,'k',.4,0x5b3a28,edge);s.pane(m,c*6.45,6.4,c*PI/2,2.4,1.6,'f',.3,glass,edge)}
  for(const a of [-1,1])for(const b of [-1,1])s.lathe(a*15.3,b*5.8,[[e,.45],[e+.7,.7,edge],[e+1.9,.45,leaf],[e+2.7,.05]],white,6)
 }else{
  // Three portals with star windows on the river front, known from one postcard.
  s.row(-1.35,0,.3,PI,3,3.8,2.5,3.9,'',.2,0x3c2a22,edge);s.row(-1.35,0,4.6,PI,3,3.8,3,2.6,'f',.35,glass,edge)
  for(let i=0;i<4;i++)s.box(-1.35,(i-1.5)*3.8,.9,.45,.6,e-.6,edge)
 }
 if(house)return s
 const r=twin?1.75:2.4,b=l.balcony-(twin?.3:0)
 s.lathe(m,0,[[e,r],[b-.9,r],[b-.2,r+.5,edge]],wall,8,PI/8);s.lathe(m,0,[[b,r-.1],[l.shaft-1.3,r-.1],[l.shaft-.4,r+.45,edge],[l.shaft,r+.5,edge],[l.shaft,0]],wall,8,PI/8)
 s.rail(m,0,b,r+1.5,8,twin?tin:edge,1,PI/8);s.ring(m,0,e+1.6,r+.02,8,PI/8,.7,2.2,'r',.13,twin?glass:edge,edge);s.ring(m,0,b+.2,r-.06,8,PI/8,.95,3.2,'r',.16,twin?0x241d1a:edge,edge)
 if(twin){s.lathe(m,0,[[l.shaft,r+.55],[l.shaft+.9,r+.2],[l.shaft+2,1],[l.shaft+2.9,.25]],0x6f9893,8,PI/8);s.crescent(m,0,l.shaft+2.8,l.finial-2.2,.3)}
 else{s.lathe(m,0,[[l.shaft,1.75],[l.shaft+.6,1.75],[l.shaft+1.3,2],[l.shaft+2.2,1.8],[l.shaft+3,1],[l.shaft+3.5,.25]],tin,12);s.crescent(m,0,l.shaft+3.4,l.finial,.35)}
 return s
}
export const shrines={1460:kazan,1775:nativity,525:oldBlack,3559:caucasian}
