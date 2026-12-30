// Streets and churches between the Varvatsi canal, the Kutum and the Kriusha stream,
// 1871–1957. Every row of kriusha.json names the plan or book that carries it.
// verified: drawn on that plan. inferred: known from an older or a later sheet. The
// line itself is today's axis, `cut` keeps the part inside a box, `path` is our own.
// No plan of the 1880s, 1900 or 1909 was seen, those years follow their neighbours.
import K from './kriusha.json'
const {PI,cos,sin,hypot,max,min}=Math
export const kriusha=K
// The part of each leg inside [x, z, x, z]. A street that leaves the box and comes
// back gives several pieces.
function clip(path,[l,t,r,b]){
 const out=[]
 let open=null
 for(let i=2;i<path.length;i+=2){
  const [x,z,X,Z]=path.slice(i-2,i+2),dx=X-x,dz=Z-z
  let from=0,to=1
  for(const [p,q] of [[-dx,x-l],[dx,r-x],[-dz,z-t],[dz,b-z]]){
   if(!p){if(q<0)to=-1}else if(p<0)from=max(from,q/p);else to=min(to,q/p)
  }
  if(to-from<1e-6){open=null;continue}
  if(!open||from>0)out.push(open=[x+dx*from,z+dz*from])
  open.push(x+dx*to,z+dz*to)
  if(to<1)open=null
 }
 return out
}
let rows
export function kriushaAt(year,D){
 if(year<1871||year>=1958)return []
 rows??=K.streets.flatMap((s,i)=>(s.path?[s.path]:s.osm.map(j=>D.r[j][2])).flatMap(p=>s.cut?clip(p,s.cut):[p]).map(p=>[s.from,[s.w,0,p,'unclassified',s.name,-20000-i]]))
 return rows.filter(r=>r[0]<=year).map(r=>r[1])
}
// Is this leg already a street along its whole length? The tram plan of 1925 has fewer
// vertices than the streets, so the lines are compared and not their points.
export const paved=(roads,[x,z,X,Z])=>{
 const n=Math.ceil(hypot(X-x,Z-z)/5)||1
 for(let i=0;i<=n;i++){
  const u=x+(X-x)*i/n,v=z+(Z-z)*i/n
  if(!roads.some(([,bridge,p])=>{
   if(!bridge)for(let j=2;j<p.length;j+=2){
    const [a,b,c,d]=p.slice(j-2,j+2),k=max(0,min(1,((u-a)*(c-a)+(v-b)*(d-b))/((c-a)**2+(d-b)**2||1)))
    if(hypot(u-a-(c-a)*k,v-b-(d-b)*k)<3)return true
   }
  }))return false
 }
 return true
}
// Houses that lay more than 35 m, the error of the plan of 1871, outside its built area.
const away=new Map(K.away.flatMap(([from,to,keys])=>keys.map(k=>[k,[from,to]])))
export const absent=(key,year)=>{const a=away.get(key);return !!a&&year>=a[0]&&year<a[1]}

// Sizes by eye, ±20 %. Same drawing helpers as the churches of whitetown.js.
const white=0xf1ebdc,trim=0xfffaf0,green=0x55705f,iron=0x4a5552,board=0xb39a76,plank=0xcbb794,glass=0x2c4450,dark=0x2a2f33
export const shrines={
 // Pine logs under boards, a two-tier belfry in one line with the nave, "quite
 // simple, without ornament". No picture is known: the outline is a guess.
 trinity(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('cube'),[b,,l,e]=r.get('refectory'),[t,,m]=r.get('tower'),[a,,n,o]=r.get('apse')
  f.body(u,0,0,w,d,7.4,board,plank);f.hip(u,0,7.4,w+.8,d+.8,2.4,green,.2)
  f.sides(u,0,1.6,w,d,2,1,2.4,glass,plank);f.sides(u,0,5,w,d,2,.9,1.3,glass,plank)
  f.drum(u,0,9.5,1.2,2.2,8,board,plank);f.onion(u,0,11.7,1.15,16.5,green)
  f.body(a,0,0,n,o,4.6,board,plank);f.hip(a,0,4.6,n+.6,o+.6,1.4,green,.3);f.window(a+n/2,0,1.6,1,2.1,0,glass,plank)
  f.body(b,0,0,l,e,4.8,board,plank);f.gable(b,0,4.8,l+.2,e+.8,2.6,green);f.sides(b,0,1.5,l,e,3,1,2.2,glass,plank)
  f.body(t,0,0,m,m,8.4,board,plank);f.body(t,0,8.4,m*.8,m*.8,4.4,board,plank)
  for(let i=0;i<4;i++){const q=i*PI/2;f.window(t+m*.4*cos(q),m*.4*sin(q),9.1,1.7,2.9,q,dark,plank)}
  f.window(t-m/2,0,.3,1.6,2.9,PI,0x5b432e,plank)
  f.hip(t,0,12.8,m,m,3.4,green,.06);f.onion(t,0,16,.55,H,green)
 },
 // Classical, after two photographs of about 1900: a rotunda with six windows, false
 // porticoes on both sides, a belfry of two tiers over the west end and a long spire.
 elijah(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('body'),[a,,n,o]=r.get('apse'),[p,,m,q]=r.get('porch'),t=-10.6
  f.body(u,0,0,w,d,9);f.hip(u,0,9,w+.7,d+.7,1.7,green,.5);f.sides(u,0,2,w,d,7,1.3,3.2,glass,null)
  f.box(u,0,6.4,w+.2,d+.2,.25,trim)
  f.body(a,0,0,n,o,8);f.hip(a,0,8,n+.5,o+.5,1.2,green,.4);f.window(a+n/2,0,2,1.4,3.2,0)
  const front=(x,v,l,e,side)=>{
   // Low wall, four columns, entablature and pediment. side: the way the front faces.
   const s=sin(side),k=cos(side)
   f.box(x,v,0,l,e,.6,0xd8c6a8);f.box(x,v,7,l+.4,e+.4,1.5,trim)
   const span=s?l:e,out=(s?e:l)/2-.45
   for(let i=0;i<4;i++){const g=(i/3-.5)*(span-1);f.lathe(x+k*out-s*g,v+s*out+k*g,.6,[[0,.46],[6.4,.38]],white,8)}
   f.box(x-k*.5,v-s*.5,.6,s?l-1.4:l-1,s?e-1:e-1.4,6.4,white)
   const P=(g,y,z)=>{const [X,Z]=f.p(x+k*z-s*g,v+s*z+k*g);return [X,y,Z]},b=span/2+.3,z=(s?e:l)/2+.25,back=-(s?e:l)/2-1.6
   f.g.tri(P(-b,8.5,z),P(b,8.5,z),P(0,11,z),trim)
   for(const h of [-1,1])f.g.quad(P(h*b,8.5,z),P(0,11,z),P(0,11,back),P(h*b,8.5,back),green)
  }
  for(const side of ['north','south']){const [x,v,l,e]=r.get(side);front(x,v,l,e,Math.sign(v)*PI/2)}
  front(p,0,m,q,PI)
  // The dome stands over the crossing.
  f.lathe(7,0,9,[[0,4.9],[1.4,4.9],[1.4,4.2],[7,4.2],[7,4.8],[7.6,4.8],[7.6,4.4]],white,24,0)
  for(let i=0;i<6;i++){const g=(i+.5)*PI/3;f.window(7+4.16*cos(g),4.16*sin(g),11,1.05,3.3,g)}
  f.lathe(7,0,16.6,[[0,4.5],[1.3,4.1],[2.5,3.1],[3.3,1.7],[3.6,.5]],iron,20,0)
  f.lathe(7,0,20.1,[[0,.55],[1.3,.45],[1.5,.75],[2,.5],[2.4,.1]],iron,8);f.g.cross(...f.p(7,0),22.2,.55)
  // Belfry: open arches below, a lunette above, then the spire.
  f.body(t,0,9,6.4,6.4,8.6);f.body(t,0,17.6,5.6,5.6,3.6)
  for(let i=0;i<4;i++){const g=i*PI/2;f.window(t+3.2*cos(g),3.2*sin(g),12,2.1,4.4,g,dark);f.window(t+2.8*cos(g),2.8*sin(g),18.6,2.2,1.4,g,dark)}
  f.lathe(t,0,21.2,[[0,1.7],[.6,1.2],[.9,1.35],[10.2,.16]],iron,8);f.lathe(t,0,31.2,[[0,.1],[.35,.42],[.7,.1]],iron,8)
  f.g.cross(...f.p(t,0),31.8,(H-31.8)/4)
 }
}
