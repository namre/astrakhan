// Churches pulled down after 1917, outside the plan of the White Town. Shapes follow the
// photographs linked in lostShrines.json, sizes are read by eye, ±20 %. Only the
// length and width of the Baptist cathedral (21 by 6 sazhens) and the height of its belfry
// (16 sazhens) come from the description of 1851.
import L from './lostShrines.json'
export const lost=L
const {PI,sin,cos}=Math
const shade=0xdccdb2,white=0xf1ebdc,trim=0xfffaf0,glass=0x2c4450,dark=0x2a2f33,tin=0x66736f,green=0x55705f,brick=0xa9614a,pale=0xd9b79f
// An eight-pointed cross of three bars, a third of the triangles of the round one.
const gold=0xffbd3f,slim=(f,u,v,y,top)=>{const h=top-y;for(const [e,w,t] of [[0,.09,h],[.36,.42,.09],[.62,.8,.1]])f.box(u,v,y+e*h,.1,w*(e?h*.55:1),t,gold)}
const ball=(f,u,v,y,r,top,k=0xd9ab45)=>{f.lathe(u,v,y,[[0,.08],[r*.6,r],[r*1.2,r],[r*1.9,.08]],k,6);slim(f,u,v,y+r*1.8,top)}
const each=(n,fn)=>{for(let i=0;i<n;i++)fn(i*2*PI/n,i)}
// Kokoshnik or blind lunette: a flat half-ellipse of six triangles.
export function lunette(f,u,v,y,w,h,q,k){
 const s=sin(q),c=cos(q),P=(g,up)=>{const [X,Z]=f.p(u-s*g,v+c*g);return [X,y+up,Z]}
 for(let i=0;i<6;i++)f.g.tri(P(0,0),P(cos(i*PI/6)*w/2,sin(i*PI/6)*h),P(cos((i+1)*PI/6)*w/2,sin((i+1)*PI/6)*h),k)
}
// A vaulted arm: the round gable looks along q, the vault runs back over l metres.
function vault(f,u,v,y,w,l,q,face,roof){
 const R=w/2,s=sin(q),k=cos(q),P=(t,z)=>{const [X,Z]=f.p(u+k*z-s*R*cos(t),v+s*z+k*R*cos(t));return [X,y+R*sin(t),Z]},n=7
 for(let i=0;i<n;i++){
  const a=i*PI/n,b=a+PI/n
  f.g.quad(P(a,0),P(b,0),P(b,-l),P(a,-l),roof)
  f.g.tri([P(0,0)[0]*.5+P(PI,0)[0]*.5,y,P(0,0)[2]*.5+P(PI,0)[2]*.5],P(a,0),P(b,0),face)
 }
}
// Pediment on a wall, with the roof behind it.
function pediment(f,u,v,y,w,h,l,q,roof){
 const s=sin(q),k=cos(q),P=(g,up,z)=>{const [X,Z]=f.p(u+k*z-s*g,v+s*z+k*g);return [X,y+up,Z]}
 f.g.tri(P(-w/2,0,0),P(w/2,0,0),P(0,h,0),trim)
 for(const e of [-1,1])f.g.quad(P(e*w/2,0,.15),P(0,h,.15),P(0,h,-l),P(e*w/2,0,-l),roof)
}
export const lostShrines={
 // The cube with its blind arches and the hexagonal drum are on the view of 1864, still
 // without a belfry. Belfry from 1864, wide aisles and the crown-shaped cupola from 1875.
 nikola(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('cube'),[b,,l,e]=r.get('refectory'),[a,,,o]=r.get('apse'),late=r.has('aisles')
  f.body(u,0,0,w,d,10.7);f.hip(u,0,10.7,w+.9,d+.9,2.7,tin,.42)
  for(let q=0;q<4;q++)for(const t of [-3.4,0,3.4]){const n=q*PI/2,s=w/2+.1;lunette(f,u+s*cos(n)-t*sin(n),s*sin(n)+t*cos(n),8.4,3,1.6,n,shade)}
  f.body(b,0,0,l,e,5.6);f.gable(b,0,5.6,l+.2,e+.9,3.6,tin)
  for(const s of [-1,1])for(const t of [-4,0,4])f.window(b+t,s*e/2,t?1.7:.3,t?1.2:1.9,t?2.4:3.6,s*PI/2)
  f.apse(a-1.8,0,o/2-.4,late?5.8:5);for(const q of [-.8,0,.8])f.window(a-1.8+4.05*cos(q),4.05*sin(q),1.7,1,2.4,q)
  if(late){
   const [s,,m,n]=r.get('aisles'),side=(n-d)/2
   for(const e of [-1,1]){
    f.body(s,e*(d+side)/2,0,m,side,7.3)
    const P=(x,y,z)=>{const [X,Z]=f.p(s+x,e*z);return [X,y,Z]}
    f.g.quad(P(-m/2-.3,7.3,n/2+.4),P(m/2+.3,7.3,n/2+.4),P(m/2-1,8.9,d/2),P(-m/2+1,8.9,d/2),tin)
    for(const x of [-1,1])f.g.tri(P(x*(m/2+.3),7.3,n/2+.4),P(x*(m/2-1),8.9,d/2),P(x*(m/2+.3),7.3,d/2),tin)
    for(const t of [-4,0,4]){f.window(s+t,e*n/2,4.1,1.3,2.5,e*PI/2);f.window(s+t,e*n/2,1,1.1,1.9,e*PI/2,glass,null)}
   }
   f.lathe(s+m/2+1.5,0,7,[[0,.45],[1,.45]],white,8);f.onion(s+m/2+1.5,0,8,.6,10.6,tin)
  }
  f.lathe(u,0,13,[[0,2.9],[.7,2.9],[.7,2.55],[4,2.55],[4,3],[4.4,3],[4.4,2.6],[5.3,2.6],[5.3,2.95],[5.6,2.95]],white,6,PI/6)
  each(6,q=>{f.window(u+2.21*cos(q),2.21*sin(q),14,1.1,2.4,q,late?0xcfd2c8:glass);f.lathe(u+2.65*cos(q+PI/6),2.65*sin(q+PI/6),13.7,[[0,.24],[3.3,.24]],trim,6)})
  if(late){f.lathe(u,0,18.6,[[0,2.75],[.6,3.05],[1.5,3.15],[2.4,2.7],[3.2,1.5],[3.8,.6],[4.6,.12]],tin,12);ball(f,u,0,23,.28,26)}
  else{f.lathe(u,0,18.6,[[0,2.8],[.9,2.4],[1.7,1.3],[2,.65],[3.6,.6]],tin,12);f.onion(u,0,22.1,.6,25,tin)}
  if(!r.has('tower'))return
  const [t,,m]=r.get('tower')
  f.body(t,0,0,m,m,7.4);f.body(t,0,7.4,m-.6,m-.6,8);f.hip(t,0,15.4,m+.2,m+.2,.8,tin,.72)
  each(4,q=>{
   const s=m/2,k=cos(q),n=sin(q)
   pediment(f,t+(s+.05)*k,(s+.05)*n,5.3,m-1,1.7,.3,q,tin)
   f.window(t+s*k,s*n,.3,2.8,4,q);f.window(t+(s-.3)*k,(s-.3)*n,9,2.1,4.4,q,dark)
  })
  f.lathe(t,0,16,[[0,3.1],[.5,3.1],[.5,2.8],[3.4,2.8],[3.4,3.3],[3.9,3.3]],white,8)
  each(8,q=>{f.window(t+2.59*cos(q),2.59*sin(q),16.7,.95,2.3,q,dark);f.lathe(t+2.8*cos(q+PI/8),2.8*sin(q+PI/8),16.5,[[0,.22],[2.9,.22]],trim,6)})
  f.lathe(t,0,19.9,[[0,3.2],[.9,3],[1.9,2.2],[2.6,1.1],[2.7,.75],[4.1,.7],[4.1,1],[4.4,1]],tin,12);f.onion(t,0,24.2,1.05,H,tin)
 },
 // Two equal halves under one roof: two apses, two thin drums, a glazed gallery round
 // the west end and porches on both sides. The old hexagonal belfry rises over the gallery.
 annunciation(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('cube'),[a]=r.get('apse'),[b,,l,e]=r.get('gallery')
  f.body(u,0,0,w,d,12);f.hip(u,0,12,w+1,d+1,2,tin,.4)
  for(const s of [-1,1]){
   for(const t of [-1.9,0,1.9])f.window(u+t,s*d/2,8.4,1.1,2.7,s*PI/2,t?white:glass)
   f.apse(a-2,s*4.1,4.2,8.1);for(const q of [-.65,.25])f.window(a-2+4.2*cos(q*s),s*4.1+4.2*sin(q*s),3.3,1.5,3,q*s)
   const v=s*4.2
   f.lathe(u+1,v,12.6,[[0,1.45],[3.4,1.4],[3.4,1.75],[3.8,1.75]],white,10)
   each(4,q=>f.window(u+1+1.36*cos(q+.4),v+1.36*sin(q+.4),13.7,.5,1.9,q+.4,glass,null))
   f.lathe(u+1,v,16.4,[[0,1.7],[.6,1.6],[1.1,.9],[1.2,.55],[2.2,.5]],tin,10);f.onion(u+1,v,18.3,.85,H,tin)
   // Porch: open arches under a pediment, stairs behind them.
   const [x,z,m,n]=r.get(s>0?'south':'north'),V=z+s*n/2
   f.box(x,z,5.4,m,n,1.1,white);pediment(f,x,V+s*.1,6.5,m+.8,1.6,n,s*PI/2,tin);f.box(x,z,0,m,n,2.2,white)
   for(const t of [-1,1]){f.box(x+t*(m/2-.6),V-s*.6,2.2,1.2,1.2,3.2,white);f.lathe(x+t*1.6,V-s*.6,2.2,[[0,.38],[3.2,.32]],white,8)}
  }
  f.body(b,0,0,l,e,7.6);f.hip(b,0,7.6,l+.9,e+.9,2.6,tin,.35)
  for(const v of [-7.4,-3.7,0,3.7,7.4]){f.window(b-l/2,v,3,2.1,3.6,PI);f.window(b-l/2,v,.8,.9,1.2,PI,glass,null)}
  for(const s of [-1,1]){f.window(b-3,s*e/2,.4,2.8,5.6,s*PI/2);f.window(b+2,s*e/2,3,1.3,2.8,s*PI/2)}
  f.lathe(b,0,9.6,[[0,2.1],[2.5,2],[2.5,2.3],[2.8,2.3],[2.8,1.7],[5,1.6],[5,2],[5.3,2],[6.3,.9],[9,.1]],white,6)
  each(6,q=>f.window(b+1.48*cos(q+PI/6),1.48*sin(q+PI/6),12.7,.8,1.6,q+PI/6,dark,null));f.g.cross(...f.p(b,0),18.4,.45)
 },
 // One long gabled house: only the drum shows where the church stands. After 1865.
 theologian(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('nave'),[a]=r.get('apse')
  f.body(u,0,0,w,d,5.8);f.gable(u,0,5.8,w,d+1.2,3.2,tin);f.sides(u,0,1.8,w-3,d,7,1,2.4)
  f.lathe(a-2.8,0,0,[[0,d/2-.1],[5.8,d/2-.1],[5.8,d/2+.5],[9,.2]],white,14,0);f.lathe(a-2.8,0,5.85,[[0,d/2+.55],[3.2,.2]],tin,14,0)
  for(const q of [-.9,0,.9])f.window(a-2.8+5.3*cos(q),5.3*sin(q),1.8,1,2.4,q)
  for(const v of [-3.4,0,3.4])f.window(u-w/2,v,.4,2,3.6,PI)
  f.gable(u-w/2-1.4,0,3.9,2.8,5,1.2,tin);for(const v of [-2,2])f.box(u-w/2-2.5,v,0,.3,.3,3.9,white)
  f.drum(u+8,0,8,2.1,3.7,8,white,trim);f.lathe(u+8,0,11.7,[[0,2.7],[.4,2.4],[1.2,2.1],[1.9,1.2],[2.1,.55],[2.9,.5]],tin,12);f.onion(u+8,0,14.3,.7,H,tin)
  f.lathe(a-1.6,0,8.4,[[0,.7],[1.5,.65],[1.5,.95],[2,.5]],white,8);f.onion(a-1.6,0,10.3,.55,13.2,tin)
 },
 // Brick and white stone, a cross with round gables, two rows of kokoshniks, five domes;
 // the tented belfry stands to the west behind a short gallery.
 ascension(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('cube'),[a,,,o]=r.get('apse'),stone=0xe5d9c6
  f.body(u,0,0,w,d,12.8,brick,stone)
  for(const s of [-1,1])for(const x of [-1,1])f.box(u+x*w/2,s*d/2,8.6,1,1,.35,stone)
  const arm=(x,v,q)=>{
   const R=4.2,k=cos(q),s=sin(q),[X,V,L,E]=x
   f.body(X,V,0,L,E,8.6,brick,stone);vault(f,X+k*v,V+s*v,8.6,2*R,4.5,q,stone,tin);lunette(f,X+k*(v+.1),V+s*(v+.1),8.6,2*R-1.4,R-.7,q,brick)
   for(const t of [-2.3,0,2.3])f.window(X+k*v-s*t,V+s*v+k*t,3.6,1.1,t?3.4:5.2,q,glass,t?null:stone)
  }
  arm(r.get('south'),1.4,PI/2);arm(r.get('north'),1.4,-PI/2);arm(r.get('west'),1.6,PI)
  for(const s of [-1,1]){
   // Entrance porch with its own little tent.
   const v=s*10;f.box(u,v,0,3,3,2.2,brick);for(const x of [-1,1])for(const z of [-1,1])f.box(u+x*1.25,v+z*1.25,2.2,.5,.5,2.2,stone)
   f.box(u,v,4.4,3.3,3.3,.5,brick);f.lathe(u,v,4.9,[[0,2.1],[2,.35],[2.6,.3]],tin,4,PI/4);ball(f,u,v,7.3,.4,8.9,tin)
  }
  f.lathe(a-2.4,0,0,[[0,o/2],[8.6,o/2],[8.6,o/2+.35],[9.2,o/2+.35]],brick,12,0);f.lathe(a-2.4,0,9.2,[[0,o/2+.3],[1.6,o/2*.8],[2.6,.3]],tin,12,0)
  for(const q of [-.9,0,.9])f.window(a-2.4+4.12*cos(q),4.12*sin(q),3.8,1.1,3.2,q,glass,null)
  // Kokoshniks: five on a side, then three, each row on its own step.
  for(const [y,s,n,h] of [[12.8,w-.2,5,1.6],[14.3,w-3,3,1.6]]){
   f.box(u,0,y,s,s,1.5,brick)
   each(4,q=>{for(let i=0;i<n;i++){const t=((i+.5)/n-.5)*s,m=s/2+.12;lunette(f,u+m*cos(q)-t*sin(q),m*sin(q)+t*cos(q),y,s/n*.94,h,q,stone)}})
  }
  f.hip(u,0,15.8,w-3,w-3,1,tin,.4)
  const head=(x,v,y,R,h,ro,top,k=stone)=>{
   f.lathe(x,v,y,[[0,R],[h-.5,R]],k,8);f.lathe(x,v,y+h-.5,[[0,R*1.18],[.5,R*1.25]],stone,8)
   each(R>1.5?6:4,q=>f.window(x+R*.93*cos(q),v+R*.93*sin(q),y+h*.25,R*.45,h*.5,q,glass,null))
   f.lathe(x,v,y+h,[[0,R*.95],[ro*.55,ro],[ro*1.05,ro*.8],[ro*1.45,ro*.35],[ro*2,.08]],tin,R>1.5?14:8);ball(f,x,v,y+h+ro*1.95,.2,top)
  }
  for(const x of [-1,1])for(const v of [-1,1])head(u+x*3.1,v*3.1,15.2,1,3.6,1.35,24)
  head(u,0,15.8,1.9,6.2,2.5,H,brick)
  const [l,,m,n]=r.get('link');f.body(l,0,0,m,n,6,brick,stone);f.gable(l,0,6,m,n+.4,1.6,tin);f.sides(l,0,2.6,m,n,1,1.2,2.4,glass,stone)
  const [t,,s]=r.get('tower')
  f.body(t,0,0,s,s,6.2,brick,stone);f.box(t,0,6.2,4.4,4.4,5.6,brick)
  each(4,q=>{
   const k=cos(q),z=sin(q)
   vault(f,t+3*k,3*z,6.2,3.4,1.4,q,stone,tin);f.window(t+2.2*k,2.2*z,8,2,3.3,q,dark,null);
   if(k<.5)f.window(t+3*k,3*z,2.4,1,2.2,q,glass,null)
   for(const e of [-1,1])f.box(t+2.1*(k-e*z),2.1*(z+e*k),7.8,.55,.55,3.4,stone)
  })
  f.lathe(t,0,11.6,[[0,2.4],[4,.5],[4,.75],[4.3,.75],[4.3,.45],[5.2,.45]],tin,8);ball(f,t,0,16.6,.62,19.4,tin)
 },
 // Classical church of 1814: a heavy dome with a lantern, false porticoes on the sides,
 // a belfry of two square tiers and a later round one. Iron roofs and aisles by 1869.
 peterpaul(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('cube'),[b,,l,e]=r.get('refectory'),[t,,m]=r.get('tower'),[a,,,o]=r.get('apse')
  f.body(u,0,0,w,d,11.6);f.body(u,0,11.6,w-1.4,d-1.4,2.6);f.sides(u,0,7,w,d,3,1.4,2.8)
  f.lathe(u,0,14.2,[[0,5.7],[.6,5.7],[.6,5.4],[2,5.5],[3.9,4.9],[5.8,3.2],[6.9,1.6]],tin,20,0)
  f.drum(u,0,21,1.4,2.4,8);f.lathe(u,0,23.4,[[0,1.8],[.9,1.4],[1.5,.4],[2,.3]],tin,12);ball(f,u,0,25.3,.38,28.6)
  f.body(b,0,0,l,e,6.6);f.gable(b,0,6.6,l+.2,e+.9,3,tin);f.sides(b,0,2,l,e,3,1.1,2.6)
  f.apse(a-1.8,0,o/2,7.4);for(const q of [-.8,0,.8])f.window(a-1.8+4.4*cos(q),4.4*sin(q),2,1.1,2.9,q)
  for(const n of ['south','north'])if(r.has(n)){
   const [x,v,L,E]=r.get(n),s=Math.sign(v)
   f.body(x,v,0,L,E,6.4);pediment(f,x,v+s*(E/2+.1),6.4,L+.8,1.9,E,s*PI/2,tin)
   for(const g of [-1.5,-.5,.5,1.5])f.lathe(x+g*2.3,v+s*(E/2+.1),.7,[[0,.36],[5.2,.3]],trim,6)
   for(const g of [-2.3,0,2.3])f.window(x+g,v+s*E/2,2,1.1,2.7,s*PI/2)
  }
  f.body(t,0,0,m,m,6.6);f.body(t,0,6.6,m-.4,m-.4,7.2);f.body(t,0,14.6,m-1.8,m-1.8,5.6)
  each(4,q=>{
   const s=m/2,k=cos(q),z=sin(q);if(k<.5)f.window(t+s*k,s*z,.3,2.3,3.9,q,dark)
   pediment(f,t+(s+.1)*k,(s+.1)*z,13.6,m-.2,1.7,3,q,tin);f.window(t+(s-.2)*k,(s-.2)*z,7.8,2,4.4,q,dark)
   for(const g of [-1,1])f.box(t+(s-.2)*k-g*3*z,(s-.2)*z+g*3*k,6.8,.7,.7,6.5,trim)
   f.window(t+(s-.9)*k,(s-.9)*z,15.4,2,3.8,q,dark)
  })
  f.lathe(t,0,20.2,[[0,2.8],[3.4,2.7],[3.4,3.2],[3.9,3.2],[4.5,2.6],[5.6,2.3],[6.6,1.5],[7.1,.5]],white,16);f.lathe(t,0,24.1,[[0,3.22],[.6,2.65],[1.7,2.35],[2.7,1.55],[3.2,.5],[3.6,.3]],tin,16)
  each(4,q=>f.window(t+2.72*cos(q),2.72*sin(q),21,1,2,q,dark));ball(f,t,0,27.5,.42,H)
 },
 // Low cube, a tall octagon with two rows of brick teeth, a lantern under a small helmet
 // cupola, the altar with three shallow bows and carved window frames.
 baptist(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('cube'),[b,,l,e]=r.get('refectory'),[a,,n,o]=r.get('apse'),teeth=(q,y,R,s)=>{const x=R*cos(q),z=R*sin(q);for(const g of [-s,0,s])f.window(u+x-g*sin(q),z+g*cos(q),y,.5,.7,q,trim,null)}
  f.body(u,0,0,w,d,9);f.hip(u,0,9,w+.7,d+.7,.7,tin,.86)
  each(8,q=>{
   const R=4.95,x=R*cos(q),z=R*sin(q);teeth(q,14.6,R,1.2)
   f.window(u+x,z,10.9,1.1,2.5,q,Math.abs(q-PI/4)<.1||Math.abs(q-7*PI/4)<.1?white:glass)
   f.lathe(u+5.33*cos(q+PI/8),5.33*sin(q+PI/8),9.4,[[0,.24],[6.2,.24]],trim,6)
  })
  f.lathe(u,0,9.2,[[0,5.36],[6.2,5.36],[6.2,5.75],[6.7,5.75]],white,8);f.lathe(u,0,15.9,[[0,5.95],[2,1.3]],tin,8)
  f.lathe(u,0,17.8,[[0,1.25],[.3,1.1],[2.7,1.1],[2.7,1.6],[3,1.7]],white,8);each(8,q=>f.window(u+1.02*cos(q),1.02*sin(q),18.4,.4,1.6,q,glass,null))
  f.lathe(u,0,20.8,[[0,1.75],[.4,1.35],[1,1.1],[1.5,.4],[1.8,.12]],tin,10);ball(f,u,0,22.4,.22,H)
  for(const s of [-1,1])for(const t of [-1.6,1.6])f.window(u+t,s*d/2,5.2,1,2.5,s*PI/2)
  f.body(a,0,0,n,o,6.2);f.hip(a-.6,0,6.2,n+2,o+.9,3.2,tin,.18)
  for(const v of [-4,0,4]){f.lathe(a+n/2-.9,v,0,[[0,2],[6.2,2]],white,8);f.window(a+n/2+1,v,2.2,1,2,0)}
  for(const s of [-1,1])for(const t of [-2,1.6])f.window(a+t,s*o/2,2.2,1,2,s*PI/2)
  for(const s of [-1,1])for(const t of [-1,0,1])f.lathe(a+t*n*.46,s*o/2,.7,[[0,.28],[5,.28]],trim,6)
  f.body(b,0,0,l,e,5);f.gable(b,0,5,l+.2,e+.9,3,tin);f.sides(b,0,1.8,l,e,5,1,2)
  if(r.has('narthex')){const [x,,m,g]=r.get('narthex');f.body(x,0,0,m,g,4);f.gable(x,0,4,m+.2,g+.6,1.6,tin);f.window(x-m/2,0,.3,1.6,2.8,PI)}
  const [x,v,m,g]=r.get('south');f.body(x,v,0,m,g,3.2);f.gable(x,v,3.2,m+.4,g+.2,1,tin);f.window(x,v+g/2,1.3,1.7,1.4,PI/2)
 },
 // Holy gates with a wide and a narrow arch, an octagon with the church of St John the
 // Warrior, an open bell tier under kokoshniks and a tent with small round openings.
 warrior(f,c){
  const H=c.height,w=11,top=6.2
  // Seen from the lane the narrow arch lies to the left, that is north.
  const bays=[[1.6,4.8,4.3],[-3.4,1.9,3.1]]
  for(const [v,a,h] of bays)f.g.vault(...f.p(0,v),f.a,0,a,h-a/2,top,w)
  let v=-w/2;for(const [m,a] of [[-3.4,1.9],[1.6,4.8],[w/2,0]]){const e=m-a/2;f.box(0,(v+e)/2,0,w,e-v,top,pale);v=m+a/2}
  f.box(0,0,top-.5,w+.6,w+.6,.6,trim)
  const rail=(y,R,n,turn)=>each(n,q=>{const e=R*cos(PI/n),s=2*R*sin(PI/n),x=e*cos(q+turn),z=e*sin(q+turn),[X,Z]=f.p(x,z);f.g.box(X,Z,y,.25,s,.9,trim,f.a+q+turn);const [A,B]=f.p(R*cos(q+turn+PI/n),R*sin(q+turn+PI/n));f.g.box(A,B,y,.5,.5,1.2,trim,f.a+q+turn)})
  rail(top+.1,w*.72,4,0)
  f.lathe(0,0,top,[[0,5.4],[6.3,5.4],[6.3,5.8],[6.9,5.8]],pale,8);rail(top+6.9,5.6,8,0)
  each(8,q=>{
   const e=5.4*cos(PI/8),k=cos(q),s=sin(q);f.window(e*k,e*s,8,1,1.9,q);f.window(e*k,e*s,10.6,.6,1,q,glass,null)
   f.lathe(5.4*cos(q+PI/8),5.4*sin(q+PI/8),top,[[0,.26],[6.3,.26]],trim,6)
   const R=4.5,i=R*cos(PI/8);f.window(i*k,i*s,14,2,3.7,q,dark);f.lathe(R*cos(q+PI/8),R*sin(q+PI/8),13.1,[[0,.42],[4.6,.42]],trim,6)
   // Two rows of kokoshniks: over the arches, then over the corners.
   for(const [R,y,t] of [[i+.45,17.8,q],[4.15,18.9,q+PI/8]]){lunette(f,R*cos(t),R*sin(t),y,3.3,1.8,t,trim);lunette(f,(R+.08)*cos(t),(R+.08)*sin(t),y,2.7,1.45,t,pale)}
   // Round openings of the tent: three to a face.
   for(const [y,t] of [[21.6,0],[23.6,0],[25.6,0]]){const m=(30-y)/10.2*4.1*cos(PI/8)+.08,z=(30-y)*.055;f.window(m*k-t*s,m*s+t*k,y,.3+z*.4,.5+z*.4,q,dark,null)}
  })
  f.lathe(0,0,13.1,[[0,4.5],[5.6,4.5],[6.2,4.2]],pale,8)
  f.lathe(0,0,19.4,[[0,4.2],[.6,4.1],[10.4,.42],[10.4,.75],[10.8,.75]],pale,8)
  each(8,q=>{const A=(y,R)=>{const [X,Z]=f.p(R*cos(q+PI/8),R*sin(q+PI/8));return [X,y,Z]},B=(y,R)=>{const [X,Z]=f.p(R*cos(q+PI/8+.09),R*sin(q+PI/8+.09));return [X,y,Z]},C=(y,R)=>{const [X,Z]=f.p(R*cos(q+PI/8-.09),R*sin(q+PI/8-.09));return [X,y,Z]};f.g.quad(C(20,4.2),A(20,4.3),A(29.7,.52),C(29.7,.5),trim);f.g.quad(A(20,4.3),B(20,4.2),B(29.7,.5),A(29.7,.52),trim)})
  f.onion(0,0,30.1,.8,H,tin)
 }
}
