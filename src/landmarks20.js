// Buildings of 1930-2020 that people remember: the river station, the circus, the hotel
// «Лотос», a fire lookout, the first stadium and Swan lake before its rotunda. Forms are
// after the photographs named below, sizes by eye from the people in them, about ±20 %.
import {Solid} from './temples'
const {PI,sin,cos,atan2,hypot,round}=Math
const glass=0x2d3b45,pane=0x9db4bb,white=0xf1eee4,cream=0xe9dcc0,iron=0x3c4347,tin=0x99a29f,brick=0x9d5b48,pale=0xcdc4b6,stone=0xb9b0a0,wood=0x8a7863
const pastvu='https://pastvu.com/p/'
// Strokes of the letters on the roof signs, on a field of 2 by 4.
const letters={
 А:[[0,0,1,4,2,0],[.4,1.4,1.6,1.4]],Б:[[2,4,0,4,0,0,2,0,2,2,0,2]],М:[[0,0,0,4,1,1.6,2,4,2,0]],Я:[[2,0,2,4,0,4,0,2,2,2],[1,2,0,0]],В:[[0,0,0,4,1.7,4,1.7,2,0,2],[1.7,2,2,2,2,0,0,0]],Е:[[2,0,0,0,0,4,2,4],[0,2,1.6,2]],З:[[0,4,2,4,2,0,0,0],[.7,2,2,2]],
 Г:[[0,0,0,4,2,4]],И:[[0,4,0,0,2,4,2,0]],Й:[[0,4,0,0,2,4,2,0],[.6,4.7,1.4,4.7]],К:[[0,0,0,4],[2,4,0,2,2,0]],Л:[[0,0,1,4,2,0]],Н:[[0,0,0,4],[2,0,2,4],[0,2,2,2]],О:[[0,0,0,4,2,4,2,0,0,0]],
 Р:[[0,0,0,4,2,4,2,2,0,2]],С:[[2,4,0,4,0,0,2,0]],Т:[[0,4,2,4],[1,4,1,0]],Х:[[0,0,2,4],[0,4,2,0]],Ц:[[0,4,0,0,2,0,2,4],[2,0,2.3,-.7]],Ч:[[0,4,0,2,2,2],[2,4,2,0]],Ь:[[0,4,0,0,2,0,2,2,0,2]],
 П:[[0,0,0,4,2,4,2,0]],Ж:[[0,0,2,4],[0,4,2,0],[1,0,1,4]],Ф:[[1,0,1,4],[1,3.5,0,3.5,0,1.3,2,1.3,2,3.5,1,3.5]],У:[[0,4,1.1,1.7],[2,4,.5,0]],Ы:[[0,4,0,0,1.2,0,1.2,2,0,2],[2,4,2,0]],Д:[[.3,0,.7,4,1.7,4,1.7,0],[0,-.6,0,0,2.1,0,2.1,-.6]],
 1:[[.4,3,1.2,4,1.2,0]],9:[[0,0,2,0,2,4,0,4,0,2,2,2]],3:[[0,4,2,4,2,0,0,0],[.5,2,2,2]],8:[[0,0,0,4,2,4,2,0,0,0],[0,2,2,2]]
}
// A word from the point u, v along the direction du, dv, h metres high.
export function sign(s,text,u,v,du,dv,y,h,k){
 const m=h/4,w=h*.06
 for(const [i,c] of [...text].entries())for(const path of letters[c]||[])for(let j=2;j<path.length;j+=2){
  const [a,b,A,B]=path.slice(j-2,j+2),l=hypot(A-a,B-b)*m,p=(B-b)*m/l*w,q=(A-a)*m/l*w,f=(x,z,e)=>{const t=(i*2.9+x)*m-e*p;return [u+du*t,y+z*m+e*q,v+dv*t]}
  s.quad(f(a,b,-1),f(A,B,-1),f(A,B,1),f(a,b,1),k)
 }
}
const post=(s,u,v,y,Y,r,k)=>s.lathe(u,v,[[y,r*1.2],[Y-.5,r],[Y,r*1.5]],k,4,PI/4)

// ---- The river station. Built in the 1930s, closed for works in 1982, which stopped half
// way: a brick shell with an inner yard. The fire of 2005 took the timber part, the shell
// stands on a satellite picture of 21 February 2011. The front looks at the pier.
// Place and direction follow from the views of a dozen photographs, within some 30 m.
const port='https://astrakult.ru/nostalgiya-po-staroj-astrahani-kak-eto-bylo/'
export const station={x:-975,z:212,a:-.6575,source:port,
 wooden:['612601','226636','536588','542053','612600','354047'].map(n=>pastvu+n),
 shell:['1461499','1461423','1461472','1461495','1461500'].map(n=>pastvu+n)}
// Towards the river is -v, the gate and the waiting hall lie at -u.
function woodenStation(){
 const s=new Solid(station.x,station.z,station.a),green=0x6d8f54,rail=0x9db86a,trim=0xf3efe0,l=28,w=7.5,floor=3.7,top=7.3
 s.box(0,0,0,2*l-5,9.4,top,green);s.box(0,0,floor-.25,2*l,2*w,.25,wood)
 // Open galleries on all sides under a carved edge.
 const lace=(u,v,U,V,y)=>{const n=round(hypot(U-u,V-v)/.9),f=t=>[u+(U-u)*t/n,v+(V-v)*t/n];for(let i=0;i<n;i++){const [a,b]=f(i),[c,d]=f(i+1);s.tri([a,y,b],[c,y,d],[(a+c)/2,y-.38,(b+d)/2],trim)}}
 for(const e of [-1,1]){
  for(let i=0;i<14;i++)for(const o of [-.35,.35])post(s,-l+.9+i*(2*l-1.8)/13+o,e*(w-.25),0,top,.13,trim)
  for(let i=1;i<4;i++)post(s,e*(l-.25),-w+i*w/2,0,top,.15,trim)
  for(const [y,h,k] of [[floor,1,rail],[0,.75,rail]]){s.quad([-l,y,e*w],[l,y,e*w],[l,y+h,e*w],[-l,y+h,e*w],k);s.quad([e*l,y,-w],[e*l,y,w],[e*l,y+h,w],[e*l,y+h,-w],k)}
  for(const y of [floor,top+.1]){lace(-l,e*(w+.06),l,e*(w+.06),y);lace(e*(l+.06),-w,e*(l+.06),w,y)}
  for(const y of [.5,floor+.4])s.row(0,e*4.72,y,e*PI/2,11,4.5,1.6,2.3,'',.16,glass,trim)
  s.box(0,e*(w+.02),floor-.3,2*l,.1,.35,trim)
 }
 s.box(0,0,top,2*l+.9,2*w+.9,.35,trim);s.roof(0,0,2*l+.9,2*w+.9,top+.35,1.7,tin,7,7)
 // Lattice in the upper gallery of the front.
 for(let i=0;i<26;i++)for(const e of [-1,1]){const u=-l+2+i*2.08;s.quad([u-.9*e,5.3,-w+.3],[u-.9*e+.1,5.3,-w+.3],[u+.9*e+.1,7.2,-w+.3],[u+.9*e,7.2,-w+.3],trim)}
 for(const u of [-15,15]){
  for(const o of [-3,-1.3,1.3,3])post(s,u+o,-w-1,0,top,.3,white)
  s.box(u,-w-.5,top,7.6,1.9,.6,white);s.roof(u,-w-.4,2.4,7.9,top+.6,1.6,tin,0,0,white,true)
 }
 sign(s,'РЕЧНОЙ ВОКЗАЛ',12.7,-w,-1,0,8.9,1.8,iron);sign(s,'АСТРАХАНЬ',6.2,-w,-1,0,11.3,1.2,iron)
 for(let i=0;i<8;i++)s.box(12-i*3.4,-w+.1,7.7,.09,.09,3.4,iron)
 s.box(0,-w+.3,8,.12,.12,8.5,iron);s.quad([0,16.4,-w+.3],[-2.4,16.1,-w+.3],[-2.4,15,-w+.3],[0,15.3,-w+.3],0xb8362e)
 return s
}
// The arch over the way in and the one-storey waiting hall beside it.
const gate=[-47,26.7],hall=[-53,8.5,26,22]
function waitingHall(){
 const s=new Solid(station.x,station.z,station.a),[u,v]=gate,[a,b,len,wide]=hall,front=a+len/2
 for(const e of [-1,1]){
  const c=v+e*4.6
  s.box(u,c,0,3.4,3.4,.7,stone);s.box(u,c,.7,2.9,2.9,3.4,cream);s.box(u,c,4.1,3.7,3.7,.75,white);s.box(u,c,4.85,4.1,4.1,.2,white)
  for(const p of [-1,1])for(const q of [-1,1])post(s,u+p*1.55,c+q*1.55,.7,4.1,.22,white)
  for(const p of [0,PI])s.pane(u+1.47*cos(p),c,1.1,p,1.3,2.5,'r',.14,glass,white)
 }
 const n=14,p=(i,r)=>[r*cos(i*PI/n),5+r*sin(i*PI/n)]
 for(let i=0;i<n;i++){
  const [x,y]=p(i,3.6),[X,Y]=p(i+1,3.6),[c,d]=p(i,4.6),[C,D]=p(i+1,4.6)
  for(const e of [-.9,.9])s.quad([u+e,y,v+x],[u+e,Y,v+X],[u+e,D,v+C],[u+e,d,v+c],white)
  s.quad([u-.9,y,v+x],[u+.9,y,v+x],[u+.9,Y,v+X],[u-.9,Y,v+X],cream);s.quad([u-.9,d,v+c],[u+.9,d,v+c],[u+.9,D,v+C],[u-.9,D,v+C],white)
 }
 s.box(a,b,0,len,wide,3.9,cream);s.roof(a+1.2,b,len+3.4,wide+1.6,3.9,4.4,tin,0,0,white)
 // The fanlight in the gable and the veranda with its columns.
 s.pane(front+2.93,b,4.5,0,5.6,2.6,'f',.25,glass,white)
 for(let i=0;i<5;i++){const t=(i+1)*PI/6;s.quad([front+3.05,4.5,b-.06],[front+3.05,4.5,b+.06],[front+3.05,4.5+2.5*sin(t),b+2.7*cos(t)+.06],[front+3.05,4.5+2.5*sin(t),b+2.7*cos(t)-.06],white)}
 s.box(front+1.5,b,3.6,3.2,wide+.6,.35,white);s.box(front+1.5,b,0,3.2,wide+.4,.12,stone)
 for(let i=0;i<7;i++)post(s,front+2.7,b-wide/2+.5+i*(wide-1)/6,.1,3.6,.2,white)
 s.row(front+.04,b,.8,0,6,3.4,1.5,2.1,'',.14,glass,white)
 for(const e of [-1,1])s.row(a,b+e*(wide/2+.04),.8,e*PI/2,6,4,1.5,2.1,'',.14,glass,white)
 return s
}
// The shell as it stood in the 1980s: brick, open frames, the lookout over the river.
// Read off the satellite picture of 2011: 44 m along the river, 54 m deep.
const shell=[15.3,10.5,44,54]
function brickShell(){
 const s=new Solid(...spot(shell),station.a),dark=0x2b2d2f,grey=0x8f8b84,patch=0xc9c1b4,l=shell[2]/2,w=shell[3]/2
 // Four ranges round the yard, 20 by 24 m.
 const ring=(y,h,k,top,cut=0)=>{for(const e of [-1,1]){s.box(0,e*(w+12)/2-e*cut/2,y,2*l-2*cut,w-12-cut,h,k,top);s.box(e*(l+10)/2-e*cut/2,0,y,l-10-cut,24,h,k,top)}}
 const face=(e,u,U,y,Y,k,d=0)=>s.quad([u,y,e*(w+d)],[U,y,e*(w+d)],[U,Y,e*(w+d)],[u,Y,e*(w+d)],k)
 ring(0,6.4,dark,undefined,3);ring(3.6,.3,grey,undefined,1)
 for(let i=0;i<8;i++)for(const e of [-1,1])s.box(-l+.8+i*(2*l-1.6)/7,e*(w-.6),0,1,1,6.4,i%3?brick:patch)
 ring(6.4,5.9,brick,grey)
 for(const [u,v,L,D] of [[0,-w+.15,2*l,.3],[0,w-.15,2*l,.3],[-l+.15,0,.3,2*w],[l-.15,0,.3,2*w]])s.box(u,v,12.3,L,D,u<0||v<0?1.1:.7,brick)
 s.box(l-9,-3,12.3,7,5,2.4,brick,grey)
 // Town front: a wall of empty frames, balconies, a strip of brick with a white patch.
 face(1,-l+1,l-.6,6.9,11,dark,.05);face(1,-l*.1,l*.7,11.3,12.8,patch,.05)
 for(let i=0;i<=13;i++)face(1,-l+1+i*3.2,-l+1.18+i*3.2,6.9,11,i%2?pane:pale,.09)
 for(const y of [8.9,10.1])face(1,-l+1,l-.6,y,y+.14,pale,.09)
 s.box(0,w+.3,6.3,2*l,.6,.65,brick);s.box(3,w+.2,3.2,2*l-9,1,1.2,brick)
 for(const u of [-l+7,l-6])s.box(u,w+.7,9,6.4,1.4,1,brick)
 for(const u of [-6,0,9])s.box(u,w+.75,3.55,2.2,.06,.5,patch)
 // River front: glass below, ribs above, the lookout near the blank end.
 face(-1,-l+6,l-1,.4,3.5,0x46545a,-2.4)
 for(let i=0;i<9;i++)s.box(-l+7+i*4.4,-w+2.3,0,.35,.3,3.6,pale)
 for(const y of [7.1,9.8]){face(-1,-l+7,l-1,y,y+1.7,dark,.05);for(const e of [-1,1])s.quad([e*(l+.05),y,-w+2],[e*(l+.05),y,w-4],[e*(l+.05),y+1.7,w-4],[e*(l+.05),y+1.7,-w+2],dark)}
 for(let i=0;i<20;i++)s.box(-l+7+i*1.85,-w-.2,6.8,.35,.45,5.2,brick)
 for(const e of [-1,1])for(let i=0;i<23;i++)s.box(e*(l+.2),-w+2+i*2.2,6.8,.45,.35,5.2,brick)
 const t=-l+11
 for(const o of [-2.2,2.2])s.box(t+o,-w-.6,0,.6,2,16.2,brick)
 face(-1,t-1.9,t+1.9,.4,13,dark,.35)
 for(const o of [-1.9,1.9])for(const q of [-1,3])s.box(t+o,-w+q,12.3,.35,.35,4,iron)
 for(const y of [16.2,19.4])s.box(t,-w+.6,y,8.6,7.4,.45,iron,grey)
 for(let i=0;i<5;i++)for(const e of [-1,1])s.box(t-4+i*2,-w+.6+e*3.5,16.6,.18,.18,2.9,iron)
 for(const e of [-1,1])for(let i=1;i<4;i++)s.box(t+e*4,-w-3+i*1.8,16.6,.18,.18,2.9,iron)
 for(const e of [-1,1])s.quad([t-4.2,17.4,-w+.6+e*3.6],[t+4.2,17.4,-w+.6+e*3.6],[t+4.2,17.5,-w+.6+e*3.6],[t-4.2,17.5,-w+.6+e*3.6],iron)
 // The works were fenced off with boards.
 for(let i=0;i<13;i++){const u=-l-6+i*4.6;s.box(u+2.3,w+7,0,4.5,.12,2,i%4?wood:0x9a8a76);s.lathe(u+2.3,w+7.08,[[.45,0],[1,.55],[1.55,0]],0xb3a48e,4)}
 return s
}

// ---- Lost buildings with a contour of their own, like the theatre of leisure.js. Key,
// years, outline [u, v, length, width] in the frame of the station, height.
const lost=[
 {key:-410011,from:1936,to:1982,box:[0,0,56,15],h:9,make:woodenStation,source:port,guess:'the year: designed in the early 1930s. The front with porticoes is seen from 1959 on, for 1942 it is assumed'},
 {key:-410012,from:1958,to:1982,box:hall,h:8,make:waitingHall,source:'https://kaspy.asu-edu.ru/storage/archive/3(52)/207-216.pdf',guess:'the hall is older than the gate; that both went in 1982'},
 {key:-410013,from:1982,to:2012,later:[21512],box:shell,h:13,make:brickShell,source:port,guess:'the state of the works in a given year, the last year: it stands in February 2011 and is gone from the coarse picture of July 2012'}
]
const spot=([u,v])=>[station.x+u*cos(station.a)-v*sin(station.a),station.z+u*sin(station.a)+v*cos(station.a)]
export const stationsAt=year=>lost.filter(b=>year>=b.from&&year<b.to).map(b=>{const [x,z]=spot(b.box);return {...b,x,z}})
export const stationLots=year=>stationsAt(year).map(({key,h,box:[u,v,l,w]})=>({key,a:[[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([p,q])=>spot([u+p*l/2,v+q*w/2]).map(n=>round(n*10)/10)),h,kind:'lost',style:'station20'}))

// ---- The circus on Pobedy square. The tent of 1960 had a stiff dome by 1962. In 2010 the
// ring got a second storey and a porch, the dome is the old one in a new skin.
export function circus(form){
 const s=new Solid(2036.5,-185.5,-2.83),late=form==='circus',n=20
 const wall=late?0xf3f3f0:0xddc59b,skin=late?0x4d5257:0xa6adae,rib=late?0x60666c:0xd3d6d2,blue=0x2f66b0
 const R=17,rim=8.2,crown=18,dome=t=>[rim+(crown-rim)*sin(t),2.5+(15.6-2.5)*cos(t)**1.1]
 const m=8,rows=Array.from({length:m+1},(_,i)=>dome(i/m*PI/2))
 s.lathe(0,0,rows,skin,n)
 for(let i=0;i<n;i++){
  const a=i*2*PI/n,p=(j,o)=>{const [y,r]=rows[j];return [(r+.1)*cos(a)-o*sin(a),y+.1,(r+.1)*sin(a)+o*cos(a)]}
  for(let j=0;j<m;j++)s.quad(p(j,-.13),p(j,.13),p(j+1,.13),p(j+1,-.13),rib)
 }
 s.lathe(0,0,[[crown-.2,2.2],[crown+1.3,2.2],[crown+1.3,2.9],[crown+1.75,2.9],[crown+2.2,0]],late?blue:0x5a605f,8,PI/8)
 if(!late){
  s.ring(0,0,crown+.1,2.24,8,PI/8,1.2,.9,'',.1,glass,pale);s.lathe(0,0,[[crown+2,.07],[crown+6,.04]],iron,4)
  s.lathe(0,0,[[0,R],[6.7,R],[6.7,R+.25],[6.95,R+.25],[7.7,R+.25],[8,R+.45],[rim+.1,R+.45],[rim+.1,15.4]],wall,n)
  // The grille under the eaves, big windows between tapered piers.
  s.ring(0,0,7.02,R+.28,n,0,4.4,.6,'',0,0x8d7b5c)
  for(let i=0;i<n;i++)for(const o of [-1.5,-.75,0,.75,1.5]){const a=(i+.5)*2*PI/n,r=(R+.31)*cos(PI/n),f=(e,y)=>[r*cos(a)-(o+e)*sin(a),y,r*sin(a)+(o+e)*cos(a)];s.quad(f(-.1,7),f(.1,7),f(.1,7.64),f(-.1,7.64),wall)}
  for(let i=0;i<n;i++){
   const a=i*2*PI/n;if(cos(a)>.9)continue
   s.lathe((R+.05)*cos(a),(R+.05)*sin(a),[[0,.75],[3.7,.55],[3.7,.8],[4.3,1]],cream,4,a+PI/4)
   if(cos(a+PI/n)<.85)s.pane(R*cos(a+PI/n),R*sin(a+PI/n),.7,a+PI/n,3.2,3,'',.16,0x5b6d72,white)
  }
  // Foyer with three doors under a ribbed canopy.
  s.box(17.5,0,0,8.4,17,3.9,wall);s.box(17.7,0,3.9,9.4,18.2,1.1,0xb7b3a8,0x8f8d86)
  for(let i=0;i<30;i++)s.box(22.45,-8.8+i*.607,3.95,.1,.25,1,0x8c8a84)
  s.row(21.75,0,.15,0,3,2,1.7,3,'',.14,pane,white)
  for(const v of [-8,-3.9,3.9,8])s.box(21.8,v,0,.7,1.2,3.9,cream)
  for(const v of [-5.95,5.95])s.box(21.75,v,.4,.12,2.6,2.8,0xa38a63)
  // Two raking piers, where the lattice masts of the tent used to stand.
  for(const e of [-1,1]){for(const d of [-1.6,1.6])s.quad([d,0,e*16.5],[d,0,e*21.6],[d,8.4,e*18.4],[d,8.4,e*16.5],wall);s.quad([-1.6,0,e*21.6],[1.6,0,e*21.6],[1.6,8.4,e*18.4],[-1.6,8.4,e*18.4],wall);s.quad([-1.6,8.4,e*16.5],[1.6,8.4,e*16.5],[1.6,8.4,e*18.4],[-1.6,8.4,e*18.4],cream);s.box(0,e*21.2,0,1.8,1,2.4,wall);s.pane(0,e*21.75,0,e*PI/2,1.1,2.1,'',.1,glass,cream)}
  return s
 }
 sign(s,'ЦИРК',2.08,.8,0,-1,crown+.4,.6,white)
 s.lathe(0,0,[[0,20.6],[3.4,20.6]],0xdfe3e4,n);s.lathe(0,0,[[3.4,20.6],[3.4,22.4],[4.2,22.4],[4.2,22]],blue,n)
 s.ring(0,0,.3,20.7,n,0,5,2.9,'',.2,0x33424b,wall)
 // The upper ring is sloped glass towards the square and white panels behind.
 for(let i=0;i<n;i++){
  const a=i*2*PI/n,b=a+2*PI/n,front=cos((a+b)/2)>-.25,f=(r,y,t)=>[r*cos(t),y,r*sin(t)]
  s.quad(f(22,4.2,a),f(22,4.2,b),f(20.6,7.4,b),f(20.6,7.4,a),front?0x3b4a55:wall);s.quad(f(20.6,7.4,a),f(20.6,7.4,b),f(18.8,7.75,b),f(18.8,7.75,a),front?blue:0xd4d8d9);s.quad(f(18.8,7.75,a),f(18.8,7.75,b),f(15.4,rim+.3,b),f(15.4,rim+.3,a),0xc3c8ca)
  s.quad(f(22.05,4.2,a-.02),f(22.05,4.2,a+.02),f(20.7,7.45,a+.02),f(20.7,7.45,a-.02),white)
  s.box(21.7*cos(a),21.7*sin(a),0,.7,.7,3.4,white)
 }
 // The lattice arch over the way in, on slender columns.
 const [w,arch]=[6,t=>[5.2+2*sin(t),-6*cos(t)]]
 for(const u of [26,32.5,39]){
  for(const e of [-1,1])for(const o of [-.45,.45])s.box(u,e*w+o,0,.28,.28,5.6,white)
  for(let i=0;i<10;i++){
   const [y,v]=arch(i*PI/10),[Y,V]=arch((i+1)*PI/10)
   for(const o of [0,.75])s.quad([u,y+o,v],[u,Y+o,V],[u,Y+o+.14,V],[u,y+o+.14,v],0xc7daf0);s.quad([u,y+(i%2?.8:0),v],[u,Y+(i%2?0:.8),V],[u,Y+(i%2?.12:.92),V],[u,y+(i%2?.92:.12),v],0xc7daf0)
  }
 }
 for(const e of [-1,1])s.box(32.2,e*w,5.5,14.4,1.3,.62,0x6e9ad4)
 for(let i=0;i<10;i++){const [y,v]=arch(i*PI/10),[Y,V]=arch((i+1)*PI/10);s.quad([25,y+.9,v],[39.4,y+.9,v],[39.4,Y+.9,V],[25,Y+.9,V],0x6e9ad4)}
 s.row(21.4,0,.1,0,3,3.3,2.9,3,'',.12,0x33424b,wall)
 return s
}

// ---- The hotel «Лотос», opened on 29 April 1971. Seven floors of rooms over a wide ground
// floor. The sign went when it became the Azimut in 2006, that the walls kept their colour
// is an assumption. Along u the river front, v goes inland.
export function hotel(form,plan){
 const s=new Solid(-815,138.5,-.4636),tan=0xc9a77c,dark=0x5b4a41,grey=0xa9a69c,L=[-45,33],[a,b]=L,d=[2.6,16.6],y0=4.4,h=3.15,top=y0+7*h
 s.outline(plan,0,4.2,0x55656a,0x8e8c86);s.outline(plan,3.3,1,grey)
 for(let i=0;i<19;i++)s.box(-45+i*5,.1,0,.6,.6,3.3,white)
 const mid=(d[0]+d[1])/2,u=(a+b)/2
 s.box(u,mid,4.2,b-a,d[1]-d[0],top+2.2-4.2,tan,0x77746e)
 for(const e of [-1,1]){
  const v=e<0?d[0]-.05:d[1]+.05,f=(p,q,y,Y,k,o=0)=>s.quad([p,y,v+e*o],[q,y,v+e*o],[q,Y,v+e*o],[p,Y,v+e*o],k)
  for(let j=0;j<7;j++){
   const y=y0+j*h+.95
   f(a+.8,b-.5,y,y+1.65,dark)
   for(let i=0;i<13;i++){const p=a+1.2+i*5.92;f(p,p+3.9,y+.08,y+1.57,(i*7+j*3)%4?0xa9bcc0:0xd6dbd4,.04);for(const o of [1.25,2.6])f(p+o,p+o+.1,y+.08,y+1.57,white,.07)}
  }
 }
 for(const [w,e] of [[a,-1],[b,1]]){s.box(w+e*.15,mid,4.2,.3,d[1]-d[0]+.5,top+2.5-4.2,0xd6b78c);for(let j=0;j<7;j++)s.pane(w+e*.34,mid,y0+j*h+.95,e>0?0:PI,1,1.6,'',.08,glass,grey)}
 // The porch.
 s.box(14,-.9,3.4,20,2,.75,grey);for(const p of [6,22])s.box(p,-.9,0,.7,1,3.4,cream);s.row(14,-.05,.1,-PI/2,4,2.2,1.9,2.9,'',.12,glass,white)
 for(let i=0;i<5;i++)s.box(-30+i*13,mid,top+2.2,2.4,1.6,1.4,0xb8a88f,grey)
 if(form==='lotos'){
  s.box(-31,d[0]+.6,top+2.6,24,.25,3.7,0xc3c7c4);for(let i=0;i<7;i++)s.box(-42+i*3.7,d[0]+1.4,top+2.2,.12,1.5,3.6,iron)
  sign(s,'ГОСТИНИЦА',-20,d[0]+.4,-1,0,top+4,1.3,0x6b4f4a);sign(s,'ЛОТОС',-29.8,d[0]+.4,-1,0,top+2.9,3,0xb84a3a)
 }
 return s
}

// ---- The fire house of the Rozhdestvensky part. The timber lookout burned in 1975, the
// house with the brick base has stayed. Seen from the yard, the street side is assumed.
export function fireHouse(form){
 const s=new Solid(1687,-141.5,.611),timber=0x7d6a56,trim=0xa08c72,brickwork=0xd3c7b5,roof=0x7b7a74
 s.box(0,0,0,11.6,6.8,6.4,timber);s.box(0,0,0,11.9,7.1,.5,stone);s.box(0,0,3.05,11.8,7,.22,trim)
 for(const e of [-1,1]){for(const y of [.95,3.8])s.row(0,e*3.42,y,e*PI/2,5,2.2,1.1,1.6,'',.16,glass,trim);for(const y of [.95,3.8])s.row(e*5.82,0,y,e>0?0:PI,2,2.6,1.1,1.6,'',.16,glass,trim)}
 s.roof(0,0,12.6,7.8,6.4,1.6,roof,3.4,3.4)
 s.box(0,0,6.6,5.4,5.4,3.4,brickwork);s.box(0,0,9.9,5.7,5.7,.25,brickwork)
 for(const t of [0,PI/2,PI,3*PI/2])s.row(2.72*cos(t),2.72*sin(t),8.1,t,3,1.15,.65,1.25,'r',.1,glass,trim)
 s.box(4,1.6,7,.6,.6,2.4,brick)
 if(form!=='lookout'){s.roof(0,0,5.9,5.9,10.15,1.1,roof,2.9,2.9);return s}
 s.lathe(0,0,[[10.1,3.7],[12.9,1.75]],timber,4,PI/4);for(const t of [0,PI/2,PI,3*PI/2])s.pane(2.2*cos(t),2.2*sin(t),10.5,t,1,1.3,'',.12,glass,trim)
 s.lathe(0,0,[[12.4,1.75],[16.1,1.5]],0x8a765f,8,PI/8)
 for(let i=0;i<8;i++){const a=(i+.5)*PI/4;s.box(1.62*cos(a),1.62*sin(a),12.9,.12,.12,3.2,0x65543f)}
 s.lathe(0,0,[[15.7,1.5],[16.1,2.35],[16.2,2.35],[16.2,1]],0x65543f,12);s.lathe(0,0,[[17.05,2.3],[17.15,2.3]],trim,12)
 for(let i=0;i<8;i++){const a=i*PI/4;s.box(2.2*cos(a),2.2*sin(a),16.2,.1,.1,1.8,trim)}
 s.lathe(0,0,[[16.2,1.15],[18,1.15]],timber,8,PI/8);s.lathe(0,0,[[17.8,2.5],[17.95,2.5],[19.3,.15],[19.7,0]],0x67655e,12)
 return s
}

// ---- The Central stadium before its concrete: an earth bank with a few rows of benches,
// a balustrade with urns and a gate of five arches. raf.js has the stands from 1975 on.
export const stadium={from:1955,to:1975,x:1514,z:-3452,a:.12,source:'https://volgar-fc.ru/stadium',pictures:[pastvu+'213434',pastvu+'213405']}
export function earlyStadium(){
 const s=new Solid(stadium.x,stadium.z,stadium.a),half=40,n=11,grass=0x7c9450
 const oval=[];for(const e of [1,-1])for(let i=0;i<=n;i++){const t=i*PI/n;oval.push([e*cos(t),e*sin(t),e*half])}
 const P=(i,r,y)=>{const [c,q,o]=oval[i%oval.length];return [r*c,y,o+r*q]}
 for(let i=0;i<oval.length;i++){
  const band=(r,y,R,Y,k)=>s.quad(P(i,r,y),P(i+1,r,y),P(i+1,R,Y),P(i,R,Y),k)
  band(36,.05,44,.05,0xb37a52);band(44,.05,46,.6,grass)
  for(let j=0;j<4;j++){band(46+j*1.4,.6+j*.5,46+j*1.4,1.1+j*.5,0xb9ae97);band(46+j*1.4,1.1+j*.5,47.4+j*1.4,1.1+j*.5,j%2?0xd9d1bd:0xcfc6b0)}
  band(51.6,2.6,55,3.1,0xcfc2a5);band(55,3.1,62,.02,grass)
  band(55,3.1,55,3.35,white);band(54.9,3.95,55.2,3.95,white);band(55,3.75,55,3.95,white)
  const [p,q]=[P(i,55,3.3),P(i+1,55,3.3)],m=round(hypot(q[0]-p[0],q[2]-p[2])/9)
  for(let j=0;j<m;j++)s.box(p[0]+(q[0]-p[0])*j/m,p[2]+(q[2]-p[2])*j/m,3.3,.2,.2,.5,white)
  if(i%5===0){s.box(p[0],p[2],3.1,1,1,1.1,white);s.lathe(p[0],p[2],[[4.2,.25],[4.5,.2],[4.9,.55],[5.3,.7]],white,8)}
 }
 s.box(0,0,0,68,102,.09,grass);s.box(0,0,.05,.2,102,.06,white)
 for(const e of [-1,1]){s.box(-3.6,e*50,0,.14,.14,2.4,white);s.box(3.6,e*50,0,.14,.14,2.4,white);s.box(0,e*50,2.4,7.3,.14,.14,white)}
 // The gate stands south of the bank. Its exact place is a guess.
 const g=[-20,108]
 for(let i=0;i<6;i++){const u=g[0]-11+i*4.4;s.box(u,g[1],0,.8,2,5.6,white)}
 for(let i=0;i<5;i++)for(let j=0;j<8;j++){
  const u=g[0]-8.8+i*4.4,t=j*PI/8,q=t+PI/8,x=-1.8*cos(t),X=-1.8*cos(q)
  for(const e of [-1,1])s.quad([u+x,4+1.8*sin(t),g[1]+e],[u+X,4+1.8*sin(q),g[1]+e],[u+X,6.2,g[1]+e],[u+x,6.2,g[1]+e],white)
  s.quad([u+x,4+1.8*sin(t),g[1]-1],[u+X,4+1.8*sin(q),g[1]-1],[u+X,4+1.8*sin(q),g[1]+1],[u+x,4+1.8*sin(t),g[1]+1],cream)
 }
 s.box(g[0],g[1],6.2,23.4,2.5,.4,white);s.roof(g[0],g[1],23.6,2.7,6.6,.01,tin)
 for(const e of [-1,1])s.tri([g[0]-11.7,6.6,g[1]+e*1.25],[g[0]+11.7,6.6,g[1]+e*1.25],[g[0],8.3,g[1]+e*1.25],white)
 for(const e of [-1,1])s.quad([g[0]+e*11.8,6.6,g[1]-1.35],[g[0]+e*11.8,6.6,g[1]+1.35],[g[0],8.4,g[1]+1.35],[g[0],8.4,g[1]-1.35],tin)
 for(let i=0;i<6;i++)s.box(g[0]-11+i*4.4,g[1],i>1&&i<4?8:7.2,.12,.12,1.8,iron)
 return s
}

// ---- Swan lake before 2007. Swans are on a photograph of 1958-1960. The turf ran down to
// the water, by 1975 there was a low wall. The blue hut is on the picture of 1982, a log one
// on those of 1961 and 1966, and none on the views of 1975 and 1976.
export const lakePictures=['362697','2027612','1543909','2322411','681402','542058'].map(n=>pastvu+n)
// Shore and centre of the lake, a lamp and a swan come from grounds.js.
// Apart from the lake: there are no swans on the ice.
export function lakeSwans([ox,oz],swan){
 const s=new Solid(ox,oz)
 for(const p of [[6,3,.4],[8.5,5.2,.9],[-9,8,2.6],[14,-9,4],[-22,17,1.2],[31,-26,5.4],[12,-4,3.7]])swan(s,...p)
 return s
}
export function oldLake(year,lakeShore,[ox,oz],lamp){
 const s=new Solid(ox,oz),n=lakeShore.length,wall=year>=1975,turf=0x7f9a4a
 const out=lakeShore.map((_,i)=>{const [a,b]=lakeShore[(i+n-1)%n],[c,d]=lakeShore[(i+1)%n],l=hypot(c-a,d-b);return [(b-d)/l,(c-a)/l]})
 const P=(i,k,h)=>[lakeShore[i][0]-ox+out[i][0]*k,h,lakeShore[i][1]-oz+out[i][1]*k]
 for(let i=0;i<n;i++){
  const j=(i+1)%n,band=(a,h,b,H,k)=>s.quad(P(i,a,h),P(j,a,h),P(j,b,H),P(i,b,H),k)
  if(wall){band(0,-.1,0,.34,0x7d705c);band(-.12,.34,.35,.34,0xcfc9b8);band(.35,.3,3.4,.75,turf)}else{band(0,.02,.8,.12,0x8d7a57);band(.8,.12,3.4,.75,turf)}
  band(3.4,.75,4.6,.75,turf);band(4.6,.75,6.4,.02,turf);band(6.4,.03,8.2,.03,0xcbb894)
  const [x,,z]=P(i,0,0),[X,,Z]=P(j,0,0),l=hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l,e=out[i][0]*v-out[i][1]*u>0?1:-1
  if(wall)for(let q=1;q<l/6;q++)s.box(x+u*q*6-v*.08*e,z+v*q*6+u*.08*e,-.1,.2,.2,.42,0x5c5142)
  for(let q=0;q<Math.floor(l/22);q++){
   const t=(q+.5)*22,at=(k,o=0)=>[x+u*(t+o)+v*k*e,z+v*(t+o)-u*k*e],[a,b]=at(8.4);lamp(s,a,b,0,4.2)
   const c=at(8.6,4),f=(p,h,w)=>[c[0]+u*p+v*w*e,h,c[1]+v*p-u*w*e]
   s.quad(f(-1.6,.45,0),f(1.6,.45,0),f(1.6,.45,.5),f(-1.6,.45,.5),0xa9cbd2);s.quad(f(-1.6,.5,.5),f(1.6,.5,.5),f(1.6,1,.65),f(-1.6,1,.65),0xa9cbd2)
  }
 }
 if(year>=1980){
  // Blue boards, white shutters, a pale green roof, on a raft with a ledge for the birds.
  s.box(-14,12,.02,6.4,3.6,.18,wood);s.box(-14.6,12,.2,2.6,1.9,1.5,0x3f6fb0);s.roof(-14.6,12,3.1,2.5,1.7,1,0xb9d3bd,0,0,0x3f6fb0)
  for(const e of [-1,1]){s.pane(-14.6,12+e*.97,.65,e*PI/2,.8,.7,'',.1,pane,white);for(const o of [-1.2,1.2])s.box(-14.6+o,12+e*.97,.2,.16,.08,1.5,0xb8453b)}
  s.pane(-13.28,12,.2,0,.7,1.1,'r',.1,glass,white)
 }
 return s
}
