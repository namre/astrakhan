// Shrines built anew on the plot of a lost one. The map data has no contour for either,
// place and plan are read off satellite pictures (research/satellite.md). Rows have the
// format of parishes.js, `site` is the card of the church that stood here before.
import {lunette} from './lostShrines'
const {PI,cos,sin}=Math
const white=0xf4efe3,trim=0xfffaf0,tin=0x8b9699,dark=0x353c3f,glass=0x2c4450,blue=0x2f58b0,gold=0xe2b13c,sand=0xcdbf9f,roof=0x3f7d6c
export const rebuilt=[
 {id:'annunciation-new',site:'site-annunciation',at:[1290,60],turn:0,from:2026,to:Infinity,height:50,
  source:'https://abnews.ru/ug/news/astrakhan/2026/9/22/patriarh-kirill-osvyatil-hram-blagoveshheniya-presvyatoj-bogorodiczy-blagoveshhenskogo-monastyrya-v-astrahani',
  place:'satellite picture of 22 October 2025, within 5 m',
  guess:'the walls: only the height of 50 m, the two storeys and the "Vladimir and Suzdal style" are known in words, the five domes, four blue and one gold, from above',
  rects:[['cube',2,0,20,21],['apse',13.5,0,4,16],['narthex',-10.5,0,5,14]]},
 {id:'green-new',site:'site-green',at:[-1894.2,2150],turn:.5,from:2022,to:Infinity,height:20,
  source:'https://prozhektor.info/society/v-astrahani-otkrylas-zelyonaya-mechet/',
  place:'satellite pictures of July 2016 (walls) and October 2025, within 5 m',
  guess:'all sizes, by eye from the photograph of the opening; the two sides turned from the street',
  rects:[['hall',0,0,14.4,15]]}
]
export const rebuiltForms={
 'annunciation-new'(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('cube'),[a]=r.get('apse'),[b,,l,e]=r.get('narthex'),wall=17
  f.body(u,0,0,w,d,wall);f.box(u,0,4.4,w+.5,d+.5,.4,trim)
  for(let q=0;q<4;q++){
   const n=q*PI/2,s=(q%2?d:w)/2,step=(q%2?w:d)/3
   for(const i of [-1,0,1]){
    const x=u+s*cos(n)-i*step*sin(n),z=s*sin(n)+i*step*cos(n)
    lunette(f,u+(s+.05)*cos(n)-i*step*sin(n),(s+.05)*sin(n)+i*step*cos(n),wall,step-.3,3,n,white)
    if(q)f.window(x,z,8,1.1,5.6,n)
    if(q%2)f.window(x,z,1.3,1.1,2,n)
   }
  }
  f.hip(u,0,wall+.3,w-.4,d-.4,3,tin,.5)
  for(const [v,R] of [[-5.2,2.5],[0,3.2],[5.2,2.5]]){f.apse(a-2,v,R,12);f.window(a-2+R,v,6,.8,3.4,0)}
  f.body(b,0,0,l,e,9);f.hip(b,0,9,l+.5,e+.5,1.6,tin,.4)
  f.window(b-l/2,0,.4,2.6,4.6,PI,dark);for(const v of [-4.4,4.4])f.window(b-l/2,v,4.8,1.1,2.6,PI)
  // Four blue domes, a gold one on the wide drum in the middle.
  for(const s of [-1,1])for(const t of [-1,1]){f.drum(u+s*6.3,t*6.4,wall+1,2.1,8.5,8);f.onion(u+s*6.3,t*6.4,wall+9.5,2.6,wall+16.7,blue)}
  f.drum(u,0,wall+3,3.9,15.5,12);f.onion(u,0,wall+18.5,4.9,H,gold)
 },
 // Three storeys of pale brick, white corner strips, a green roof and a round minaret.
 'green-new'(f,c,year,r){
  const H=c.height,[u,,w,d]=r.get('hall'),h=9.6
  f.body(u,0,0,w,d,h,sand,trim);f.hip(u,0,h,w+1.2,d+1.2,2.6,roof,.3)
  for(const s of [-1,1])for(const t of [-1,1])f.box(u+s*(w/2-.3),t*(d/2-.3),0,.9,.9,h,trim)
  for(let q=0;q<4;q++)for(const i of [-1.5,-.5,.5,1.5])for(const y of [.9,4,7]){
   const n=q*PI/2,s=(q%2?d:w)/2,t=i*3.4;f.window(u+s*cos(n)-t*sin(n),s*sin(n)+t*cos(n),y,.95,1.7,n)
  }
  f.lathe(-2,2.5,h+1.4,[[0,3.4],[1.2,3.1],[2.2,2.2],[2.9,.9],[3.2,.1]],roof,12)
  f.lathe(3.8,-3.8,h,[[0,1.45],[4.6,1.3],[5.2,1.95],[6.2,1.95],[6.2,1.25],[7.6,1.25],[7.6,1.6],[7.7,1.5],[H-h-.6,.06],[H-h,.05]],sand,14)
  f.lathe(3.8,-3.8,h+7.65,[[0,1.7],[H-h-8.25,.08]],roof,14)
  for(let i=0;i<8;i++){const q=i*PI/4;f.window(3.8+1.26*cos(q),-3.8+1.26*sin(q),h+6.3,.5,1.1,q,dark,null)}
 }
}
