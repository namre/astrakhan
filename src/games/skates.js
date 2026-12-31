// Skating on Lebedinoye Lake, 1958. The leader glides towards the finger, friends in red
// scarves hold on behind. The skates and the crowd are from memoirs (AST-NEWS, 2023),
// the chain of friends, the time and the number of people are ours.
import {openGame} from './shell'
import {box,join,lathe,limb,loft,move} from './stage'
const FRIENDS=12,TIME=60,A=21,B=15,GAP=1.25,TOP=6.4
const skin=0xe3ad8c,steel=0x5d6b75
const coats=[0x355f86,0x7b4a2d,0x4c6e4c,0x744a7d,0x2f6f73,0x8a6a34],dull=[0x3b4149,0x57493f,0x454f45,0x5a5560]
// A skater facing -z. The legs move with the stride s, from -1 to 1.
function skater(coat,hat,s,{scarf=false,hold=false,wave=false,small=1}={}){
 const lean=-.16,parts=[]
 for(const k of [-1,1]){
  const out=Math.max(0,k*s),foot=[k*(.13+.3*out),.1,.34*out-.05]
  parts.push(limb([k*.1,.78,.05],foot,.1,.07,0x33363f),box(.1,.09,.3,0x2a2522,[foot[0],.06,foot[2]-.05]),box(.03,.06,.42,steel,[foot[0],0,foot[2]-.05]))
  const sh=[k*.24,1.3,lean],hand=hold?[k*.17,1.06,-.72]:wave&&k>0?[.42,1.85,-.12]:[k*(.42+.1*Math.abs(s)),.86,lean+k*s*.34]
  parts.push(limb(sh,hand,.08,.06,coat),box(.12,.12,.12,scarf?0xb5342b:0x3a3432,[hand[0],hand[1]-.06,hand[2]]))
 }
 parts.push(loft([[[-.24,.66,.2],[-.24,.66,-.14],[.24,.66,-.14],[.24,.66,.2]].reverse(),[[-.25,1.38,.02],[-.25,1.38,-.3],[.25,1.38,-.3],[.25,1.38,.02]].reverse()],coat),
  move(lathe([[.1,0],[.15,.1],[.14,.24],[.05,.3]],skin,7),[0,1.42,lean]),move(lathe([[.17,.17],[.19,.24],[.15,.36],[.04,.4]],hat,7),[0,1.42,lean]))
 if(scarf)parts.push(move(lathe([[.17,0],[.18,.1]],0xd2392d,7),[0,1.37,lean]),box(.12,.42,.05,0xd2392d,[.1,1,.1]))
 const m=join(...parts);return small===1?m:{v:m.v.map(p=>p.map(k=>k*small)),faces:m.faces}
}
const strides=[-1,-.5,0,.5,1],memo=new Map
const pose=(key,coat,hat,s,o)=>{const i=Math.round((s+1)*2),id=key+i;if(!memo.has(id))memo.set(id,skater(coat,hat,strides[i],o));return memo.get(id)}
const poplar=join(limb([0,0,0],[0,2.6,0],.16,.12,0x6a5a4c),lathe([[.3,1.8],[.75,3.4],[.6,6],[.08,8.4]],0x9aa0a0,6))
const lamp=join(limb([0,0,0],[0,3.6,0],.08,.05,0x47535a),move(lathe([[.12,0],[.26,.22],[.05,.42]],0xffe3a0,6),[0,3.6,0]))
const bench=join(box(2,.1,.55,0x8a6a44,[0,.45,0]),box(2,.5,.08,0x8a6a44,[0,.6,.26]),box(.1,.45,.5,0x47535a,[-.8,0,0]),box(.1,.45,.5,0x47535a,[.8,0,0]))
// The cathedral and the bell tower of the kremlin above the trees, seen from the lake.
const dome=(x,y,z,r)=>join(move(lathe([[r*.62,0],[r*.62,r*1.5]],0xf6efe2,8),[x,y,z]),move(lathe([[r*.7,0],[r,r*.6],[r*.62,r*1.3],[r*.1,r*1.9],[.05,r*2.7]],0x3f7a64,8),[x,y+r*1.5,z]))
const kremlin=join(box(20,19,15,0xf3e9d8,[6,3,0]),dome(6,22,0,3),dome(-1,22,4,2.1),dome(13,22,4,2.1),dome(-1,22,-4,2.1),dome(13,22,-4,2.1),
 box(8,16,8,0xf3e9d8,[-19,3,2]),box(6.4,10,6.4,0xfaf3e6,[-19,19,2]),box(4.6,7,4.6,0xf3e9d8,[-19,29,2]),move(lathe([[2.6,0],[1.8,2],[.3,8],[.05,10]],0x5d7f86,8),[-19,36,2]),
 box(110,5.5,2,0xece3d3,[0,0,9]),...[-52,-26,30,54].map(x=>join(box(6,9,5,0xf2eadb,[x,0,9]),move(lathe([[4.6,0],[.1,5]],0x5b7568,4),[x,9,9]))))
const round=a=>Math.atan2(Math.sin(a),Math.cos(a))

export function play(ui){
 const {stage}=ui;let tall=true,phase='skate',clock=0,left=TIME,me,trail=[],chain=[],loose=[],crowd=[],to=null,turnKey=0,safe=0,said=0,marks=[],eye=[0,0]
 const tell=()=>ui.count('Друзей: '+chain.length+' из '+FRIENDS+' · '+Math.ceil(left)+' с')
 const say=t=>{ui.tip(t);said=clock}
 const inside=(x,z,k=1)=>Math.hypot(x/A,z/B)<k
 function start(){
  phase='skate';clock=said=0;safe=1.5;left=TIME;to=null;turnKey=0;me={x:0,z:8,a:0,v:3};trail=[];marks=[];chain=[]
  for(let i=1;i<=30;i++)trail.push([0,8+i*.2]);trail.reverse()
  loose=Array.from({length:FRIENDS},(_,i)=>{const a=i*2.4+Math.random()*.5,r=.32+.5*((i*5%FRIENDS)/FRIENDS);return {id:i,x:Math.sin(a)*A*r,z:-Math.cos(a)*B*r-1.5,a:Math.random()*6,t:i,shy:0}})
  // The others go round the lake one way, each in a lane.
  crowd=Array.from({length:9},(_,i)=>({id:i,turn:i/9*Math.PI*2+1,lane:[.88,.62,.4][i%3],v:[2.1,1.7,1.35][i%3],t:i,x:0,z:0,a:0}))
  eye=[0,6];step(0);tell()
 }
 function drop(from,push=1){
  for(const f of chain.splice(from)){f.shy=1.6;f.a=Math.random()*6.28;f.x+=Math.sin(f.a)*push*.5;f.z-=Math.cos(f.a)*push*.5;loose.push(f)}
 }
 function step(dt){
  clock+=dt;left=Math.max(0,left-dt);safe=Math.max(0,safe-dt)
  for(const c of crowd){c.t+=dt;c.turn-=c.v/(c.lane*(A+B)/2)*dt;const x=Math.sin(c.turn)*A*c.lane,z=-Math.cos(c.turn)*B*c.lane;if(dt)c.a=Math.atan2(x-c.x,-(z-c.z));c.x=x;c.z=z}
  // Steering: a limited turn, so the skater draws an arc instead of a corner.
  let aim=me.a
  if(turnKey)aim=me.a+turnKey*.9;else if(to&&Math.hypot(to[0]-me.x,to[1]-me.z)>.7)aim=Math.atan2(to[0]-me.x,-(to[1]-me.z))
  if(!inside(me.x,me.z,.93)){const home=Math.atan2(-me.x,me.z);if(Math.abs(round(home-aim))>1.1)aim=home}
  const d=round(aim-me.a),turn=Math.max(-2.9*dt,Math.min(2.9*dt,d));me.a+=turn
  me.v+=((TOP-Math.min(1.6,Math.abs(d)))-me.v)*(1-Math.exp(-dt*1.3))
  me.x+=Math.sin(me.a)*me.v*dt;me.z-=Math.cos(me.a)*me.v*dt
  const r=Math.hypot(me.x/A,me.z/B);if(r>.97){me.x*=.97/r;me.z*=.97/r}
  const last=trail.at(-1);if(Math.hypot(last[0]-me.x,last[1]-me.z)>.2){trail.push([me.x,me.z]);marks.push([me.x,me.z])}
  if(trail.length>140)trail.shift();if(marks.length>420)marks.shift()
  // Everybody in the chain goes along the leader's track.
  chain.forEach((f,i)=>{
   const back=(i+1)*GAP/.2,k=Math.max(0,trail.length-1-back),p=trail[Math.floor(k)],q=trail[Math.min(trail.length-1,Math.floor(k)+2)],e=1-Math.exp(-dt*14);f.t+=dt
   f.x+=(p[0]-f.x)*e;f.z+=(p[1]-f.z)*e;f.a+=round(Math.atan2(q[0]-p[0],-(q[1]-p[1]))-f.a)*e
  })
  for(const f of loose){
   f.t+=dt;f.shy=Math.max(0,f.shy-dt);f.a+=Math.sin(f.t*.7+f.id)*dt*.8;if(!inside(f.x,f.z,.8))f.a+=round(Math.atan2(-f.x,f.z)-f.a)*dt*2
   const v=f.shy?1.9:.45;f.x+=Math.sin(f.a)*v*dt;f.z-=Math.cos(f.a)*v*dt
  }
  if(phase==='skate'){
   for(const f of loose)if(!f.shy&&Math.hypot(f.x-me.x,f.z-me.z)<1.25){loose=loose.filter(o=>o!==f);chain.push(f);ui.buzz(15);if(chain.length<3)ui.tip('');break}
   if(!safe){
    const c=crowd.find(c=>Math.hypot(c.x-me.x,c.z-me.z)<.8),n=chain.findIndex((f,i)=>i>2&&Math.hypot(f.x-me.x,f.z-me.z)<.6)
    if(c){safe=1.5;me.v*=.35;ui.buzz(35);if(chain.length){drop(Math.max(0,chain.length-2));say('Столкнулись: последние отцепились')}}
    else if(n>0){safe=1.5;ui.buzz(35);drop(n);say('Цепочка порвалась')}
   }
   tell()
   if(chain.length===FRIENDS||!left){phase='done';ui.finish(chain.length,FRIENDS,chain.length===FRIENDS?'Собрались все':'Игра окончена')}
  }
  if(said&&clock-said>1.4){ui.tip('');said=0}
  const e=1-Math.exp(-dt*3.2);eye[0]+=(me.x*.8-eye[0])*e;eye[1]+=(me.z*.75-eye[1])*e
 }
 function resize(){tall=stage.h>stage.w}
 function draw(){
  const c=stage.canvas.getContext('2d'),[x0,z0]=eye,high=tall?8.6:6.4,back=tall?11.5:10.5
  stage.aim([x0,high,z0+back],[x0,0,z0-(tall?3.5:4)],tall?Math.min(stage.w*1.42,stage.h*.75):stage.h*1.15);stage.begin(c)
  const {w,h}=stage,ky=Math.max(0,stage.project([x0,high,-4000])[1])
  const sky=c.createLinearGradient(0,0,0,ky+1);sky.addColorStop(0,'#6f93b3');sky.addColorStop(1,'#f0d9c2');c.fillStyle=sky;c.fillRect(0,0,w,ky+1);c.fillStyle='#e9eff3';c.fillRect(0,ky,w,h-ky)
  stage.put(kremlin,{at:[22,-6,-290],yaw:-.12});stage.flush()
  const oval=(k,color)=>{c.fillStyle=color;c.beginPath();for(let i=0;i<=56;i++){const a=i/56*Math.PI*2,z=Math.min(z0+back-1.5,-Math.cos(a)*B*k),[x,y]=stage.project([Math.sin(a)*A*k,0,z]);i?c.lineTo(x,y):c.moveTo(x,y)}c.fill()}
  oval(1.13,'#d3dee6');oval(1.05,'#f6fafc');oval(1,'#a5c5d4');oval(.95,'#b3d0dc')
  const line=(list,color,width,o=0)=>{c.strokeStyle=color;c.lineWidth=width;c.beginPath();let on=false;for(let i=1;i<list.length;i++){const [x,z]=list[i],[u,v]=list[i-1],l=Math.hypot(x-u,z-v)||1;if(z>z0+back-1.5){on=false;continue}const [a,b]=stage.project([x+(v-z)/l*-o,0,z+(x-u)/l*-o]);on?c.lineTo(a,b):c.moveTo(a,b);on=true}c.stroke()}
  c.lineJoin='round';for(const k of [.4,.62,.88])for(const j of [-.012,.013])line(Array.from({length:49},(_,i)=>[Math.sin(i/24*Math.PI)*A*(k+j),-Math.cos(i/24*Math.PI)*B*(k+j)]),'rgba(240,248,252,.45)',1)
  for(const o of [-.13,.13])line(marks,'rgba(255,255,255,.95)',1.6,o)
  const things=[]
  for(let i=0;i<34;i++){const a=i/34*Math.PI*2,x=Math.sin(a)*A*1.24,z=-Math.cos(a)*B*1.3;things.push([z,()=>stage.put(i%5===2?lamp:i%5===4?bench:poplar,{at:[x,0,z],yaw:i%5===4?-a:i,size:i%5===4?1:.85+i%3*.12})])}
  const man=(o,mesh,lean=0)=>things.push([o.z,()=>{stage.soft(o.x,o.z,.42,.26);stage.put(mesh,{at:[o.x,0,o.z],yaw:-o.a,roll:-lean,size:1.12})}])
  const swing=(t,k=5)=>Math.sin(t*k)
  man(me,pose('me',0x1f4f86,0xf2f2ee,swing(clock)),Math.max(-.25,Math.min(.25,round((to?Math.atan2(to[0]-me.x,-(to[1]-me.z)):me.a)-me.a)*.2)))
  for(const f of chain)man(f,pose('c'+f.id%6,coats[f.id%6],coats[(f.id+2)%6],swing(clock-.12*f.id),{scarf:true,hold:true,small:.92}))
  for(const f of loose)man(f,pose('l'+f.id%6,coats[f.id%6],coats[(f.id+2)%6],f.shy?swing(f.t):0,{scarf:true,wave:true,small:.92}))
  for(const o of crowd)man(o,pose('p'+o.id%4,dull[o.id%4],0x2d2a2a,swing(o.t,3.4)))
  for(const [z,put] of things.sort((a,b)=>a[0]-b[0]))if(z<z0+back-2){put();stage.flush()}
  if(to&&phase==='skate'){const [x,y,d]=stage.project([to[0],0,to[1]]);c.strokeStyle='rgba(20,60,80,.45)';c.lineWidth=2;c.beginPath();c.ellipse(x,y,stage.f/d*.45,stage.f/d*.24,0,0,7);c.stroke()}
 }
 const point=(x,y)=>{const p=stage.ground(x,y)||stage.ground(x,stage.h*.3);if(p)to=[p[0],p[2]]}
 return {start,step,draw,resize,look:()=>({me,loose,crowd,chain,phase}),go(x,z){to=[x,z]},
  down:point,move:point,up(){to=null},cancel(){to=null},
  key(k){const s={ArrowLeft:-1,ArrowRight:1,ArrowUp:0}[k];if(s===undefined)return false;to=null;turnKey=s;return true}}
}
export const open=options=>openGame(play,{...options,id:'skates',title:'Каток на озере',year:'Лебединое озеро · 1958',
 hint:'Ведите пальцем, куда ехать. Подъезжайте к друзьям в красных шарфах, они цепляются сзади.',
 about:'Взрослые катались на хоккейных и беговых коньках, фигурные были редкостью. Малышам привязывали к валенкам двухполозные «бегунки».'})
