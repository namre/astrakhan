// The Cossack holiday of 19 August near Astrakhan (Rybushkin, 1841): coins and thrown things
// are picked up from the ground at full gallop. The horse runs by itself, a tap on the left
// or right half of the screen bends the rider down to that side. The count, the pace and
// the clothes are ours. The rider: up -> down (a tap) -> up (the bend is over).
import {openGame} from './shell'
import {add,box,cross,join,lathe,loft,sub,unit} from './stage'
const THINGS=24,GAP=13.5,FIRST=30,BEND=.62,SIDE=1.2
// How far down the hand is, 0…1, t seconds after the tap. It reaches the ground for a third of a second.
export const depth=t=>t<0||t>BEND?0:t<.18?Math.sin(t/.18*Math.PI/2):t<.42?1:Math.cos((t-.42)/(BEND-.42)*Math.PI/2)
const reach=t=>depth(t)>.72
// A four-sided limb from a to b.
function limb(a,b,r,s,color){
 const n=unit(sub(b,a)),u=unit(cross(Math.abs(n[1])>.9?[0,0,1]:[0,1,0],n)),w=cross(n,u)
 const ring=(p,q)=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>p.map((v,k)=>v+(u[k]*i+w[k]*j)*q))
 return loft([ring(a,r),ring(b,s)],color)
}
const coat=0x2f4a6b,trim=0xd9a83c,skin=0xc99368,fur=0x2b2522,bay=0x8a4f2c,dark=0x35231b
const tent=(color,edge)=>join(loft([[[-2.1,0,1.7],[2.1,0,1.7],[2.1,0,-1.7],[-2.1,0,-1.7]],[[-.06,2.7,1.7],[.06,2.7,1.7],[.06,2.7,-1.7],[-.06,2.7,-1.7]]],color),box(.1,3,.1,edge,[0,0,1.75]),loft([[[-.55,0,1.74],[.55,0,1.74],[.55,0,1.71],[-.55,0,1.71]],[[-.03,1.9,1.74],[.03,1.9,1.74],[.03,1.9,1.71],[-.03,1.9,1.71]]],0x5b4636))
const tents=[tent(0xf2ead8,0x7a5a3a),tent(0xe5d4b0,0x7a5a3a),tent(0xd9dfe0,0x7a5a3a)]
const folk=[[coat,fur],[0x8f3f34,0xe9dfc8],[0x6d6a48,0x3a3330],[0xe3d8c0,0x3a3330],[0x4d3b52,0xc9543e],[coat,fur]].map(([c,h],i)=>join(lathe([[.24,0],[.3,.5],[.2,1],[.24,1.35],[.1,1.48]],c,6),lathe([[.1,1.45],[.14,1.58],[.1,1.74]],skin,6),i%3===1?lathe([[.19,1.5],[.17,1.72],[.04,1.82]],h,6):lathe([[.16,1.68],[.17,1.88],[.12,1.94]],h,6)))
const coin=lathe([[.25,0],[.27,.03],[.27,.07],[.25,.1]],0xf1efe2,10),cloth=join(loft([[[-.32,0,.2],[.3,0,.28],[.34,0,-.22],[-.26,0,-.26]],[[-.12,.2,.1],[.16,.13,.08],[.1,.2,-.1],[-.1,.12,-.08]]],0xd0402f))

// Everything on horseback looks towards -z. The gallop is laid anew for each frame.
function horse(beat,calm){
 const leap=calm?0:Math.sin(beat)*.07,rock=calm?0:Math.sin(beat+1)*.06,y=1.28+leap,parts=[]
 parts.push(loft([[.2,.14,.86],[.36,.4,.55],[.33,.38,0],[.36,.42,-.45],[.22,.26,-.82]].map(([w,h,z])=>Array.from({length:8},(_,i)=>{const a=i/8*Math.PI*2;return [Math.cos(a)*w,y+Math.sin(a)*h-rock*z,z]})),bay))
 const neck=[0,y+.12+rock*.7,-.68],head=[0,y+.78+rock*1.5,-1.28],nose=[0,y+.5+rock*1.5,-1.78]
 parts.push(limb(neck,head,.25,.13,bay),limb(add(head,[0,.05,.05]),nose,.14,.085,bay),limb(add(neck,[0,.28,.1]),add(head,[0,.14,.12]),.05,.06,dark))
 for(const s of [-1,1])parts.push(limb(add(head,[s*.08,.08,.03]),add(head,[s*.09,.29,.03]),.045,.01,bay))
 parts.push(limb([0,y+.2-rock*.8,.8],[0,y+.02,1.25],.09,.12,dark),limb([0,y+.02,1.25],[.05*Math.sin(beat),y-.45,1.55],.12,.02,dark))
 // Fore and hind legs swing in turn, the pair a little apart.
 for(const front of [1,0])for(const s of [-1,1]){
  const a=beat+(front?0:2.4)+s*.32,swing=calm?.3*s:Math.sin(a),lift=calm?0:Math.max(0,Math.cos(a)),top=[s*.2,y-.2,front?-.58:.6]
  const knee=[s*.2,y-.66+lift*.16,top[2]-swing*.34+(front?-.05:.1)],foot=[s*.2,Math.max(.06,.08+lift*.42),knee[2]-swing*.4+lift*.3]
  parts.push(limb(top,knee,front?.12:.17,.075,bay),limb(knee,foot,.07,.05,dark))
 }
 return {mesh:join(...parts),y}
}
function rider(y,k,s,prize){
 const hip=[s*.5*k,y+.42-.48*k,.08],lean=unit([s*(.62*k+.9*k*(1-k)),1-1.95*k,-.12-.2*k]),neck=add(hip,lean.map(v=>v*.62)),head=add(hip,lean.map(v=>v*.82))
 const parts=[limb(hip,neck,.2,.23,coat),limb(add(hip,lean.map(v=>v*.02)),add(hip,lean.map(v=>v*.1)),.22,.22,trim),limb(neck,head,.09,.12,skin),limb(add(hip,lean.map(v=>v*.86)),add(hip,lean.map(v=>v*1.08)),.17,.15,fur)]
 // One leg stays over the saddle, the other one bends with the body.
 for(const e of [-1,1]){const out=e===s?1-.25*k:1,kn=[e*.42*out+hip[0]*.3,y-.06+(e===-s?.28*k:0),-.2],ft=[e*.4+hip[0]*.15,y-.5+(e===-s?.42*k:0),.05];parts.push(limb([e*.14+hip[0],hip[1],hip[2]],kn,.13,.1,0x39414d),limb(kn,ft,.09,.07,dark))}
 // The near hand goes for the ground, the far one keeps the rein. With a prize it goes up.
 const near=add(neck,[s*.12,-.05*k,0]),hand=prize>0?add(neck,[s*.32,.72*Math.min(1,prize*3),-.1]):[near[0]+s*.12+s*.1*k,near[1]-.5-.08*k,near[2]-.18*(1-k)],off=add(neck,[-s*.14,0,0])
 parts.push(limb(near,hand,.08,.06,coat),limb(hand,add(hand,[0,prize>0?.1:-.1,0]),.06,.05,skin),limb(off,[0,y+.45,-.5],.08,.05,coat))
 return {mesh:join(...parts),hand}
}

export function play(ui){
 const {stage}=ui;let tall=true,phase='ride',things=[],taken=0,done=0,way=0,speed=9,beat=0,bend=-1,side=1,prize=0,held=null,cheer=0,dust=[],slide=0
 const tell=()=>ui.count('Поднято '+taken+' · Осталось '+(THINGS-done))
 function start(){
  phase='ride';taken=done=way=0;speed=9;bend=-1;prize=cheer=slide=0;held=null;dust=[]
  let last=0,run=0;things=Array.from({length:THINGS},(_,i)=>{
   let s=Math.random()<.5?-1:1;if(s===last&&++run>2){s=-s}if(s!==last)run=1;last=s
   return {side:s,z:-(FIRST+i*GAP),kind:i%5===4?cloth:coin,state:'free',turn:Math.random()*6}
  })
  tell()
 }
 const next=()=>things.find(t=>t.state==='free'&&t.z<.6)
 function lean(s){if(phase!=='ride'||bend>=0)return;side=s;bend=0;prize=0}
 function step(dt){
  speed=Math.min(14,speed+dt*.2);way+=speed*dt;beat+=dt*(9+speed*.45)
  if(bend>=0&&(bend+=dt)>BEND)bend=-1
  prize=Math.max(0,prize-dt);cheer=Math.max(0,cheer-dt)
  slide+=((bend>=0?side*.22:0)-slide)*(1-Math.exp(-dt*10))
  for(const t of things){
   const was=t.z;t.z+=speed*dt
   if(t.state!=='free')continue
   // The hand sweeps a short stretch beside the forelegs.
   if(bend>=0&&side===t.side&&reach(bend)&&t.z>-.75&&was<.55){t.state='taken';taken++;done++;held=t.kind;prize=.7;cheer=1;ui.buzz(18);ui.tip('');tell()}
   else if(t.z>.6){t.state='left';done++;if(done===3)ui.tip('');tell()}
  }
  things=things.filter(t=>t.state!=='taken'&&t.z<7)
  if(!ui.calm&&dust.length<26&&Math.floor(beat/1.6)!==Math.floor((beat-dt*(9+speed*.45))/1.6))dust.push({x:(Math.random()-.5)*.7,z:.9,t:0,r:.2+Math.random()*.2})
  dust=dust.filter(p=>(p.z+=speed*dt*.55,p.t+=dt)<.7)
  if(phase==='ride'&&done===THINGS&&bend<0&&!prize){phase='done';ui.finish(taken,THINGS,taken===THINGS?'Ни одной не оставил':taken>17?'Атаман доволен':taken>8?'Ловкий казак':'Монеты остались в пыли')}
 }
 function resize(){tall=stage.h>stage.w}
 function sight(){stage.aim([0,tall?4.3:3.6,tall?6.6:5.9],[0,tall?.75:1.15,-4.6],tall?Math.min(stage.w*1.5,stage.h*.8):stage.h*1.02)}
 function band(c,x0,x1,color,z1=-420){
  const p=[[x0,4],[x0,z1],[x1,z1],[x1,4]].map(([x,z])=>stage.project([x,0,z]));c.fillStyle=color;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill()
 }
 function far(c,ky){
  // The Don church on its hill to the left, the Boldinsky monastery beyond the creek to the right.
  const u=Math.min(stage.w*.0024,stage.h*.0017)*(tall?1.25:1),x=stage.w*.2,m=stage.w*.82
  const box=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x-w/2*u,ky-(y+h)*u,w*u,h*u+.5)},dome=(x,y,r)=>{c.fillStyle='#4f7a63';c.beginPath();c.moveTo(x-r*u,ky-y*u);c.bezierCurveTo(x-r*1.5*u,ky-(y+r*1.2)*u,x-r*.3*u,ky-(y+r*1.6)*u,x,ky-(y+r*2.6)*u);c.bezierCurveTo(x+r*.3*u,ky-(y+r*1.6)*u,x+r*1.5*u,ky-(y+r*1.2)*u,x+r*u,ky-y*u);c.fill();c.fillStyle='#d6ab45';c.fillRect(x-.6*u,ky-(y+r*2.6+7)*u,1.2*u,7*u);c.fillRect(x-2.2*u,ky-(y+r*2.6+5)*u,4.4*u,1.1*u)}
  c.fillStyle='#a79a5d';c.beginPath();c.moveTo(x-85*u,ky+1);c.quadraticCurveTo(x-30*u,ky-18*u,x,ky-15*u);c.quadraticCurveTo(x+45*u,ky-13*u,x+95*u,ky+1);c.fill()
  box(x,13,34,20,'#f4ecdb');box(x+24*u,13,16,11,'#e9dfca');box(x+36*u,13,9,30,'#f4ecdb');dome(x,33,8);dome(x+36*u,43,4)
  box(m,0,92,8,'#e6dac2');box(m-6*u,0,24,20,'#f1e7d3');box(m+22*u,0,8,30,'#f1e7d3');dome(m-6*u,20,6);dome(m+22*u,30,3.4)
  c.fillStyle='#6c7f4a';for(let i=0;i<11;i++){c.beginPath();c.ellipse(m+(-52+i*10.5)*u,ky-10*u,3.1*u,(10+i%3*3)*u,0,0,7);if(i%4!==2)c.fill()}
 }
 function draw(){
  const c=stage.canvas.getContext('2d');sight();stage.begin(c)
  const {w,h}=stage,ky=stage.project([0,stage.eye[1],-900])[1]
  let g=c.createLinearGradient(0,0,0,ky);g.addColorStop(0,'#4f93b8');g.addColorStop(.7,'#b9d8d8');g.addColorStop(1,'#f3e3bd');c.fillStyle=g;c.fillRect(0,0,w,ky+1)
  g=c.createLinearGradient(0,ky,0,h);g.addColorStop(0,'#b9b070');g.addColorStop(.3,'#98a058');g.addColorStop(1,'#7f8c48');c.fillStyle=g;c.fillRect(0,ky,w,h-ky)
  far(c,ky);band(c,-2.7,2.7,'#c8a873');band(c,-2.5,2.5,'#d8bd8b');for(const x of [-1.05,1.05])band(c,x-.13,x+.13,'#c7a571',-160)
  // Tufts and pebbles make the speed visible.
  for(let i=Math.floor(way/1.7)+36;i>=Math.floor(way/1.7)-2;i--){
   const z=way-i*1.7;if(z>4)continue;const j=Math.abs(Math.sin(i*12.9)*4375.5)%1,s=i%2?1:-1,road=i%3===0,[x,y,d]=stage.project([road?s*j*2.3:s*(3+j*7),0,z]),q=stage.f/d
   if(road){c.fillStyle='rgba(140,105,65,.55)';c.beginPath();c.ellipse(x,y,q*.09,q*.035,0,0,7);c.fill()}
   else{c.strokeStyle='#6b7a3c';c.lineWidth=Math.max(.6,q*.04);c.beginPath();for(const v of [-.2,-.05,.12]){c.moveTo(x+v*q*.5,y);c.lineTo(x+v*q*1.4,y-q*.32)}c.stroke()}
  }
  // Tents stand behind the crowd on both sides of the road.
  for(let i=Math.floor(way/11)+9;i>=Math.floor(way/11);i--)for(const s of [-1,1]){const z=way-i*11-(s>0?4:0);if(z>1||z<-100||(i+s)%4===0)continue;stage.soft(s*9.4,z,2.4,.2);stage.put(tents[Math.abs(i*3+s)%3],{at:[s*(9.4+i%3*.7),0,z],yaw:-s*Math.PI/2+s*.25*(i%2)})}
  stage.flush()
  for(let i=Math.floor(way/2.3)+34;i>=Math.floor(way/2.3);i--)for(const s of [-1,1]){
   const n=i*2+(s>0?1:0),j=Math.abs(Math.sin(n*7.3)*911.7)%1,z=way-i*2.3-j;if(z>2.5||z<-75||j>.74)continue
   const hop=cheer&&!ui.calm&&z>-26?Math.abs(Math.sin(cheer*9+n))*.24:0
   stage.soft(s*(4.3+j*2),z,.3,.22);stage.put(folk[n%folk.length],{at:[s*(4.3+j*2),hop,z],yaw:-s*Math.PI/2,size:.94+j*.12})
  }
  stage.flush()
  const goal=next()
  for(const t of things){
   if(t.z>4.5||t.z<-62)continue
   stage.soft(t.side*SIDE,t.z,.36,.25)
   if(t===goal&&t.z>-34){
    // The ring closes on the thing: when it meets the inner one, it is time to tap.
    const left=-t.z/speed-.26,r=.42+Math.max(0,left)*1.5,now=Math.abs(left)<.16,[x,y,d]=stage.project([t.side*SIDE,.02,t.z]),q=stage.f/d,flat=Math.min(.6,stage.eye[1]/d)
    c.strokeStyle=now?'#fff7d6':'rgba(255,240,190,.75)';c.lineWidth=now?4:2;c.beginPath();c.ellipse(x,y,r*q,r*q*flat,0,0,7);c.stroke()
    c.strokeStyle='rgba(120,52,30,.75)';c.lineWidth=1.5;c.beginPath();c.ellipse(x,y,.42*q,.42*q*flat,0,0,7);c.stroke()
   }
   stage.put(t.kind,{at:[t.side*SIDE,.02,t.z],yaw:t.turn,size:1.15})
  }
  stage.flush();stage.soft(slide,0,.62,.3);stage.soft(slide,-.7,.45,.2);stage.soft(slide,.6,.45,.2)
  const {mesh,y}=horse(beat,ui.calm),k=bend<0?0:depth(bend),man=rider(y,k,side,bend<0||bend>.45?prize:0),at=[slide,0,0]
  stage.put(mesh,{at});stage.put(man.mesh,{at});if(prize&&held)stage.put(held,{at:add(add(man.hand,at),[0,prize&&(bend<0||bend>.45)?.12:-.15,0]),pitch:1.2,size:.8})
  stage.flush()
  for(const p of dust){const a=p.t/.7,[x,yy,d]=stage.project([p.x+slide,.15+a*.5,p.z]);c.fillStyle='rgba(222,196,150,'+(.42*(1-a))+')';c.beginPath();c.arc(x,yy,stage.f/d*(p.r+a*.5),0,7);c.fill()}
 }
 return {start,step,draw,resize,lean,look:()=>({next:next(),speed,phase}),
  down(x){lean(x<stage.w/2?-1:1)},move(){},up(){},cancel(){},
  key(k){const s={ArrowLeft:-1,ArrowRight:1}[k];if(!s)return false;lean(s);return true}}
}
export const open=options=>openGame(play,{...options,id:'ride',title:'Монета на скаку',year:'Казачий бугор · середина XIX века',
 hint:'Коснитесь слева или справа, когда кольцо сойдётся на монете. Казак свесится и подхватит её.',
 about:'Михаил Рыбушкин в книге 1841 года пишет, что 19 августа под Астраханью казаки на полном скаку поднимали с земли монеты и брошенные вещи. Их число, темп и одежда казака придуманы для этой игры.'})
