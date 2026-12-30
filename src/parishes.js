// Lost churches and a mosque beyond the White Town and Kriusha: the Armenian church of
// SS Peter and Paul, St Michael in Yamgurcheev suburb, the bell tower of the Presentation
// church and the timber Green mosque. The rows have the format of whitetown.json:
// rects are [part, u, v, along the axis, across, first year], u runs to the altar.
// `place` tells how the site is known, `guess` what no source gives. All sizes are by
// eye from the photographs in `look`, ±20 %. The cards are in placeHistory.js.
const {PI,cos,sin}=Math
const book='https://uspenskiysobor.narod.ru/html/'
export const parishes=[
 {id:'armenian',at:[828.5,714.5],turn:-.12,from:1773,to:1936,height:33,
  source:'https://love-astrakhan.ru/interesno/armyanskaya-cerkov-petra-i-pavla-astrahan',
  look:['https://pastvu.com/p/208712','https://pastvu.com/p/165451','https://pastvu.com/p/2618483'],
  place:'crosses on the plans of 1820, 1896 and 1901, all within 12 m, and the address Mechnikova, 19',
  guess:'the first year: sources give 1768, 1771, 1773 and 1777, the look before 1894, the north and east sides, all sizes',
  rects:[['front',-9.5,0,6,20],['nave',3.2,0,19,14.6],['south',4,8.7,10,2.8],['north',4,-8.7,10,2.8],['apse',14.2,0,3,8]]},
 {id:'michael',at:[1833,955],turn:-.05,from:1772,to:1936,height:27,
  source:book+'1_61.html',
  look:['https://pastvu.com/p/561764',book+'1_61.html'],
  place:'the plans of 1896 and 1901 agree within 12 m, the plan of 1820 is 130 m off but wrong in this suburb',
  guess:'the first year: the permission is of 1766, in 1772 the church stood, the plan and height of the church itself, the shape of the additions of 1905',
  rects:[['cube',7.5,0,11,11],['refectory',-4.4,0,12.4,9.4],['tower',-14,0,6.4,6.4],['apse',14.4,0,3,8],['south',5,7.4,14,3.6,1905],['north',5,-7.4,14,3.6,1905]]},
 {id:'presentation',at:[2305.2,92.2],turn:.09,from:1826,to:1954,height:24.8,
  source:book+'1_41.html',look:[],
  place:'the west wall of the surviving church',
  guess:'everything but two classical tiers in one line with the church: no picture of the tower is known',
  rects:[['tower',0,0,5.6,5.6]]},
 {id:'green',at:[-1894,2152],turn:1.903,from:1831,to:2013,height:15.6,
  source:'https://ru.wikipedia.org/wiki/Исторические_мечети_Астрахани',
  look:['https://pastvu.com/p/197933'],
  place:'the plot of the stone mosque at Menzhinskogo, 90, the old one may have stood a few metres aside',
  guess:'colours, all sizes, the sides turned from the street, whether the minaret stood to the end',
  rects:[['hall',.8,0,10.6,9],['minaret',-5.95,1.4,2.8,2.8]]}
]
const white=0xf4efe3,trim=0xfffaf0,shade=0xd2c8b4,tin=0x7b8684,dark=0x353c3f,glass=0x2c4450,cream=0xd9c7a0,log=0x7a6248,gold=0xf0bb45
// Columns before a wall that faces the angle q, entablature and pediment above them.
function portico(f,x,v,w,q,n,h,top,deep=1.6){
 const s=sin(q),k=cos(q),at=(g,z)=>[x+k*z-s*g,v+s*z+k*g],P=(g,y,z)=>{const [X,Z]=f.p(...at(g,z));return [X,y,Z]}
 for(let i=0;i<n;i++)f.lathe(...at((i/(n-1)-.5)*(w-1.3),-.6),.4,[[0,.6],[.4,.52],[h-.9,.43],[h-.4,.62]],white,7)
 const b=w/2+.5,back=-deep
 f.g.tri(P(-b,top,.25),P(b,top,.25),P(0,top+2.7,.25),white)
 for(const e of [-1,1])f.g.quad(P(e*b,top,.45),P(0,top+2.8,.45),P(0,top+2.8,back),P(e*b,top,back),tin)
}
export const forms={
 // After three photographs from the south-west: a Doric porch between two pylons, an
 // octagonal belfry with a steep spire on each, a round drum with tall windows behind.
 armenian(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('front'),[n,,l,e]=r.get('nave'),x=u-w/2,h=9,top=11.6
  for(const s of [-1,1]){
   const v=s*7.6
   f.box(u,v,0,w,4.8,top,white)
   f.window(x,v,1.6,.8,1.2,PI,glass,null);f.window(x,v,4.7,1,2,PI);f.window(x,v,9.2,.8,.8,PI,glass,null)
   f.window(u,s*10,4.7,1,2,s*PI/2);f.window(u,s*10,1.6,.8,1.2,s*PI/2,glass,null)
   // Belfry: two tiers of arches, a ring of round holes, the spire on a wide eave.
   let y=top
   for(const [R,k] of [[2.75,3.7],[2.5,3.4],[2.35,1.9]]){
    f.lathe(u,v,y,[[0,R],[k-.35,R],[k-.35,R+.25],[k,R+.25],[k,0]],white,8)
    for(let i=0;i<8;i++){const q=i*PI/4,g=R*cos(PI/8);f.window(u+g*cos(q),v+g*sin(q),y+(k>2?.7:.55),k>2?.95:.6,k>2?2.2:.65,q,dark,null)}
    y+=k
   }
   f.lathe(u,v,y,[[0,3.1],[.35,3.1],[.9,1.8],[1.5,1.7],[H-y-1.9,.12]],tin,8);f.g.cross(...f.p(u,v),H-1.95,.48)
  }
  // The recessed wall of the porch with its doors, four columns flush with the pylons.
  f.box(u+1.2,0,0,w-2.4,10.4,h,shade)
  for(const v of [-3,0,3]){f.window(x+2.4,v,.3,1.4,v?2.6:3.4,PI,dark);f.window(x+2.4,v,5.4,1.2,2.2,PI)}
  f.box(u,0,h,w,20,top-h,white);f.box(u,0,h+.75,w+.25,20.25,.22,trim);f.box(u,0,top-.45,w+1,21,.45,trim);f.box(u,0,0,w+.3,20.3,.45,shade)
  portico(f,x,0,10.8,PI,4,h,top,4)
  f.body(n,0,0,l,e,10.6);f.hip(n,0,10.6,l+.6,e+.8,1.6,tin,.5)
  for(const s of [-1,1])for(const t of [-7,-4.6,7.2]){f.window(n+t,s*e/2,1.8,1.1,2.4,s*PI/2);f.window(n+t,s*e/2,6.2,1.1,2.2,s*PI/2)}
  for(const s of [-1,1]){
   const [a,v,m,o]=r.get(s>0?'south':'north'),z=v+s*o/2
   f.box(a,v,h,m,o,1.8,white);f.box(a,v,h+1.5,m+.7,o+.7,.3,trim);f.box(a,v,0,m,o,.4,shade)
   portico(f,a,z,m,s*PI/2,4,h,h+1.8,o+3)
   f.window(a,s*e/2,.4,1.6,3.6,s*PI/2,dark);for(const t of [-3,3])f.window(a+t,s*e/2,5.4,1.1,2.4,s*PI/2)
  }
  const [a]=r.get('apse');f.apse(a-2.5,0,3.9,8.4);f.window(a+1.35,0,3,1.2,3,0)
  // Drum: pilasters between tall windows, dome, glazed lantern.
  const R=4.9,y=11
  f.lathe(n,0,y,[[0,R+.3],[1,R+.3],[1,R],[7.4,R],[7.4,R+.55],[8,R+.55],[8,R-.1]],white,24,0)
  for(let i=0;i<8;i++){
   const q=(i+.5)*PI/4;f.window(n+R*cos(q),R*sin(q),y+1.6,1.25,4.6,q)
   for(const t of [-.27,.27])f.lathe(n+(R+.05)*cos(q+t),(R+.05)*sin(q+t),y+1,[[0,.24],[6.4,.22]],trim,4)
  }
  f.lathe(n,0,y+8,[[0,5],[1.3,4.75],[2.6,4],[3.7,2.7],[4.3,1.1]],tin,20,0)
  f.drum(n,0,y+12.2,.85,2.1,8);f.lathe(n,0,y+14.3,[[0,1.15],[.5,.9],[1,.3],[1.5,.4],[1.9,.08]],tin,8);f.g.cross(...f.p(n,0),y+16.1,.45)
 },
 // The belfry after a postcard taken from the dome about 1900, the church after a small
 // photograph: a dome like a bell pressed flat, with spreading edges.
 michael(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('cube'),[b,,l,e]=r.get('refectory'),[t,,m]=r.get('tower'),[a]=r.get('apse')
  f.body(u,0,0,w,d,10.4);f.sides(u,0,6.6,w,d,3,1.2,2.2);if(year<1905)f.sides(u,0,2,w,d,3,1.2,2.8)
  for(const s of [-1,1])for(const q of [-1,1])f.lathe(u+q*(w/2-.1),s*(d/2-.1),.7,[[0,.42],[9.2,.36]],trim,6)
  f.lathe(u,0,10.4,[[0,8],[.35,7.5],[.8,6.1],[1.6,5.2],[2.9,4.5],[4.1,3.2],[4.9,1.9],[5.2,1.35]],tin,16)
  f.drum(u,0,15.4,1.2,3,8);f.lathe(u,0,18.4,[[0,1.6],[.5,1.3],[1.2,.45],[1.6,.55],[2.1,.1]],tin,8);f.g.cross(...f.p(u,0),20.4,.5)
  f.apse(a-2.5,0,3.7,6.4);f.window(a+1.15,0,2.4,1.1,2.4,0)
  f.body(b,0,0,l,e,5);f.gable(b,0,5,l,e+.9,3,tin);f.sides(b,0,1.5,l,e,3,1.1,2.3)
  // The side altars were moved forward in 1905, the middle part was built wider.
  for(const s of [-1,1])if(r.has(s>0?'south':'north')){
   const [x,v,k,o]=r.get(s>0?'south':'north')
   f.body(x,v,0,k,o,5.2);f.hip(x,v,5.2,k+.5,o+.5,1.2,tin,.4);for(const g of [-4.6,0,4.6])f.window(x+g,v+s*o/2,1.6,1.2,2.5,s*PI/2)
  }
  let y=0
  for(const [s,h] of [[m,4.6],[m-.5,6.7],[m-1.3,6.6]]){
   f.box(t,0,y,s,s,h,white);f.box(t,0,y+h-.4,s+.9,s+.9,.4,trim)
   for(let q=0;q<4;q++){
    const n=q*PI/2,g=s/2
    if(y)f.window(t+g*cos(n),g*sin(n),y+.9,1.75,4.6,n,dark)
    else f.window(t+g*cos(n),g*sin(n),.3,1.6,3.2,n,q===2?dark:glass)
    // Paired pilasters at the corners.
    if(y)for(const [i,j] of [[1,1],[1,-1]])f.lathe(t+(g-.1)*(cos(n)*i-sin(n)*j),(g-.1)*(sin(n)*i+cos(n)*j),y,[[0,.36],[.5,.3],[h-1,.27],[h-.5,.4]],trim,6)
   }
   y+=h
  }
  // Helmet with round windows, a small lantern and a spike.
  f.lathe(t,0,y,[[0,3.4],[.5,3.3],[1.6,2.9],[2.6,2],[3.1,1]],tin,8)
  for(let q=0;q<4;q++){const n=q*PI/2;f.window(t+3*cos(n),3*sin(n),y+.7,1.1,1.1,n,dark)}
  f.lathe(t,0,y+3,[[0,.8],[1.8,.7],[1.8,1.1],[2.3,.9],[3,.35],[3.4,.45],[3.8,.08]],tin,8);f.g.cross(...f.p(t,0),H-2.2,.55)
 },
 // Two square tiers. The church itself is a temple of temples.js.
 presentation(f,c,year,r){
  const H=c.height,[t,,m]=r.get('tower')
  let y=0
  for(const [s,h] of [[m,9],[m-1,7]]){
   f.box(t,0,y,s,s,h,white);f.box(t,0,y+h-.45,s+.7,s+.7,.45,trim);if(!y)f.box(t,0,0,s+.2,s+.2,.6,shade)
   for(let q=0;q<4;q++){
    const n=q*PI/2,g=s/2;f.window(t+g*cos(n),g*sin(n),y+(y?1:.4),1.8,y?4:4.6,n,dark)
    for(const j of [-1,1])f.lathe(t+(g-.1)*cos(n)-j*(g-.4)*sin(n),(g-.1)*sin(n)+j*(g-.4)*cos(n),y+.5,[[0,.3],[h-1.1,.25]],trim,6)
   }
   y+=h
  }
  f.lathe(t,0,y,[[0,3],[.9,2.7],[1.9,1.8],[2.4,.8],[2.7,.6],[6.6,.1]],tin,8);f.g.cross(...f.p(t,0),H-2.3,.57)
 },
 // After one postcard of Bolshaya Tsarevskaya street: a low hall, a wide tin dome with a
 // turned finial, an octagonal minaret with a railed balcony and a sharp spire.
 green(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('hall'),[m,v]=r.get('minaret')
  f.body(u,0,0,w,d,4,cream,0xeadcbc);f.hip(u,0,4,w+1,d+1,1,tin,.62)
  f.sides(u,0,1.1,w,d,5,.95,1.9,glass,0xeadcbc)
  for(const t of [-2.6,0,2.6])f.window(u+w/2,t,1.1,.95,1.9,0,glass,0xeadcbc)
  f.window(u-w/2,-2.6,.3,1.3,2.5,PI,0x5b432e,0xeadcbc)
  // Boards over the logs.
  for(const s of [-1,1])for(let i=0;i<5;i++)f.box(u,s*(d/2+.02),.8+i*.62,w,.06,.05,0xbba781)
  f.lathe(u+.8,0,4.7,[[0,3.5],[.6,3.7],[1.4,3.5],[2.2,2.7],[2.8,1.3],[3,.5]],0xaab1ac,20)
  f.lathe(u+.8,0,7.6,[[0,.35],[.25,.75],[.5,.35],[.75,.5],[1,.15],[2,.04]],0x8d948f,8)
  f.lathe(m,v,0,[[0,1.45],[7.4,1.2],[7.4,1.8],[7.7,1.8],[7.7,1.02],[10.2,.95],[10.2,1.4],[10.5,1.4],[10.7,.95],[H-1,.07]],log,8)
  // Railing of the balcony.
  f.lathe(m,v,8.45,[[0,1.78],[.12,1.78]],0x4d3d2c,8)
  for(let i=0;i<16;i++){const q=i*PI/8+PI/8;f.box(m+1.7*cos(q),v+1.7*sin(q),7.7,.07,.07,.8,0x4d3d2c)}
  for(let i=0;i<8;i++){const q=i*PI/4;f.window(m+.93*cos(q),v+.93*sin(q),8.1,.42,1.5,q,dark,null);if(i%2)f.window(m+1.24*cos(q),v+1.24*sin(q),4.6,.4,.9,q,dark,null)}
  f.lathe(m,v,H-1.1,[[0,.07],[.25,.2],[.5,.07],[1.1,.03]],gold,6)
 }
}
