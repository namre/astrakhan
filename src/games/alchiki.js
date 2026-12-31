// Knucklebones by the Kalmyk rules (A. Lidzhieva, National Museum of Kalmykia): painted bones
// in rows inside a ring, two bats filled with lead. Whoever knocks out two or three at once
// goes on from where the bat fell. Three rounds, the rows and the distance are ours.
import {openGame} from './shell'
import {box,join,lathe,loft,move,turn} from './stage'
const RING=3.15,BATS=2,AGAIN=2,START=[0,7.4]
// Bones of each round as [x,z] in the ring.
const rounds=[
 [[-2,0],[-1,0],[0,0],[1,0],[2,0]],
 [[0,-1.5],[-.75,-.75],[.75,-.75],[-1.5,0],[0,0],[1.5,0],[0,.9]],
 [[-1.7,-.9],[-.85,-.9],[0,-.9],[.85,-.9],[1.7,-.9],[-1.3,.35],[0,.35],[1.3,.35],[0,1.5]]
]
const total=rounds.flat().length
// The ankle bone of a sheep: narrow in the middle, two rolls with a groove at each end.
function bone(color){
 const slice=(x,w,h,groove)=>[[-.5,.12],[-.42,.8],[-.24,1],[0,1-groove],[.24,1],[.42,.8],[.5,.12],[.3,-.02],[0,groove*.35],[-.3,-.02]].map(([z,y])=>[x,y*h-h/2,z*w])
 return loft([slice(-.52,.5,.36,.22),slice(-.42,.7,.56,.34),slice(-.17,.58,.48,.12),slice(.17,.56,.46,.1),slice(.42,.72,.56,.32),slice(.52,.52,.38,.2)],color)
}
const plain=[bone(0xc4432f),bone(0xe0ab35),bone(0x8a5a37)],striker=join(bone(0xf0dfbd),lathe([[.16,.17],[.15,.27],[.03,.29]],0x77838a,7))

const child=(robe,cap,tall)=>join(
 lathe([[.5,0],[.42,.5],[.3,1.15*tall],[.17,1.32*tall]],robe,7,.75),lathe([[.34,.52*tall],[.35,.62*tall]],0x6b3a25,7,.8),
 box(.13,.62,.15,robe,[-.39,.56*tall,.12]),box(.13,.62,.15,robe,[.39,.56*tall,.12]),
 lathe([[.12,1.28*tall],[.23,1.42*tall],[.24,1.62*tall],[.15,1.76*tall]],0xb77a4e,8),
 lathe([[.27,1.66*tall],[.29,1.78*tall],[.2,1.92*tall],[.04,2*tall]],cap,8),lathe([[.05,1.98*tall],[.02,2.12*tall]],0xb8392d,5))
const tent=join(lathe([[2.5,0],[2.5,1.75]],0xa88a68,14),lathe([[2.62,1.7],[1.5,2.75],[.5,3.25],[.45,3.4]],0x8f7255,14),
 lathe([[2.54,.8],[2.54,.95]],0xd9c19a,14),box(1.15,1.5,.12,0x6b4029,[0,0,2.45]))

export function play(ui){
 const {stage}=ui,back=document.createElement('canvas')
 let phase='aim',round=0,left=BATS,score=0,bones=[],bat,pull=null,wait=0,before=0,again=false,puffs=[],flying=[],bump=0
 const world=()=>[...bones.filter(b=>!b.out),...(bat.live?[bat]:[])]
 function lay(){
  bones=rounds[round].map(([x,z],i)=>({x,z,vx:0,vz:0,y:0,vy:0,yaw:.25*Math.sin(i*7.3+round),roll:0,spin:0,r:.42,m:1,mesh:plain[i%3]}))
  left=BATS;rest()
 }
 function rest(){bat={x:START[0],z:START[1],vx:0,vz:0,y:0,vy:0,yaw:.5,roll:0,spin:0,r:.47,m:2.7,mesh:striker,live:true};again=false;phase='aim';pull=null;tell()}
 // The same bat once more, from where it fell. It is brought back if it left the screen.
 function goOn(){
  bat.x=Math.max(-3.8,Math.min(3.8,bat.x));bat.z=Math.max(-5,Math.min(START[1],bat.z));bat.vx=bat.vz=bat.spin=0
  again=true;byKey=false;keyed.turn=0;phase='aim';pull=null;ui.tip('Выбито '+(score-before)+'. Бейте с того места, где упала бита');tell()
 }
 // Where the bones are, seen from the bat. From the line it is straight ahead.
 function front(){
  if(!again)return 0
  const on=bones.filter(b=>!b.out),x=on.reduce((s,b)=>s+b.x,0)/on.length,z=on.reduce((s,b)=>s+b.z,0)/on.length
  return Math.atan2(x-bat.x,bat.z-z)
 }
 const tell=()=>ui.count('Кон '+(round+1)+' из '+rounds.length+' · Выбито '+score+' · Осталось бит '+left)
 function start(){round=0;score=0;puffs=[];flying=[];lay()}
 function hurl(dx,dz,power){
  const l=Math.hypot(dx,dz)||1,v=5+power*13.5
  bat.vx=dx/l*v;bat.vz=dz/l*v;bat.spin=(dx>=0?1:-1)*(3+power*7);bat.vy=1.2;before=score;if(!again)left--;phase='roll';pull=null;ui.tip('');tell()
 }
 function step(dt){
  for(let n=Math.max(1,Math.ceil(dt*180)),h=dt/n;n--;)if(h)move1(h)
  bump*=Math.exp(-dt*9)
  puffs=puffs.filter(p=>(p.t+=dt)<.55);flying=flying.filter(f=>(f.t+=dt)<.75)
  if(phase==='roll'&&!world().some(b=>Math.hypot(b.vx,b.vz)>.05||b.y>.01)){phase='settle';wait=.35}
  else if(phase==='settle'&&(wait-=dt)<=0){
   const on=bones.some(b=>!b.out)
   if(on&&score-before>=AGAIN)goOn()
   else if(on&&left)rest()
   else if(round+1<rounds.length){phase='next';wait=.85;bat.live=false;ui.tip(bones.every(b=>b.out)?'Выбиты все. Следующий кон':'Следующий кон')}
   else{phase='done';ui.finish(score,total,score===total?'Все альчики ваши':'Игра окончена')}
  }else if(phase==='next'&&(wait-=dt)<=0){round++;ui.tip('');lay()}
 }
 function move1(h){
  const all=world()
  for(const b of all){
   b.x+=b.vx*h;b.z+=b.vz*h;b.yaw+=b.spin*h
   b.vy-=16*h;b.y+=b.vy*h
   if(b.y<=0){b.y=0;b.vy=b.vy<-1.1?-b.vy*.35:0;if(!b.vy)b.roll=Math.round(b.roll/Math.PI)*Math.PI}
   else b.roll+=Math.hypot(b.vx,b.vz)*h*1.3
   const v=Math.hypot(b.vx,b.vz),slow=Math.max(0,v-(b.y?1.4:b===bat?5.2:7.2)*h)
   if(v){b.vx*=slow/v;b.vz*=slow/v}
   b.spin*=Math.exp(-h*(v>.1?1.2:9))
   if(b!==bat&&Math.hypot(b.x,b.z)>RING){b.out=true;score++;flying.push({b:{...b},t:0});tell()}
  }
  for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){
   const a=all[i],b=all[j],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||.001,gap=a.r+b.r-d
   if(gap<=0)continue
   const nx=dx/d,nz=dz/d,sum=a.m+b.m,hit=(a.vx-b.vx)*nx+(a.vz-b.vz)*nz
   a.x-=nx*gap*b.m/sum;a.z-=nz*gap*b.m/sum;b.x+=nx*gap*a.m/sum;b.z+=nz*gap*a.m/sum
   if(hit<=0)continue
   const p=hit*1.62/(1/a.m+1/b.m)
   a.vx-=p/a.m*nx;a.vz-=p/a.m*nz;b.vx+=p/b.m*nx;b.vz+=p/b.m*nz
   const side=(a.vx-b.vx)*-nz+(a.vz-b.vz)*nx
   a.spin+=side*.6;b.spin-=side*1.3
   if(hit>2){b.vy=Math.max(b.vy,Math.min(3.2,hit*.24));puffs.push({x:(a.x+b.x)/2,z:(a.z+b.z)/2,t:0,s:Math.min(1.3,hit*.11)});bump=Math.min(1,hit*.07);ui.buzz(Math.min(22,6+hit))}
  }
 }
 // Pull the striker back like a sling, or flick it forward. Both throw it the same way.
 function reach(){
  if(!pull)return null
  let dx=pull.x-pull.x0,dy=pull.y-pull.y0;const l=Math.hypot(dx,dy),sling=again||dy>=0
  if(l<14)return null
  if(sling){dx=-dx;dy=-dy}
  const turnTo=again?Math.atan2(dx,-dy):Math.max(-.9,Math.min(.9,Math.atan2(dx,-dy)))
  return {dx:Math.sin(turnTo),dz:-Math.cos(turnTo),power:Math.min(1,(l-14)/Math.min(190,stage.h*.24))}
 }
 let keyed={turn:0,power:.55},byKey=false
 const byKeys=(turn,power)=>{const a=front()+turn;return {dx:Math.sin(a),dz:-Math.cos(a),power}}
 const aimNow=()=>byKey?byKeys(keyed.turn,keyed.power):reach()
 function up(x,y){if(pull){pull.x=x;pull.y=y};const a=reach();pull=null;if(a&&phase==='aim')hurl(a.dx,a.dz,a.power)}
 function key(k){
  if(phase!=='aim')return k===' '||k==='Enter'
  if(k===' '||k==='Enter'){const a=byKeys(byKey?keyed.turn:0,byKey?keyed.power:.55);byKey=false;hurl(a.dx,a.dz,a.power);return true}
  const by={ArrowLeft:[-.035,0],ArrowRight:[.035,0],ArrowUp:[0,.06],ArrowDown:[0,-.06]}[k];if(!by)return false
  byKey=true;keyed.turn=Math.max(-.9,Math.min(.9,keyed.turn+by[0]));keyed.power=Math.max(.05,Math.min(1,keyed.power+by[1]));return true
 }
 function resize(){
  // The ring and the thrower's line fit both a narrow phone and a wide screen.
  const tall=stage.h/stage.w>1.15
  stage.aim([0,tall?9.8:7.4,tall?16.5:14.6],[0,0,tall?.6:.5],Math.min(stage.w*(tall?1.55:1),stage.h*(tall?1.02:1.25)))
  back.width=stage.canvas.width;back.height=stage.canvas.height;paintBack()
 }
 function paintBack(){
  const c=back.getContext('2d');stage.begin(c)
  const {w,h}=stage,horizon=stage.project([0,0,-400])[1]
  let g=c.createLinearGradient(0,0,0,Math.max(1,horizon));g.addColorStop(0,'#3f7391');g.addColorStop(.7,'#c9cdb8');g.addColorStop(1,'#f3d9a4');c.fillStyle=g;c.fillRect(0,0,w,horizon+1)
  g=c.createLinearGradient(0,horizon,0,h);g.addColorStop(0,'#d8b982');g.addColorStop(.3,'#cda56c');g.addColorStop(1,'#b98a55');c.fillStyle=g;c.fillRect(0,horizon,w,h-horizon)
  // The Volga along the edge of the steppe.
  const band=[[-400,-46],[400,-46],[400,-90],[-400,-90]].map(([x,z])=>stage.project([x,0,z]))
  c.fillStyle='#4d8f93';c.beginPath();band.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill()
  // Dry grass. The same tufts at every size of the window.
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
  for(let i=0;i<190;i++){
   const x=(rnd()-.5)*46,z=11-rnd()*42;if(Math.hypot(x,z)<4.1||Math.abs(x)<1.6&&z>0)continue
   const [px,py,d]=stage.project([x,0,z]),s=stage.f/d*.32*(.6+rnd())
   c.strokeStyle=['#9c8443','#b79a52','#87763f'][i%3];c.lineWidth=Math.max(.7,s*.12);c.beginPath()
   for(const k of [-.5,-.15,.2,.55]){c.moveTo(px,py);c.lineTo(px+k*s,py-s*(1-Math.abs(k)*.5))}c.stroke()
  }
  const line=(points,width,color)=>{c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.beginPath();points.forEach((p,i)=>{const [x,y]=stage.project(p);i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()}
  const circle=r=>Array.from({length:73},(_,i)=>[Math.cos(i/36*Math.PI)*r,0,Math.sin(i/36*Math.PI)*r])
  const pts=circle(RING-.05).map(p=>stage.project(p));c.fillStyle='rgba(255,236,196,.22)';c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill()
  line(circle(RING),4,'rgba(105,62,30,.55)');line(circle(RING-.05),1.6,'rgba(255,240,208,.75)')
  line([[-1.7,0,START[1]-.85],[1.7,0,START[1]-.85]],3,'rgba(105,62,30,.5)')
  for(const [x,z,s] of [[-9,-17,1.1],[-1.5,-25,1.05],[8.5,-19,1.2],[15,-28,1.1],[-17,-29,1.1]]){stage.soft(x+.7,z+.4,3.1*s,.22);stage.put(tent,{at:[x,0,z],size:s,yaw:-x*.02})}
  for(const [x,z,robe,cap,tall,yaw] of [[-3.9,-3.9,0x34506a,0xc79a3c,1,.5],[-2.6,-5,0x7a3a30,0xb5823a,.86,.3],[3.2,-4.7,0x5a5a44,0xc79a3c,.95,-.4],[4.6,-3.4,0x8a6238,0xb5823a,.8,-.7]]){stage.soft(x+.2,z+.1,.65,.3);stage.put(child(robe,cap,tall),{at:[x,0,z],yaw,size:1.15})}
  stage.flush();stage.begin()
 }
 function draw(t){
  const c=stage.canvas.getContext('2d');c.setTransform(1,0,0,1,0,0)
  const shake=ui.calm?0:Math.sin(t*90)*bump*3*stage.scale
  c.drawImage(back,0,shake);stage.begin()
  const a=phase==='aim'?aimNow():null
  if(a){
   for(let i=1;i<=9;i++){
    const d=.8+i*(.35+a.power*.62),[x,y,z]=stage.project([bat.x+a.dx*d,0,bat.z+a.dz*d])
    c.fillStyle='rgba(255,250,232,'+(.95-i*.075)+')';c.beginPath();c.arc(x,y,Math.max(1.4,stage.f/z*.085),0,7);c.fill()
   }
   const [x,y,z]=stage.project([bat.x,0,bat.z]),r=stage.f/z*.95
   c.lineWidth=5;c.lineCap='round';c.strokeStyle='rgba(40,28,20,.28)';c.beginPath();c.arc(x,y,r,0,7);c.stroke()
   c.strokeStyle=a.power>.85?'#d9512c':'#ffda92';c.beginPath();c.arc(x,y,r,-Math.PI/2,-Math.PI/2+a.power*Math.PI*2);c.stroke()
  }else if(phase==='aim'&&!pull&&!ui.calm){
   const [x,y,z]=stage.project([bat.x,0,bat.z]),k=(t*.8)%1;c.strokeStyle='rgba(255,244,214,'+(1-k)*.8+')';c.lineWidth=2.5;c.beginPath();c.arc(x,y,stage.f/z*(.55+k*.75),0,7);c.stroke()
  }
  const back1=a?{x:-a.dx*a.power*.9,z:-a.dz*a.power*.9}:{x:0,z:0}
  const all=world();for(const b of all)stage.soft(b.x+.1+b.y*.3+(b===bat?back1.x:0),b.z+.06+(b===bat?back1.z:0),b.r*1.15,.34/(1+b.y))
  for(const b of all)stage.put(b.mesh,{at:[b.x+(b===bat?back1.x:0),.27+b.y,b.z+(b===bat?back1.z:0)],yaw:b.yaw,pitch:b.roll,size:b===bat?1.12:1})
  for(const {b,t:k} of flying)stage.put(b.mesh,{at:[b.x+b.vx*k*.35,.3+k*3.4-k*k*4,b.z+b.vz*k*.35],yaw:b.yaw+k*7,pitch:k*9,size:Math.max(.02,1-Math.max(0,k-.35)*2.4)})
  stage.flush()
  for(const p of puffs){const [x,y,z]=stage.project([p.x,.15,p.z]),k=p.t/.55;c.fillStyle='rgba(243,220,172,'+(1-k)*.55+')';for(let i=0;i<6;i++){c.beginPath();c.arc(x+Math.cos(i*1.05)*stage.f/z*p.s*k*1.2,y+Math.sin(i*1.05)*stage.f/z*p.s*k*.5-k*6,stage.f/z*.17*p.s*(1.1-k*.6),0,7);c.fill()}}
 }
 return {start,step,draw,resize,key,up,look:()=>({again,left,score,phase}),
  down(x,y){if(phase==='aim'){byKey=false;pull={x0:x,y0:y,x,y}}},
  move(x,y){if(pull){pull.x=x;pull.y=y}},
  cancel(){pull=null}}
}
export const open=options=>openGame(play,{...options,id:'alchiki',title:'Альчики',year:'Калмыцкий базар · 1904',
 hint:'Потяните биту назад и отпустите. Выбейте альчики из круга.',
 about:'Так играли калмыки: у каждого две биты со свинцом. Кто выбил за бросок два альчика и больше, бьёт ещё раз с того места, где упала бита.'})
