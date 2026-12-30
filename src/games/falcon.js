// Falconry with the Nogai Tatars near Astrakhan, 1636. The falcon follows the finger,
// the geese and red ducks fly ahead. The flight, the number of birds and the score are ours.
import {openGame} from './shell'
import {join,lathe,loft,turn} from './stage'
const BIRDS=24,GAP=6.4,FIRST=30,CATCH=1.15,WIDE=5.2,LOW=1.3,HIGH=6.4
const plate=(points,color)=>({v:points,faces:[{at:points.map((_,i)=>i),color},{at:points.map((_,i)=>points.length-1-i),color}]})
// Every bird flies away from the viewer, towards -z. The wings are laid anew for each beat.
function wings(beat,{span,chord,near,far,tip}){
 return [-1,1].flatMap(s=>{
  const a=beat*.75,b=beat*.35-.12,e=[s*span*.45*Math.cos(a),span*.45*Math.sin(a)],w=[e[0]+s*span*.55*Math.cos(b),e[1]+span*.55*Math.sin(b)]
  return [plate([[s*.1,0,-chord*.5],[e[0],e[1],-chord*.75],[e[0],e[1],chord*.35],[s*.1,0,chord*.55]],near),
   plate([[e[0],e[1],-chord*.75],[w[0],w[1],chord*tip],[w[0]*.93,w[1],chord*(tip+.28)],[e[0],e[1],chord*.35]],far)]
 })
}
const along=(profile,color,n=7)=>turn(lathe(profile,color,n),0,-Math.PI/2)
const tail=(color,edge,w,l,z)=>join(plate([[-.07,0,z],[.07,0,z],[w,0,z+l],[-w,0,z+l]],color),plate([[-w,.005,z+l],[w,.005,z+l],[w,.005,z+l*.82],[-w,.005,z+l*.82]],edge))
const falcon={body:join(along([[.02,-.5],[.13,-.3],[.2,0],[.17,.25],[.12,.36]],0x6a7580),along([[.12,.34],[.125,.46],[.07,.56],[.015,.6]],0x39434c),tail(0x707b86,0xe9dfc8,.17,.5,.36),
  loft([[[-.02,0,-.58],[.02,0,-.58],[0,-.05,-.6]],[[-.005,-.03,-.68],[.005,-.03,-.68],[0,-.06,-.68]]],0xe2b13f)),wing:{span:1.5,chord:.42,near:0x7d8893,far:0x4c5661,tip:.5}}
const goose={body:join(along([[.02,-.6],[.2,-.36],[.27,0],[.2,.34],[.08,.52]],0x9b8d7b),along([[.075,.45],[.07,.85],[.1,.95],[.09,1.05],[.02,1.12]],0x857662),tail(0xf1ebdd,0x6b6156,.17,.24,.5)),wing:{span:1.65,chord:.55,near:0xa89a87,far:0x574e45,tip:.1}}
const duck={body:join(along([[.02,-.46],[.17,-.28],[.23,0],[.17,.28],[.07,.42]],0xd4702a),along([[.07,.36],[.06,.55],[.1,.63],[.09,.72],[.02,.8]],0xf0cf9a),tail(0x2c2a2a,0x2c2a2a,.13,.2,.4)),wing:{span:1.3,chord:.46,near:0xf3ead6,far:0x2f3130,tip:.12}}
const hut=join(lathe([[2.3,0],[2.35,1.5]],0xa28b62,12),lathe([[2.5,1.45],[1.7,2.5],[.6,3.05],[.5,3.2]],0x7f6a50,12))

export function play(ui){
 const {stage}=ui;let phase='fly',birds=[],caught=0,done=0,way=0,speed=9,at={x:0,y:3.6},to={x:0,y:3.6},grip=null,puffs=[],beat=0,bank=0,swoop=0,seed=1,tall=true
 const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
 // A narrow phone sees less to the sides.
 const wide=()=>tall?3.7:WIDE
 const inside=(x,y)=>({x:Math.max(-wide(),Math.min(wide(),x)),y:Math.max(LOW,Math.min(HIGH,y))})
 const tell=()=>ui.count('Поймано '+caught+' · Осталось '+(BIRDS-done))
 // The birds sit on a winding line, so each next one can be reached from the last.
 function start(){
  phase='fly';caught=done=way=0;speed=9;at={x:0,y:3.6};to={...at};grip=null;puffs=[];seed=1+Math.floor(performance.now())%99999
  let x=0,y=3.6,turnAt=rnd()*6;birds=[]
  for(let i=0;i<BIRDS;i++){
   turnAt+=.55+rnd()*.75;const reach=1.4+i*.055
   const p=inside(x+Math.cos(turnAt)*reach,y+Math.sin(turnAt*1.3)*reach*.75);x=p.x;y=p.y
   birds.push({x,y,z:-(FIRST+i*GAP),kind:i%4===3||i>17&&i%2?duck:goose,phase:rnd()*7,state:'free',t:0})
  }
  tell()
 }
 function step(dt){
  speed=Math.min(13,speed+dt*.12);way+=speed*1.6*dt
  const k=1-Math.exp(-dt*9),px=at.x;at.x+=(to.x-at.x)*k;at.y+=(to.y-at.y)*k
  bank+=(Math.max(-1,Math.min(1,(at.x-px)/Math.max(dt,.001)*.09))-bank)*(1-Math.exp(-dt*8));swoop*=Math.exp(-dt*6)
  beat+=dt*(7+4*(1-swoop))
  puffs=puffs.filter(p=>(p.t+=dt)<.8)
  for(const b of birds){
   b.t+=dt
   if(b.state==='caught'){b.vy-=11*dt;b.y+=b.vy*dt;b.z+=speed*.35*dt;continue}
   b.z+=speed*dt
   if(b.state==='free'&&b.z>-.45){
    done++
    if(Math.hypot(b.x-at.x,(b.y-at.y)*1.05)<CATCH){b.state='caught';b.vy=1.5;caught++;swoop=1;puffs.push({x:b.x,y:b.y,z:b.z,t:0});ui.buzz(18);ui.tip('')}
    else b.state='gone'
    if(done===3)ui.tip('')
    tell()
   }
  }
  birds=birds.filter(b=>b.z<7&&b.y>-1)
  if(phase==='fly'&&done===BIRDS&&!birds.length){phase='done';ui.finish(caught,BIRDS,caught===BIRDS?'Ни одна не ушла':caught>16?'Сокол доволен':caught>7?'Неплохая охота':'Стая ушла')}
 }
 function resize(){tall=stage.h>stage.w}
 function sight(){
  const x=at.x*.62,y=at.y*.55+6.4
  stage.aim([x,y,tall?8.2:7],[at.x*.72,at.y*.6-(tall?.9:.2),-7],tall?Math.min(stage.w*1.55,stage.h*.78):stage.h*1.1)
 }
 const bend=z=>Math.sin(z*.021)*13+Math.sin(z*.0083+1)*17
 function strip(c,left,right,color){
  // Ground bands from the far edge to the viewer, never behind the eye.
  const zs=[];for(let z=5;z>-230;z-=z>-60?5:14)zs.push(z)
  c.fillStyle=color;c.beginPath();zs.forEach((z,i)=>{const [x,y]=stage.project([left(z),0,z]);i?c.lineTo(x,y):c.moveTo(x,y)});zs.reverse().forEach(z=>{const [x,y]=stage.project([right(z),0,z]);c.lineTo(x,y)});c.fill()
 }
 function land(c){
  const {w,h}=stage,horizon=stage.project([0,stage.eye[1],-900])[1]
  let g=c.createLinearGradient(0,0,0,horizon);g.addColorStop(0,'#3a7ba0');g.addColorStop(.62,'#a9cbc6');g.addColorStop(1,'#f4dcae');c.fillStyle=g;c.fillRect(0,0,w,horizon+1)
  g=c.createLinearGradient(0,horizon,0,h);g.addColorStop(0,'#cfc089');g.addColorStop(.25,'#b1a463');g.addColorStop(1,'#8f8a4b');c.fillStyle=g;c.fillRect(0,horizon,w,h-horizon)
  // The stone Kremlin far off: a white wall with towers under tent roofs.
  const far=-420,X=30,u=stage.f/(stage.eye[2]-far),[kx]=stage.project([X,0,far]),ky=stage.project([X,0,far])[1]
  c.fillStyle='#efe6d2';c.fillRect(kx-62*u,ky-9*u,124*u,9*u);c.fillStyle='#d8ccb3';for(let i=0;i<31;i++)c.fillRect(kx+(-62+i*4)*u,ky-10.4*u,2*u,1.6*u)
  for(const [x,t] of [[-62,17],[-34,14],[-4,21],[27,14],[60,17]]){c.fillStyle='#f6eedd';c.fillRect(kx+(x-5)*u,ky-t*u,10*u,t*u);c.fillStyle='#6f5b45';c.beginPath();c.moveTo(kx+(x-6)*u,ky-t*u);c.lineTo(kx+x*u,ky-(t+11)*u);c.lineTo(kx+(x+6)*u,ky-t*u);c.fill()}
  const mid=z=>bend(z-way)+7
  strip(c,z=>mid(z)-8.6,z=>mid(z)+8.6,'#8d9b52');strip(c,z=>mid(z)-7,z=>mid(z)+7,'#5d9ba0');strip(c,z=>mid(z)-3.5,z=>mid(z)+1.5,'#76b0b0')
  // Reeds on both banks and dry grass, the same ones as they come nearer.
  const near=Math.floor(way/3.2)
  for(let i=near+62;i>=near-1;i--){
   const z=way-i*3.2+2;if(z>4.5)continue
   for(const s of [-1,1]){
    const j=Math.abs(Math.sin(i*12.9+s*4.1)*4375.5)%1,wet=j<.62,x=wet?mid(z)+s*(7.6+j*2.2):s*(9+j*24)+mid(z)*.4
    const [px,py,d]=stage.project([x,0,z]),q=stage.f/d*(wet?1.25+j:.55);if(px<-60||px>w+60)continue
    c.strokeStyle=wet?(i%2?'#66753a':'#7c8644'):'#a39a55';c.lineWidth=Math.max(.7,q*.055);c.beginPath()
    for(const v of [-.34,-.16,.03,.2,.36]){c.moveTo(px+v*q*.5,py);c.lineTo(px+v*q*1.1,py-q*(1-Math.abs(v)*.7))}c.stroke()
    if(wet&&d<70){c.fillStyle='#8a5a3a';for(const v of [-.16,.2])c.fillRect(px+v*q*1.1-q*.03,py-q*(1-Math.abs(v)*.7)-q*.1,q*.07,q*.2)}
   }
  }
  // Huts of the camp pass by now and then.
  for(let i=Math.floor(way/47)+3;i>=Math.floor(way/47);i--){const z=way-i*47-34;if(z>2||z<-190)continue;for(const [dx,dz] of [[0,0],[6.5,-4]]){const x=mid(z)-21-dx-i%3*3;stage.soft(x+.6,z+dz,3,.2);stage.put(hut,{at:[x,0,z+dz]})}}
  stage.flush()
 }
 function draw(t){
  const c=stage.canvas.getContext('2d');sight();stage.begin(c);land(c)
  for(const b of birds)if(b.state!=='caught')stage.soft(b.x,b.z,.75,.2)
  stage.soft(at.x,0,.7,.28)
  const fly=(b,flap,o)=>stage.put(join(b.body,...wings(flap,b.wing)),o)
  for(const b of birds){
   if(b.z>4)continue
   const o={at:[b.x+(b.state==='free'?Math.sin(b.t*1.3+b.phase)*.12:0),b.y,b.z]}
   if(b.state==='caught')fly(b.kind,.9,{...o,roll:b.t*5,pitch:b.t*3});else fly(b.kind,Math.sin(b.t*(b.kind===duck?13:9)+b.phase),{...o,size:1.12})
  }
  stage.flush()
  // A ring marks the next bird to go for.
  const next=birds.find(b=>b.state==='free');if(next&&next.z>-32){const [x,y,d]=stage.project([next.x,next.y,next.z]),near=Math.min(1,(32+next.z)/10);c.strokeStyle='rgba(255,226,150,'+near*.8+')';c.lineWidth=2;c.beginPath();c.arc(x,y,stage.f/d*CATCH,0,7);c.stroke()}
  fly(falcon,ui.calm?.15:Math.sin(beat)*(.75-.5*swoop),{at:[at.x,at.y,0],roll:-bank*.7,pitch:(to.y-at.y)*.16,size:1.3});stage.flush()
  for(const p of puffs){const k=p.t/.8;c.fillStyle='rgba(250,243,226,'+(1-k)+')';for(let i=0;i<10;i++){const a=i*.63,[x,y,d]=stage.project([p.x+Math.cos(a)*k*1.7,p.y+Math.sin(a)*k*1.4-k*k*1.6,p.z+k*3]);c.beginPath();c.ellipse(x,y,stage.f/d*.1,stage.f/d*.04,a+k*4,0,7);c.fill()}}
 }
 const unitPx=()=>stage.f/(stage.eye[2]||8)
 return {start,step,draw,resize,look:()=>({at,birds,phase}),steer(x,y){to=inside(x,y)},
  down(x,y){grip={x,y,...{tx:to.x,ty:to.y}}},
  move(x,y){if(grip){const k=1.25/unitPx();to=inside(grip.tx+(x-grip.x)*k,grip.ty-(y-grip.y)*k)}},
  up(){grip=null},cancel(){grip=null},
  key(k){const d={ArrowLeft:[-.7,0],ArrowRight:[.7,0],ArrowUp:[0,.6],ArrowDown:[0,-.6]}[k];if(!d)return false;to=inside(to.x+d[0],to.y+d[1]);return true}}
}
export const open=options=>openGame(play,{...options,id:'falcon',title:'Соколиная охота',year:'Под Астраханью · 1636',
 hint:'Ведите пальцем: сокол летит за ним. Догоняйте гусей и красных уток.',
 about:'Адам Олеарий видел соколов и орлов у ногайских юрт под Астраханью и записал, что с ними берут гусей и красных уток. Погоня, число птиц и счёт придуманы для этой игры.'})
