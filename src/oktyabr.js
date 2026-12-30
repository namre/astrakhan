// Molodoy Gvardii faces north (+v), Volodarskogo west (+u). Distances are
// estimates from photographs, not elevations. All three forms use one frame.
import {Solid} from './temples'
import {cinemaForm} from './cinemaSite'
const {cos,sin,PI}=Math
const plaster=0xefe8d6,white=0xfffaeb,grey=0xbcb8af,iron=0x3e4548,steel=0x858f90,
 glass=0x37484e,light=0x9cadb1,brown=0x543629,cream=0xffe6af,stone=0xb2a394
// Thin facade details stay in the same mesh as the walls.
function panel(g,x,y,z,w,h,k){
 const a=x-w/2,b=x+w/2
 g.quad([a,y,z],[b,y,z],[b,y+h,z],[a,y+h,z],k)
}
function line(g,x,y,X,Y,z,w,k){
 const f=w*.5/Math.hypot(X-x,Y-y),u=(y-Y)*f,v=(X-x)*f
 g.quad([x+u,y+v,z],[X+u,Y+v,z],[X-u,Y-v,z],[x-u,y-v,z],k)
}
function append(g,part){
 for(let i=0;i<part.p.length;i+=3)g.p.push(...g.at(part.p.slice(i,i+3)))
 for(const c of part.c)g.c.push(c)
}
function steps(g,x,z,w,n,run=.35){
 for(let j=0;j<n;j++)g.box(x,z+run*(j+.5),0,w,run,.145*(n-j),stone,0xd7cec0)
}
function doors(g,x,z,y,w,h,n){
 panel(g,x,y,z,w,h,0x222a29)
 for(let i=0;i<n;i++){
  const u=x+w*((i+.5)/n-.5),d=w/n-.14
  panel(g,u,y+.14,z+.04,d,h-.22,i%2?0x4c5550:0x364043)
  panel(g,u,y+h-.75,z+.055,d,.6,i%2?0x768184:0x637177)
  panel(g,u,y+h-.84,z+.06,d,.095,steel)
  panel(g,u,y+.12,z+.06,.07,h-.94,grey)
  for(const s of [-1,1])panel(g,u+s*.13,y+.85,z+.08,.055,.47,cream)
 }
}
// A glimpse of the winter garden in the darker, lower panes.
function palm(g,x,y,z,r){
 line(g,x-.28,y-r*1.6,x,y,z,.17,0x65594a)
 for(let j=-4;j<=4;j++){
  const a=j*.395,dx=sin(a)*r,dy=(cos(a)-.45)*r
  const p=[x,y,z+.01],q=[x+dx,y+dy,z+.01],v=[x+dx*.6,y+dy*.6+.32*r,z+.01]
  const c=j%2?0x36554a:0x253d33
  g.tri(p,v,[v[0]+.12,v[1]-.34,z+.01],c)
  g.tri(v,[v[0]+.12,v[1]-.34,z+.01],q,c)
  for(let i=1;i<6;i++){
   const t=i/6,u=x+dx*t,h=y+dy*t+.98*t*(1-t)*r
   g.tri([u,h,z+.02],[u+.16,h,z+.02],[u+dx*.14,h-r*.19,z+.02],c)
  }
 }
}
function gardenRoof(g){
 // Cross bracing and a pitched lattice visible above the fascia (PastVu
 // 2610936, 1808665, 542081). Keep the metal against the sky in silhouette.
 const a=-1,b=36.5,w=(b-a)/13,y=13.3,h=4.8,z=-4,d=21
 g.box((a+b)/2,z-d/2,y-.5,b-a,d,h+.46,0xadc4ce,0xc0ccd0)
 for(let i=0;i<=13;i++){
  const u=a+i*w
  g.box(u,z-d/2,y,.145,d+.14,h+.15,steel)
  g.box(u,z+.19,y,.21,.44,h+.18,grey)
  if(i===13)break
  for(const s of [-1,1]){
   const X=u+w/2
   line(g,X,y+h-1.42,X+s*w*.5,y+h,z+.22,.106,iron)
   line(g,X,y+h-1.54,X+s*w*.5,y+h,z+.23,.065,grey)
   for(let j=0;j<3;j++)line(g,X-s*w/2,y+j*1.13,X+s*w/2,y+(j+1)*1.13,z+.095,.061,0x52626d)
  }
  g.box(u+w*.5,z-d/2,y,.052,d+.04,h+.02,steel)
 }
 for(let j=0;j<=4;j++){
  g.box((a+b)/2,z+.02,y+j*h/4,b-a,.16,.1,iron)
  g.box(b+.04,z-d/2,y+j*h/4,.14,d,.1,steel)
 }
 for(let i=0;i<=10;i++)g.box((a+b)/2,z-i*d/10,y,b-a+.18,.08,h+.06,steel)
}
function west(g,late){
 // The stepped attic and six pilasters along Volodarskogo, also seen in
 // the colour postcard reproduced by Arbuz (photos 1 and 16).
 const wing=new Solid(40,0,-PI/2)
 wing.box(32,-.7,0,15,1.4,8.35,0xcbbb9e)
 for(let j=0;j<5;j++){
  const u=26+j*3
  panel(wing,u,1,.04,1.82,5.9,glass)
  for(const y of [2.4,4.6,6])panel(wing,u,y,.08,1.84,.13,grey)
 }
 for(let j=0;j<6;j++){
  const u=24.6+j*2.88
  wing.box(u,.17,0,.92,.44,7.8,plaster)
  wing.box(u,.21,7.37,1.17,.54,.32,white)
  wing.box(u,.25,7.69,1.33,.68,.11,stone)
 }
 for(const [y,w,h] of [[7.8,15.7,.74],[8.65,14,.34],[8.98,10,.39],[9.36,6,.46]])
  wing.box(32,.12,y,w,.76,h,plaster)
 wing.box(32,.25,8.38,15.84,1.1,.31,white)
 if(late){
  wing.box(12.1,-.38,4,24.6,.72,9.58,plaster)
  for(let j=0;j<19;j++)for(let i=0;i<3;i++)
   panel(wing,.65+1.25*j,4.6+2.55*i,.03,.13,2.28,0x797977)
  wing.box(12,-.73,.1,24,.24,3.8,iron)
  for(let i=0;i<7;i++)wing.box(1.7+i*3.4,-.17,0,.35,1.22,3.94,0x494848)
  wing.box(12,.07,3.7,24.7,1.14,1.02,0x595557)
  wing.box(12,.21,12.12,24.6,.53,1.64,white)
 }else{
  for(const u of [5,10,15,20]){
   panel(wing,u,1.2,-.08,2.81,6.27,glass)
   for(let j=-2;j<=2;j++)panel(wing,u+j*.54,1.2,-.03,.07,6.27,steel)
   for(let j=0;j<4;j++)panel(wing,u,1.25+j*1.9,-.03,2.83,.07,grey)
  }
  wing.box(12,-.07,8.49,24.9,.45,.58,plaster)
 }
 append(g,wing)
}
function garden(g,year){
 const charcoal=0x4e4949
 g.box(11.45,-20.3,0,56.7,34.6,11.8,plaster,steel)
 g.box(11.45,-2.36,0,56.7,1.36,4.4,iron)
 g.box(19.25,-1.7,4.34,41.5,3.24,8.92,plaster)
 steps(g,16,-1.45,34,5,.44)
 doors(g,16,-1.55,.72,33.85,3.12,14)
 for(let i=0;i<=7;i++)g.box(-1+i*34/7,-1.18,.7,.25,.84,3.4,steel)
 for(const x of [-.9,33.1]){
  g.box(x,.02,0,1.18,3,.82,0x947f6f)
  g.box(x,.02,.82,1.3,3.12,.1,grey)
 }
 g.box(19.3,-.56,3.82,42.4,2.6,.94,charcoal)
 g.box(19.3,-.56,3.78,42.4,2.6,.074,steel)
 g.box(19.3,-.23,4.74,42.5,2.11,.16,light)
 g.box(19.3,-.29,12.1,42.35,1.62,1.72,white)
 // Seven folded bays of glazing. Alternate reflections and projecting
 // mullions, with a continuous transom on both faces of each fold.
 for(let i=0;i<7;i++){
  const u=1.1+i*4.68
  for(const side of [-1,1]){
   const a=u+2.34,b=a+side*2.34
   const face=(y,h,k,d)=>g.quad([a,y,.61+d],[b,y,d],[b,y+h,d],[a,y+h,.61+d],k)
   face(4.91,7.2,side>0?0x566976:0x798684,0)
   face(4.96,1.18,side>0?0x283933:0x35463c,.027)
   face(9.71,2.4,side>0?0x96a6a8:0xb1c3c6,.025)
   face(9.6,.12,light,.055)
   for(let j=1;j<=3;j++)face(9.8+j*.56,.04,0xcad3ce,.056)
   face(5.02,.08,light,.055)
   g.tri([b,9.57,.026],[b,7.83,.026],[a,9.57,.64],side>0?0x607786:0x74898e)
  }
  for(const [x,z] of [[u,.09],[u+2.34,.66]])g.box(x,z,4.86,.125,.23,7.33,grey)
 }
 g.box(33.86,.09,4.86,.14,.23,7.33,grey)
 for(const [x,y,r] of [[4.8,8.2,2.3],[9,6.65,1.36],[15.4,7.65,2.26],[22.6,8.33,2.24],[28,6.7,1.23],[31,8.1,1.92]])
  palm(g,x,y,.714,r)
 // Four tall recessed slits in the higher eastern volume.
 g.box(-8.6,-7.89,0,14.2,15.76,16.75,white,grey)
 g.box(-8.6,.14,0,14.24,.39,4.75,charcoal)
 doors(g,-9.6,.38,.16,8.3,3.46,4)
 for(let i=0;i<4;i++){
  const u=-14+i*2.31
  g.box(u,.02,4.79,1.29,.34,11.96,iron)
  panel(g,u,5,.23,1.04,5.48,glass)
  for(let j=0;j<3;j++)panel(g,u,5+j*2.63,.24,1.19,.08,steel)
  g.box(u-.91,.24,4.73,.36,.78,12.29,white)
 }
 g.box(-8.56,.39,3.58,14.66,1.72,1.35,charcoal)
 g.box(-8.56,.39,4.88,14.79,1.83,.15,steel)
 gardenRoof(g)
 west(g,true)
 // Blade sign at the corner on the colour view of Volodarskogo.
 if(year<2010){
  const blade=new Solid(40,0,-.96)
  for(const s of [-1,1])blade.box(s*.49,.89,4.87,.057,.12,8.35,iron)
  for(let i=0;i<11;i++)blade.box(0,.89,12.63-i*.756,1.03,.095,.64,0x765040)
  for(const h of [5.06,9.1,12.88])blade.box(0,.35,h,.088,.99,.1,iron)
  letters(blade,'КИНООКТЯБРЬ',0,8.85,.975,.79,.54,true)
  append(g,blade)
 }
}
export function cinemaModel(year){
 const form=cinemaForm(year)
 if(!form)return null
 const g=new Solid(728,-32,PI+Math.atan2(3.6,40))
 // The east end in the view from the fountain (PastVu 542083).
 if(form==='garden'){
  const east=new Solid(-70.44,-24,PI/2)
  east.box(0,-27,-.12,32.8,54.1,5,0xa59c8d)
  east.box(0,-27.5,4.76,32.6,52.4,11.44,0xe5e2d9,grey)
  east.box(0,-26.5,3.8,33.2,54.8,1.21,0x645954,grey)
  east.box(0,-26.5,4.93,33.4,55,.16,white)
  for(let i=0;i<13;i++){
   const u=(i-6)*2.5
   panel(east,u,.38,.1,2.29,3.21,i%2?0x55626a:0x636e70)
   panel(east,u,2.89,.14,2.35,.105,white)
   panel(east,u,.38,.15,.062,2.51,grey)
   east.box(u-1.24,.12,.15,.15,.38,3.65,plaster)
  }
  for(let i=0;i<=26;i++)panel(east,-16.24+i*1.25,5.1,-1.26,.051,11.08,0xb7babe)
  for(let i=1;i<=5;i++)panel(east,0,5.05+i*1.9,-1.24,32.49,.045,0xb7babe)
  east.box(13.71,-1.16,11.54,5.19,.25,2.41,0x664c48)
  for(let j=0;j<3;j++)east.pane(11.98+j*1.7,-1.02,12.05,PI/2,1.26,1.26,'o',.09,0x755750,0x865f4b)
  append(g,east)
  for(let i=0;i<6;i++)panel(g,-64+7.86*i,8.12,-7.65,1.61,1.73,glass)
  garden(g,year)
 }else{
  // Hypothetical rear block on the register outline, no measured elevations.
  g.box(-43.26,-23.94,-.12,54.35,32.95,10.29,0xd1c4aa,steel)
  g.box(-43.26,-23.94,10.17,54.55,33.15,.42,plaster,steel)
  for(let i=0;i<12;i++){
   const u=-67+i*4.28
   panel(g,u,5.75,-7.42,1.56,2,glass)
   panel(g,u,5.7,-7.37,1.72,.14,white)
   panel(g,u,5.78,-7.38,.06,2,grey)
   panel(g,u,7.23,-7.38,1.55,.08,grey)
  }
  if(form==='modern')modern(g)
  else portico(g)
 }
 return g
}
// Fixed Russian lettering is part of the building in both language versions.
// Unit-square strokes for the curved cartouche and the vertical street sign.
const strokes={
 М:['0009549990'],О:['207091987929080120'],Д:['00028090','12197982'],Е:['90000999','0585'],
 Р:['00097998967505'],Н:['0009','9099','0494'],Я:['90992908052595','2500'],Б:['9909007091947505'],Ь:['09007091947505'],К:['0009','0599','3490'],
 И:['09009990'],Т:['0999','5950'],А:['004990','2373']
}
function letters(g,text,x,y,z,w,h,vertical=false){
 for(let i=0;i<text.length;i++){
  const t=i-(text.length-1)/2,cx=vertical?x:x+t*w,cy=vertical?y-t*h*1.4:y-.124*t*t
  for(const path of strokes[text[i]])for(let j=2;j<path.length;j+=2){
   const X=k=>cx+(+path[k]-4.5)*w*.078,Y=k=>cy+(+path[k+1]-4.5)*h/9
   line(g,X(j-2),Y(j-2),X(j),Y(j),z,w*.147,cream)
  }
 }
}
function modern(g){
 const wall=0xe3c798,roof=0x465659,edge=0xfff0cc
 g.box(9.6,-20.4,0,52.2,34,7.88,wall,stone)
 g.roof(9.6,-20.4,52.4,34.3,7.9,2.77,roof,11,11)
 g.box(11,-3.3,0,44,2.25,8.48,wall)
 for(const [h,c] of [[.36,stone],[7.87,edge],[8.46,edge]])g.box(11,-2.14,h,45.2,.37,.24,c)
 for(let i=0;i<7;i++){
  const u=-4.5+i*4.74
  g.pane(u,-2.16,.94,PI/2,2.96,5.65,'r',.24,glass,edge)
  for(const j of [-1,0,1])panel(g,u+j*.69,1,-1.98,.072,j===0?5.5:5.21,cream)
  for(const h of [2.4,4.1,5.12])panel(g,u,h,-1.97,2.96,.07,cream)
  g.box(u,-2,.76,3.54,.47,.23,edge)
  g.box(u-2.32,-2,7.04,.55,.49,1.76,edge)
  g.box(u-2.32,-2,8.72,.89,.76,.16,edge)
 }
 // End pavilion, and the round corner tower next to the portal.
 for(const x of [-10.26,35.27]){
  const y=x<0?8.7:11.92,z=-4.25
  g.lathe(x,z,[[0,3.36],[.68,3.36,stone],[.82,3.18,edge],[y-.73,3.18],[y-.57,3.43,edge],[y,3.38],[y+.1,3.55,roof]],wall,24)
  for(let i=0;i<12;i++){
   const a=PI*i/6
   g.pane(x+cos(a)*3.18,z+sin(a)*3.18,1,a,1.24,2.93,'r',.15,glass,edge)
   g.pane(x+cos(a)*3.18,z+sin(a)*3.18,5.05,a,1.03,2.43,'r',.13,glass,edge)
   g.lathe(x+cos(a+.26)*3.2,z+sin(a+.26)*3.2,[[5.01,.22],[5.16,.13],[7.13,.13],[7.31,.24]],edge,6)
  }
  g.dome(x,z,y+.11,3.28,3.27,roof,24)
  g.lathe(x,z,[[y+3.33,.63],[y+3.67,.31],[y+3.89,.38],[y+4.29,.17],[y+6.04,0]],roof,10)
 }
 // Sculpted entrance front and raised lantern behind the curved parapet.
 const x=26
 g.box(x,-5,0,12.7,10,10.5,wall)
 g.box(36,-22.4,0,6.6,30,7.83,wall,stone)
 for(let i=0;i<7;i++)g.pane(39.3,-10.4-3.87*i,.94,0,2.52,5.63,'r',.21,glass,edge)
 g.box(x,-2,10.5,8,2.97,1.8,brown)
 g.lathe(x,-5,[[10,4.56],[11.3,4.77],[12.5,4.41],[13.2,3.83],[13.62,3.78],[13.86,3.99],[14.09,0]],roof,18)
 for(const s of [-1,1]){
  const u=x+s*5.31
  g.box(u,.19,0,1.91,.73,11.67,wall)
  g.box(u,.34,0,1.98,.78,1.02,stone)
  g.lathe(u,.18,[[11.55,1],[12.22,.91],[12.77,.41],[13.06,.31],[13.35,.67],[13.52,.68],[13.67,.22],[15.4,0]],edge,12)
  g.pane(u,.54,9.54,PI/2,1.31,1.31,'o',.09,brown,edge)
  for(const k of [-1,0,1])line(g,u+k*.29,9.64,u+k*.29,k?7.63:6.78,.61,.09,edge)
  // Recessed bill frame crowned by a lyre.
  g.pane(u,.56,1.72,PI/2,1.28,2.52,'r',.17,brown,edge)
  panel(g,u,1.92,.71,1.04,1.42,0xb6a27c)
  for(const k of [-1,1])line(g,u,4,u+k*.35,5,.64,.18,edge)
 }
 g.pane(x,.01,.05,PI/2,7.44,4.58,'r',.13,brown,edge)
 doors(g,x,.17,.1,3.06,3.73,2)
 for(const s of [-1,1]){
  g.box(x+1.82*s,.23,0,.41,.61,4.18,edge)
  panel(g,x+s*2.85,.21,.23,1.29,2.23,glass)
  for(const h of [1.01,2.43])panel(g,x+s*2.85,h,.25,1.38,.074,stone)
  g.box(x+1.82*s,.27,3.96,.71,.65,.26,edge)
 }
 for(let i=0;i<36;i++){
  const p=(j,r)=>[x+cos(j*PI/18)*r,7.95+sin(j*PI/18)*r*.93,.19]
  g.tri([x,7.95,.19],p(i,3.54),p(i+1,3.54),glass)
  g.quad(p(i,3.54),p(i+1,3.54),p(i+1,3.78),p(i,3.78),edge)
 }
 for(const s of [-1,1]){
  const u=x+s*1.86
  g.pane(u,.49,4.94,PI/2,.83,.83,'o',.09,stone,edge)
  for(let i=0;i<7;i++){
   const a=PI*i*2/7
   line(g,u,5.38,u+.55*cos(a),5.38+.55*sin(a),.69,.13,edge)
  }
  for(const f of [.8,1.28,2.57])panel(g,x+s*f,6.01,.22,.05,4.04,stone)
 }
 for(const s of [-1,1])g.box(x+1.88*s,.29,5.32,.29,.4,5.46,edge)
 for(let i=0;i<16;i++){
  const p=j=>[x+cos(j*PI/8)*(j%2?.58:1.88),8.06+sin(j*PI/8)*(j%2?.76:2.55)]
  line(g,...p(i),...p(i+1),.59,.094,cream)
  if(i%2===0)line(g,x,8.06,...p(i),.55,.058,cream)
 }
 g.pane(x,.57,7.64,PI/2,.84,.84,'o',.12,brown,edge)
 const arch=u=>11.86-.105*u*u+.48*Math.exp(-u*u)
 for(let i=0;i<24;i++){
  const l=-4.22+i*8.44/24,r=l+8.44/24,h=arch(l),k=arch(r)
  g.quad([x+l,10,0],[x+r,10,0],[x+r,k+1,0],[x+l,h+1,0],wall)
  g.quad([x+l,h-.52,.25],[x+r,k-.52,.25],[x+r,k+.57,.25],[x+l,h+.57,.25],0x835b40)
  line(g,x+l,h+.88,x+r,k+.88,.36,.19,edge)
  line(g,x+l,h-.57,x+r,k-.57,.36,.14,edge)
 }
 letters(g,'МОДЕРН',x,11.91,.46,1.12,.73)
 g.pane(x,.42,12.45,PI/2,.79,.79,'o',.16,glass,edge)
}
function portico(g){
 const wall=0xe3cfaa
 g.box(11.5,-19.7,0,56.8,35.5,9.29,wall,grey)
 g.roof(11,-19.7,56.6,35.4,9.31,1.35,steel,13,13)
 g.box(11.5,-1.64,0,56.87,1.48,9.2,wall)
 for(const [y,h,k] of [[0,.5,iron],[8.82,1,plaster],[9.78,.2,white],[10,.22,plaster]])
  g.box(11.6,-1.51,y,57.3,1.95,h,k)
 for(let i=0;i<4;i++){
  const u=.85+i*6.28
  panel(g,u,.74,-.87,5.1,7.62,glass)
  for(let j=-4;j<=4;j++)panel(g,u+j*.53,.77,-.73,.064,7.58,grey)
  for(const y of [2.07,3.76,5.21,6.83,7.83])panel(g,u,y,-.68,5.08,.1,grey)
  g.box(u-3.13,-.77,0,.81,.62,8.98,plaster)
  g.box(u,-.58,.57,5.4,.74,.24,white)
 }
 for(const u of [-8.7,28.96]){
  steps(g,u,.87,10.34,3)
  doors(g,u,-.8,.41,9.75,7.94,4)
  for(const j of [-1.5,-.5,.5,1.5]){
   const x=u+j*2.85
   g.box(x,.45,0,1.24,1.3,.57,iron)
   g.box(x,.45,.56,1,1.09,8.17,white)
   for(let k=-2;k<=2;k++)panel(g,x+k*.18,.81,1.01,.051,7.49,0xc0ad95)
   g.box(x,.45,8.38,1.23,1.26,.32,plaster)
   g.box(x,.45,8.72,1.41,1.47,.24,white)
  }
  g.box(u,-.67,8.89,11.16,4.43,1.19,plaster)
  g.box(u,-.67,9.83,11.57,4.62,.31,white)
  g.roof(u,-.74,4.77,11.5,10.1,2.42,plaster,0,0,wall,true)
  for(const s of [-1,1])for(const dy of [0,.45])
   line(g,u,12.52-dy,u+s*(5.78-dy*1.27),10.02,1.69,.2,white)
  g.pane(u,1.57,9.59,PI/2,1.02,1.02,'o',.17,0x98683d,white)
 }
 const u=36.32,v=-3.95
 g.lathe(u,v,[[9.8,3.23],[10.49,3],[10.59,2.21],[13.48,2.21,wall],[13.65,2.67],[14.03,2.83],[14.38,2.66],[14.5,1.3],[15.17,1.18]],plaster,12)
 for(let j=0;j<6;j++)g.lathe(u+cos(j*PI/3),v+sin(j*PI/3),[[15.15,.18],[18.06,.18]],white,7)
 g.lathe(u,v,[[17.96,1.35],[18.3,1.51],[18.72,.16],[20.6,0]],plaster,6)
 for(let i=0;i<2;i++)g.pane(36.8+i*1.59,-.84,6.96,PI/2,.86,.86,'o',.16,iron,white)
 panel(g,37.61,1.22,-.79,3.69,5.01,brown)
 panel(g,37.61,1.38,-.75,3.39,4.68,cream)
 for(const [y,h] of [[1.94,.19],[2.75,.12],[3.6,.24],[4.32,.12],[5.3,.29]])panel(g,37.61,y,-.71,2.67,h,brown)
 west(g,false)
}
