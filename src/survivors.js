// Churches that outlived the closures and stood as plain houses here: the monastery
// church of the Presentation, the church of the Sign, the cemetery church of St John,
// the Catholic church, and the corner tower of the Transfiguration monastery. Shapes
// by year are named in dated.js. Lengths in metres, every height is by eye from the
// photographs named there, ±20 %, scaled by the width of the contour.
import {Solid} from './temples'
import {rings,onion,small} from './shrines20'
const {PI,sin,cos}=Math
export const levels={
 3525:{eaves:9.6,gable:14.4,tiers:17,side:22,drum:24,cross:33.5},
 727:{eaves:11.5,quad:14.2,side:18,drum:21,bells:30,cross:28.6,tower:36},
 1615:{eaves:4.2,drum:8.6,dome:11.4,cross:14,shaft:9,bells:12.2,tower:17.6},
 27927:{eaves:11.5,tier:16,tower:20,drum:17,dome:20.4,cross:24},
 1813:{belt:4.3,eaves:8.5,tent:15.2,vane:17.4}
}
const trim=0xfaf7ee,glass=0x2d3b45,gold=0xf0bb45,tin=0x7f918d,four=[0,PI/2,PI,-PI/2],signs=[-1,1]
// Half drum of an apse under half a cone.
const apse=(s,u,v,r,h,wall,edge,roof,rise)=>{
 s.lathe(u,v,[[0,r],[h-.7,r],[h-.7,r+.25,edge],[h,r+.25,edge]],wall,8,-PI/2,PI)
 s.lathe(u,v,[[h,r+.2],[h+rise*.6,r*.65],[h+rise,0]],roof,8,-PI/2,PI)
}
// Shapely brick and five crowded domes over two tiers of round gables. The closed
// church was a grain store, its domes stayed: they are on photographs of 1984 and 1987.
function monastery(form,plan){
 const s=new Solid(2112.4,110,.055),l=levels[3525],e=l.eaves,now=form==='gold',wall=now?0xbd6d51:0xb0795f,edge=now?0xdfb67e:0xc4977a,roof=now?0x4d4a4a:0x6c7472,cap=now?gold:tin,little=now?0xb5563f:tin
 s.box(0,0,0,18.6,19.6,1.2,edge);s.box(0,0,1.2,18.2,19.2,e-1.2,wall);s.box(0,0,e-.6,18.9,19.9,.6,edge,roof);s.box(0,0,4.6,18.4,19.4,.3,edge)
 // One great arch on each side, a barrel roof runs back from it to the tiers.
 for(const t of four){
  const c=Math.round(cos(t)),d=Math.round(sin(t)),out=c?9.1:9.6,at=o=>[c*(out+o),d*(out+o)]
  s.pane(...at(-.05),e-.2,t,11,l.gable-e+.2,'f',.6,wall,edge)
  s.vault(c*(out/2+1),d*(out/2+1),out-2.2,e-.1,5.5,roof,wall,!c)
  s.pane(...at(.05),e+2.9,t,1.9,1.9,'o',.3,wall,edge)
  if(c<0)continue
  if(!c)s.row(...at(0),2.2,t,3,2.4,1.3,6.6,'r',.25,glass,edge)
  for(const k of signs)s.row(c?out:k*7,c?k*7.2:d*out,2.4,t,1,1,1.4,4.6,'r',.25,glass,edge)
 }
 for(const a of signs)for(const b of signs)s.box(a*8.7,b*9.2,1.2,1.1,1.1,e,edge)
 // Tiers of round gables.
 s.box(0,0,e,13,13,3.4,wall);s.box(0,0,e+3.4,10.6,10.6,l.tiers-e-3.4,wall)
 rings(s,0,0,[[e+3.4,6.5,6.5],[e+3.8,5.3,5.3]],roof);rings(s,0,0,[[l.tiers,5.3,5.3],[l.tiers+.7,2.5,2.5]],roof)
 for(const t of four){const c=Math.round(cos(t)),d=Math.round(sin(t));s.row(c*6.5,d*6.5,e+1.9,t,4,3.1,2.8,1.9,'f',0,edge);s.row(c*5.3,d*5.3,l.tiers-1.6,t,3,3.3,3,2,'f',0,edge)}
 for(const a of signs)for(const b of signs){
  const u=a*3.5,v=b*3.5
  s.lathe(u,v,[[l.tiers,1.25],[l.side-.6,1.25],[l.side,1.6,edge]],wall,8,PI/8)
  s.around(u,v,l.tiers+1.4,1.16,.7,2.4,'r',.14,glass,edge);onion(s,u,v,l.side,1.35,little,8);small(s,u,v,l.side+3.1,2.2)
 }
 s.lathe(0,0,[[l.tiers,2.5],[l.drum-.9,2.5],[l.drum-.5,2.95,edge],[l.drum,2.95,edge]],wall,12,PI/12)
 for(let i=0;i<8;i++){const t=i*PI/4;s.pane(2.45*cos(t),2.45*sin(t),l.tiers+1.6,t,.95,3.6,'r',.18,glass,edge)}
 onion(s,0,0,l.drum,2.55,cap,14);s.cross(0,0,l.drum+5.9,l.cross-l.drum-5.9)
 apse(s,9,0,4.6,7.6,wall,edge,roof,2.2)
 for(let i=0;i<3;i++){const t=(i-1)*PI/4;s.pane(9+4.5*cos(t),4.5*sin(t),2.4,t,1.2,3.4,'r',.25,glass,edge)}
 // Porch under a tent roof with a dome of its own.
 s.box(-14.2,-.6,0,10,6.3,4.8,wall);s.box(-14.2,-.6,4.3,10.4,6.7,.5,edge);s.roof(-13.4,-.6,8.6,6.7,4.8,2,roof,0,0,wall)
 s.lathe(-17,-.6,[[4.8,3.2],[8.2,.6]],roof,4,PI/4);onion(s,-17,-.6,8.1,.8,now?gold:tin,8);small(s,-17,-.6,9.9,1.3)
 s.pane(-19.2,-.6,.3,PI,2,3.4,'r',.4,0x5b3a28,edge);for(const k of signs)s.row(-14.2,-.6+k*3.15,1.6,k*PI/2,3,2.7,1.1,2.1,'r',.2,glass,edge)
 return s
}
// Red brick after the only full photograph, from the south-east. Since 1930 a gable
// roof lies over everything, the street wall is plastered, the west one is bare brick.
function sign(form){
 const s=new Solid(367.7,270,-.03),l=levels[727],e=l.eaves,old=form==='domes',wall=0xa3634e,edge=old?0xba7f68:0xf1ede2,street=old?wall:0xecd3a8,dome=old?0xa9b0b0:0x7d4a38,brick=old?edge:0xb57a62
 const L=28.4,W=24,c=-2
 s.box(c,0,0,L+.4,W+.4,1.6,old?0x8b4735:0xe6e0d4);s.box(c,0,1.6,L,W,e-1.6,wall)
 for(const k of signs){
  const t=k*PI/2,v=k*W/2,paint=k>0?street:wall,line=k>0?edge:brick
  if(!old&&k>0)s.box(c,v+.02,1.6,L,.12,e-1.6,paint)
  s.box(c,v,e-.9,L+.5,.8,.9,line,edge)
  for(const u of [-15.6,-9.4,2,8.2,11.6])s.box(u,v+k*.1,1.6,1.3,.5,e-2.4,line)
  if(old){const f=k>0?.3:0;s.row(-3.7,v,2.6,t,3,2.7,1.4,6,'r',f,glass,edge);s.row(5.1,v,2.6,t,2,2.2,1.2,5.4,'r',f,glass,edge);s.row(-12.7,v,2.6,t,2,2,1.1,4.6,'r',f,glass,edge)}
  // Two storeys were put in for the workshops.
  else{for(const y of [2.6,6.8]){s.row(-3.7,v+k*.08,y,t,4,2.4,1.4,y>5?2.4:1.8,'',0);s.row(-12.7,v+k*.08,y,t,2,2.2,1.3,y>5?2.4:1.8,'',0)};s.row(5.1,v+k*.08,6.8,t,2,2,1.4,2.6,'',0)}
 }
 // West front.
 for(const v of [-11.4,-4,4,11.4])s.box(c-L/2-.1,v,1.6,.5,1.3,e-2.4,brick)
 for(const y of [2.4,6.6])for(const v of [-7.7,7.7])s.row(c-L/2,v,y,PI,2,2.8,1.4,2.7,'r',.25,glass,brick)
 s.row(c-L/2,0,6.6,PI,2,2.2,1.2,2.6,'r',.25,glass,brick);s.pane(c-L/2,0,.3,PI,2.6,4.4,'r',.4,0x5b3a28,brick);s.box(c-L/2,0,e-.9,.8,W+.4,.9,brick)
 for(const [v,r] of [[-8,3.7],[0,4],[8,3.7]]){
  const paint=v<0?wall:street,line=v<0?brick:edge
  apse(s,12.1,v,r,9.4,paint,line,dome,2)
  for(let i=0;i<5;i++){const t=(i-2)*PI/5.4;s.pane(12.1+r*1.04*cos(t),v+r*1.04*sin(t),9.4,t,1.7,.95,'f',0,line)}
  for(let i=0;i<3;i++){const t=(i-1)*PI/4;if(v*sin(t)<0)continue;s.pane(12.1+r*.98*cos(t),v+r*.98*sin(t),3,t,1.3,3.6,'r',.3,glass,line)}
 }
 if(!old){s.roof(c,0,L+.9,W+.9,e,5,0x7a7470,0,2.2,0xa07c5c);s.pane(c-L/2-.45,0,e+2.2,PI,1.6,.9,'',0);return s}
 s.box(c,0,e-.05,L,W,.1,dome)
 // Street gables: a wide one before the domes, a lower one at the west end.
 for(const k of signs){
  s.pane(-3.7,k*W/2,e-.2,k*PI/2,10,5,'k',.5,wall,edge);s.roof(-3.7,k*8.6,6.8,9,e,3.7,dome,0,0,wall,true)
  s.pane(-12.7,k*W/2,e-.2,k*PI/2,5.4,3,'k',.4,wall,edge);s.row(5.1,k*W/2,e,k*PI/2,3,2.2,2,1.3,'f',0,edge)
 }
 const u=2.6,o=5.4
 s.box(u,0,e,17,18,l.quad-e-1,wall);s.box(u,0,l.quad-1.5,17.5,18.5,.5,edge);rings(s,u,0,[[l.quad-1,8.6,9.1],[l.quad+.6,4,4]],dome)
 for(const t of four){const x=Math.round(cos(t)),z=Math.round(sin(t));s.row(u+x*8.55,z*9.05,l.quad-1.2,t,4,4,3.6,1.9,'f',0,edge)}
 for(const a of signs)for(const b of signs){
  const x=u+a*o,z=b*5.9
  s.lathe(x,z,[[l.quad-1,1.85],[l.side-.7,1.85],[l.side-.2,2.25,edge],[l.side,2.25,edge]],wall,8,PI/8)
  s.around(x,z,l.quad+.5,1.74,1,2.2,'r',0);onion(s,x,z,l.side,1.95,dome,8);small(s,x,z,l.side+4.4,2.1)
 }
 // The middle dome is a ribbed helmet.
 s.lathe(u,0,[[l.quad-1,3.5],[l.drum-.9,3.5],[l.drum-.4,3.95,edge],[l.drum,3.95,edge]],wall,10)
 for(let i=0;i<6;i++){const t=PI/6+i*PI/3;s.pane(u+3.42*cos(t),3.42*sin(t),l.quad+1.2,t,1.1,4,'r',.2,glass,edge)}
 s.lathe(u,0,[[l.drum,3.9],[l.drum+1,4.1],[l.drum+2.1,3.7],[l.drum+3.1,2.7],[l.drum+3.8,1.5],[l.drum+4.7,.55],[l.drum+5.5,.12]],dome,10);s.cross(u,0,l.drum+5.4,l.cross-l.drum-5.4+1)
 // Bell tower over the entrance, seen on two street views only.
 const m=-12
 s.box(m,0,e,7.4,7.4,6,wall);s.box(m,0,e+5.6,8,8,.6,edge);for(const t of four)s.pane(m+3.7*cos(t),3.7*sin(t),e+1.2,t,2,3.4,'r',.3,glass,edge)
 const y=e+6.2
 s.lathe(m,0,[[y,3.5],[y+5.6,3.5],[y+6,3.9,edge],[y+6.6,3.9,edge],[y+8,2.2,wall]],wall,8,PI/8);s.ring(m,0,y+.8,3.52,8,PI/8,1.6,4,'r',0,0x241d1a);s.ring(m,0,y+6.4,3.7,8,PI/8,2.4,1.5,'f',0,edge)
 s.lathe(m,0,[[y+7.6,1.75],[l.bells-.5,1.75],[l.bells,2.15,edge]],wall,8,PI/8);s.around(m,0,y+8.8,1.64,.7,2.2,'r',.15,glass,edge)
 onion(s,m,0,l.bells,1.65,dome,8);small(s,m,0,l.bells+3.7,l.tower-l.bells-3.7)
 return s
}
// The Gubin burial chapel, stone, at the east end. The timber nave with the belfry was
// added in 1946-1947 against the ban of the city, the north aisle in 1958-1959.
function cemetery(form){
 const s=new Solid(4075.5,467),l=levels[1615],e=l.eaves,alone=form==='chapel',blue=form==='blue'
 const stone=alone?0xd3c7b0:blue?0x9fc7cf:0x705347,wall=blue?0x4f9fca:0x705347,edge=alone?0xe9e1d0:0xf0eee6,roof=blue?0x86b7c6:0x8d9797,cap=alone?0x59636a:blue?0x67a9cc:0x1fa07e
 const u=6.6
 s.box(u,0,0,8.4,8.8,.7,0xb8ad9c);s.box(u,0,.7,8,8.4,e-.7,stone);s.box(u,0,e-.4,8.5,8.9,.4,edge);rings(s,u,0,[[e,4.2,4.4],[e+1.2,2.6,2.6]],roof)
 apse(s,u+3.9,0,2.6,e-.3,stone,edge,roof,1.1)
 for(const k of signs){s.pane(u,k*4.2,1.3,k*PI/2,1.1,2.1,'r',.2,glass,edge);s.pane(u,k*4.3,e-.5,k*PI/2,3.4,1.8,'f',.25,stone,edge);s.vault(u,k*3.2,2.1,e-.4,1.7,roof,stone,true)}
 for(const k of signs)s.pane(u+3.9+2.55*cos(k*.6),2.55*sin(k*.6),1.3,k*.6,.8,1.8,'r',.18,glass,edge)
 // Eight pairs of arched windows under white hoods.
 s.lathe(u,0,[[e+.8,3],[l.drum-.5,3],[l.drum-.3,3.3,edge],[l.drum,3.3,edge]],stone,8,PI/8);s.ring(u,0,e+1.7,3.02,8,PI/8,1.7,2.1,'r',.2,stone,edge)
 for(let i=0;i<8;i++)s.row(u+2.86*cos(i*PI/4),2.86*sin(i*PI/4),e+1.7,i*PI/4,2,.75,.45,1.3,'r',.06,glass,edge)
 s.dome(u,0,l.drum,3.15,l.dome-l.drum,cap,12);s.lathe(u,0,[[l.dome-.15,.5],[l.dome+.5,.35],[l.dome+.9,.1]],cap,6);s.cross(u,0,l.dome+.7,l.cross-l.dome-.7)
 if(alone){s.pane(u-4,0,.2,PI,1.5,2.8,'r',.25,0x4b3a30,edge);return s}
 const plank=(x,v,w,d)=>{s.box(x,v,0,w+.2,d+.2,.6,0xa39a8c);s.box(x,v,.6,w,d,e-1,wall);s.box(x,v,e-.7,w+.3,d+.3,.4,edge)}
 plank(-3.6,-.6,12.6,9.6);s.roof(-3.6,-.6,13,10.4,e-.3,2.3,roof,0,0,wall)
 for(const [v,t] of [[-5.4,-PI/2],[4.2,PI/2]])s.row(-2.6,v,1.4,t,5,2.1,1,1.9,'',.16,glass,edge)
 // Gables of the vestibule, the door is in the west front.
 plank(-10.2,0,3.4,11);s.roof(-10.2,0,11.4,3.9,e-.3,1.4,roof,1.6,1.6,wall,true)
 for(const v of [-3.7,3.7]){s.roof(-10.6,v,3.2,3.6,e-.3,1.7,roof,0,0,wall);s.pane(-11.9,v,1.4,PI,2.2,1.6,'',.14,glass,edge)}
 s.pane(-11.9,0,.6,PI,1.7,2.5,'',.2,0x5a3b2a,edge)
 // Belfry: a shaft that narrows, an open octagon and an onion dome.
 const m=-9.2,r=2.1
 s.lathe(m,0,[[e-.4,r+.45],[l.shaft-.5,r],[l.shaft-.4,r+.35,edge],[l.shaft,r+.35,edge],[l.shaft,0]],wall,8,PI/8);for(const t of four)s.pane(m+2.1*cos(t),2.1*sin(t),6.6,t,.6,.9,'',.12,glass,edge)
 s.ring(m,0,l.shaft,r,8,PI/8,1.35,.95,'',.08,wall,edge)
 for(let i=0;i<8;i++){const t=PI/8+i*PI/4;s.box(m+(r-.1)*cos(t),(r-.1)*sin(t),l.shaft,.24,.24,l.bells-l.shaft,edge)}
 s.lathe(m,0,[[l.shaft+1.9,0],[l.shaft+1.7,.55],[l.shaft+1,.75]],0x5b4a2c,8)
 s.lathe(m,0,[[l.bells-.45,r-.1],[l.bells-.45,r+.1],[l.bells,r+.35],[l.bells,0]],edge,8,PI/8);onion(s,m,0,l.bells,1.85,cap,12)
 s.cross(m,0,l.bells+4.2,l.tower-l.bells-4.2)
 return s
}
// u runs from the front with the two towers to the apse. The walls never changed, only
// their state: a joiner's shop in 1976, peeling, without a coat of paint.
function catholic(form){
 const s=new Solid(1527,444,.664),l=levels[27927],e=l.eaves,shop=form==='shop',wall=shop?0xb5ab9a:0xf0dcaa,edge=shop?0x9e9484:trim,roof=shop?0x4e4840:0x6e5648,cap=shop?0x45403b:0x5d4a40
 s.box(14.7,0,0,29.2,20,1,edge);s.box(14.7,0,1,28.8,19.6,e-1,wall)
 for(const y of [e-1.9,e-.6])s.box(14.7,0,y,y>e-1?29.7:29.1,y>e-1?20.5:19.9,y>e-1?.6:.25,edge,roof)
 rings(s,16.8,0,[[e,12.6,10],[e+2.2,9,3]],roof)
 for(const k of signs){
  const t=k*PI/2,v=k*9.8
  for(const u of [.8,5.6,9.6,13.6,17.6,22.2,28.2])s.box(u,v+k*.1,1,.9,.4,e-2.9,edge)
  for(const u of [7.6,11.6,15.6,19.9]){s.pane(u,v,1.6,t,1.5,3.7,'r',.35,glass,edge);s.pane(u,v,6.2,t,2.3,1.5,'f',.25,wall,edge)}
  s.pane(3.2,v,1.6,t,1.3,3.4,'r',.3,shop?wall:glass,edge);s.pane(25.2,v,6,t,1.5,1.5,'o',.25,glass,edge)
 }
 // Front: round windows, a niche and a low pediment between the towers.
 for(const v of [-9.2,-5.2,5.2,9.2])s.box(.2,v,1,.5,.9,e-2.9,edge)
 for(const v of [-7.2,0,7.2]){s.pane(.3,v,5.4,PI,1.5,1.5,'o',.4,glass,edge);s.pane(.3,v,.2,PI,v?1.3:2.2,v?3:3.7,'r',.35,v?glass:0x5b3a28,edge)}
 s.pane(.3,0,8,PI,1.6,2.4,'k',.35,wall,edge)
 s.roof(5,0,9.6,9,e,2.5,roof,0,0,wall);s.pane(.15,0,e+.4,PI,2.1,1,'f',.25,glass,edge)
 for(const k of signs){
  const u=3,v=k*7.1
  for(const [y,Y,w] of [[e,l.tier,5],[l.tier,l.tower,4.6]]){
   s.box(u,v,y,w,w,Y-y-.5,wall);s.box(u,v,Y-.5,w+.8,w+.8,.5,edge)
   for(const a of signs)for(const b of signs)s.box(u+a*(w/2-.3),v+b*(w/2-.3),y,.9,.9,Y-y-.5,edge)
   for(const t of four)s.pane(u+w/2*cos(t),v+w/2*sin(t),y+.6,t,1.3,2.8,'r',.3,0x241d1a,edge)
  }
  s.lathe(u,v,[[l.tower,3.7],[l.tower+.5,2.7],[l.tower+1.3,1.9],[l.tower+1.9,.55]],cap,8,PI/8)
  s.lathe(u,v,[[l.tower+1.7,.45],[l.tower+2.8,.45],[l.tower+2.9,.65],[l.tower+3.5,.08]],edge,6);small(s,u,v,l.tower+3.4,1.5)
 }
 const m=20
 s.lathe(m,0,[[e,4.4],[l.drum-.7,4.4],[l.drum-.5,4.85,edge],[l.drum,4.85,edge]],wall,8,PI/8);s.ring(m,0,e+1.3,4.42,8,PI/8,1.3,2.9,'r',.28,glass,edge)
 s.dome(m,0,l.drum,4.5,l.dome-l.drum,cap,16,0,2*PI,.5);s.lathe(m,0,[[l.dome-.1,.55],[l.dome+1.5,.55],[l.dome+1.6,.75],[l.dome+2.3,.1]],edge,8);small(s,m,0,l.dome+2.2,l.cross-l.dome-2.2)
 apse(s,29,0,5.1,e-.4,wall,edge,roof,1.8)
 for(let i=0;i<3;i++){const t=(i-1)*PI/4;s.pane(29+5.05*cos(t),5.05*sin(t),i===1?5.4:4.6,t,1.4,i===1?1.4:2.6,i===1?'o':'r',.3,glass,edge)}
 return s
}
// Octagonal tower at the corner of the monastery wall, all that is left of it.
function corner(form,plan){
 const s=new Solid(850.4,-141.5),l=levels[1813],wall=0xefede6,line=0xdedbd2,tile=0x5f8f7c,r=3.75,f=PI/8
 s.lathe(0,0,[[0,r+.15],[.7,r+.1],[.7,r],[l.belt,r-.08],[l.belt,r+.12,line],[l.belt+.3,r+.12,line],[l.belt+.3,r-.15],[l.eaves-.75,r-.25],[l.eaves-.75,r-.15,tile],[l.eaves-.25,r-.15,tile],[l.eaves-.25,r+.15,line],[l.eaves,r+.15,line],[l.eaves+.1,r-.2],[l.tent,.42]],wall,8,f)
 s.lathe(0,0,[[l.tent-.1,.42],[l.tent+.35,.36],[l.tent+.5,.62,tile],[l.tent+.95,.6,tile],[l.tent+1.35,.1,tile]],wall,8,f)
 s.box(0,0,l.tent+1.2,.07,.07,l.vane-l.tent-1.2,gold);s.box(.3,0,l.vane-.55,.6,.06,.4,gold)
 // Windows upstairs in a frame with an ogee of tiles.
 s.ring(0,0,1.5,r,8,f,.8,1.3,'',.16,glass,line)
 for(let i=0;i<8;i+=2){const t=i*PI/4,d=(r-.13)*cos(PI/8);s.pane(d*cos(t),d*sin(t),5.2,t,1.5,2.4,'k',.14,wall,tile);s.pane((d+.08)*cos(t),(d+.08)*sin(t),5.2,t,.75,1.2,'r',.14,glass,line)}
 // Round openings on the tent.
 for(let i=0;i<8;i++){const t=i*PI/4,y=l.eaves+(i%2?1.9:3.4),q=(r-.2-(y-l.eaves)*(r-.6)/(l.tent-l.eaves))*cos(PI/8);s.pane(q*cos(t)-.02*cos(t),q*sin(t)-.02*sin(t),y-.25,t,.5,.5,'o',.1,glass,tile)}
 return s
}
export const survivors={3525:monastery,727:sign,1615:cemetery,27927:catholic,1813:corner}
