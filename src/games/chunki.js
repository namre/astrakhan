// A race on chunki, the Astrakhan ice sledge: a board on two old skates. The rider kneels and
// pushes off with two iron spikes, "darts" (the Astrakhan museum, 2022; S. Sinyukov, 2018).
// Tap left and right in turn: each side is one spike. The rivals, the length of the race
// and the speed that carries over a hole in the ice are ours.
import {openGame} from './shell'
import {add,box,join,lathe,limb,loft,move} from './stage'
const LONG=300,W=4.6,FLY=8.2,REST=.42
const coats=[[0x2f5f8a,0x5a3b28],[0xa23b32,0x2d2a2c],[0x4f6b45,0x7a5a3a],[0x6a4a78,0x3b3330]]
const wood=0xa9774a,steel=0x8d9aa2,skin=0xe0a987,trousers=0x33363f
const sledge=join(box(.62,.08,1.15,wood,[0,.26,0]),box(.05,.17,1.05,wood,[-.2,.1,0]),box(.05,.17,1.05,wood,[.2,.1,0]),box(.025,.1,1.2,steel,[-.2,0,0]),box(.025,.1,1.2,steel,[.2,0,0]))
const headgear=([,hat])=>join(lathe([[.1,-.16],[.16,-.04],[.15,.1],[.05,.17]],skin,7),lathe([[.19,.02],[.21,.12],[.17,.25],[.06,.29]],hat,7),box(.07,.2,.16,hat,[-.18,-.1,.02]),box(.07,.2,.16,hat,[.18,-.1,.02]))
const heads=coats.map(headgear)
// l and r: 0 at rest, 1 when the spike has just hit the ice.
function boy(i,l,r){
 const c=coats[i][0],lean=.12+.16*Math.max(l,r),hip=[0,.6,.26],neck=[0,1.14-.1*lean,-.02-lean],parts=[sledge,limb(hip,neck,.2,.24,c),limb(add(hip,[0,-.02,0]),add(hip,[0,.09,-.02]),.23,.22,c),move(heads[i],add(neck,[0,.2,-.05]))]
 for(const s of [-1,1]){
  const k=s<0?l:r,sh=add(neck,[s*.23,-.07,0]),hand=[s*.47,.62-.1*k,-.5+.85*k],tip=[s*(.62+.05*k),k?.0:.12,hand[2]+.12+.3*k]
  parts.push(limb([s*.12,.55,.26],[s*.17,.42,-.32],.13,.1,trousers),limb([s*.17,.4,-.3],[s*.17,.38,.55],.09,.07,trousers))
  const elbow=add(sh,[s*.17,-.26,.1-.1*k]);parts.push(limb(sh,elbow,.09,.075,c),limb(elbow,hand,.075,.06,c),limb(add(hand,[0,.08,-.03]),tip,.032,.012,steel),limb(add(hand,[0,-.04,0]),add(hand,[0,.06,0]),.06,.06,0x2b2b30))
 }
 return join(...parts)
}
const fisher=join(box(.6,.42,.42,0x7a6a4c),lathe([[.34,.4],[.36,.8],[.2,1.15]],0x59624a,7),move(headgear([0,0x4a3a2c]),[0,1.33,0]),limb([.2,.85,-.2],[.35,.5,-.75],.05,.03,0x59624a),limb([.35,.5,-.75],[.4,.32,-1.05],.02,.012,wood))
const house=(w,h,wall,roof,rows)=>{
 const parts=[box(5,h,w,wall),loft([[[-2.8,h,w/2+.3],[2.8,h,w/2+.3],[2.8,h,-w/2-.3],[-2.8,h,-w/2-.3]],[[-.2,h+1.7,w/2+.3],[.2,h+1.7,w/2+.3],[.2,h+1.7,-w/2-.3],[-.2,h+1.7,-w/2-.3]]],roof)]
 for(let r=0;r<rows;r++)for(let k=0;k<Math.floor(w/2.2);k++)for(const s of [-1,1])parts.push(box(.06,1.15,.8,(k+r)%3?0x51646f:0xf0c56b,[s*2.52,1+r*2.6,-w/2+1.2+k*2.2]))
 return join(...parts)
}
const houses=[house(9,5.6,0xc98f62,0xeef3f5,2),house(7,3.2,0x8d6a4c,0xe8eef1,1),house(10,5.6,0xd9c394,0xeef3f5,2),house(8,5.6,0xa65f4a,0xe8eef1,2)]
const tree=join(limb([0,0,0],[.1,2.4,0],.16,.1,0x5a4a40),limb([.1,2.3,0],[-.8,4.2,.3],.08,.02,0x5a4a40),limb([.1,2.3,0],[.9,4.5,-.2],.08,.02,0x5a4a40),limb([.05,1.8,0],[.2,5,0],.08,.02,0x5a4a40))
const bridge=join(box(16,.5,3.4,0xb9b2a4,[0,4.1,0]),box(16,.7,.14,0x6f7c80,[0,4.6,1.6]),box(16,.7,.14,0x6f7c80,[0,4.6,-1.6]),box(1.4,4.1,3.4,0xa39b8c,[-6.2,0,0]),box(1.4,4.1,3.4,0xa39b8c,[6.2,0,0]))
const flag=join(box(.08,2.6,.08,wood),box(.9,.55,.03,0xc23a2c,[.48,2,0]))
const places=['Первое место','Второе место','Третье место','Четвёртое место']

export function play(ui){
 const {stage}=ui;let tall=true,phase='race',all=[],blocks=[],clock=0,late=0,tracks=[],bits=[],said=0
 const me=()=>all[0],place=()=>1+all.filter(r=>r!==me()&&(r.end||Infinity)<(me().end||Infinity)||r!==me()&&!r.end&&!me().end&&r.s>me().s).length
 const tell=()=>ui.count('Место '+place()+' · До финиша '+Math.max(0,Math.ceil((LONG-me().s)/10)*10)+' м')
 function start(){
  phase='race';clock=late=said=0;tracks=[];bits=[]
  all=[0,1,2,3].map(i=>({i,s:0,x:[-.8,-2.6,.9,2.7][i],vx:0,v:0,y:0,vy:0,l:0,r:0,hitL:-9,hitR:-9,stuck:0,end:0,turn:i,aim:0}))
  // Holes and fishermen in turn, a free way beside each of them.
  let s=34,side=Math.random()<.5?-1:1;blocks=[]
  for(let n=0;s<LONG-24;n++){
   const hole=n%3!==2;side=-side
   blocks.push({s,hole,x:side*(hole?.8+Math.random()*1.3:1.3+Math.random()*2),r:hole?1.35+Math.random()*.5:.55,long:hole?1.5:.6,seen:new Set()})
   s+=19-n*.35+Math.random()*4
  }
  tell()
 }
 // One push. The same arm needs time to come back, so taps in turn are the fastest.
 function push(m,side){
  if(m.stuck||m.y)return
  const key=side<0?'hitL':'hitR',fresh=Math.min(1,(clock-m[key])/REST);if(fresh<.35)return
  m[key]=clock;m.v+=1.95*fresh;m.vx-=side*1.15*fresh;m[side<0?'l':'r']=1
  if(m===me()&&!ui.calm)for(let i=0;i<4;i++)bits.push({x:m.x+side*.6,s:m.s-.2,y:.05,vx:(Math.random()-.5)*2+side,vy:1.5+Math.random()*1.5,t:0})
 }
 function meet(m,b){
  if(b.seen.has(m.i)||Math.abs(m.s-b.s)>b.long||Math.abs(m.x-b.x)>b.r+.25||m.y>.05)return
  b.seen.add(m.i);const mine=m===me()
  if(!b.hole){m.v*=.25;m.vx=(m.x<b.x?-1:1)*2.6;if(mine){ui.buzz(25);ui.tip('Рыбака надо объезжать');said=clock}return}
  if(m.v>=FLY){m.vy=2.9;m.y=.06;if(mine){ui.buzz(12);ui.tip('Перелетел!');said=clock}return}
  m.stuck=1.3;m.v=0;m.vx=0
  if(mine){ui.buzz(45);ui.tip('Мало разгона: провалился');said=clock;for(let i=0;i<14;i++)bits.push({x:m.x+(Math.random()-.5),s:m.s,y:.1,vx:(Math.random()-.5)*4,vy:2+Math.random()*3,t:0,wet:true})}
 }
 // The rivals look a little ahead and steer around what is on the ice.
 function think(m,dt){
  const b=blocks.find(b=>b.s>m.s-.5&&b.s<m.s+11);let to=[0,-2.9,-.6,2.6][m.i]
  if(b&&Math.abs(to-b.x)<b.r+.9)to=b.x+(m.x<b.x&&b.x-b.r-.9>-W||b.x+b.r+.9>W?-1:1)*(b.r+.9)
  if((m.aim-=dt)>0)return
  const off=to-m.x-m.vx*.5;m.turn=off>.35?-1:off<-.35?1:-Math.sign(m.turn||1);push(m,m.turn);m.aim=[0,.315,.345,.385][m.i]*(.94+Math.random()*.12)
 }
 function step(dt){
  clock+=dt
  for(const m of all){
   if(m!==me()&&!m.end)think(m,dt)
   if(m.stuck&&!(m.stuck=Math.max(0,m.stuck-dt))){m.s+=2.4;m.v=2.5}
   m.v*=Math.exp(-dt*(m.y?.05:m.end?.9:.5));m.vx*=Math.exp(-dt*(m.y?0:2.1));m.s+=m.v*dt;m.x+=m.vx*dt
   if(Math.abs(m.x)>W){m.x=Math.sign(m.x)*W;m.vx*=-.5;m.v*=.8;if(m===me())ui.buzz(10)}
   if(m.y){m.vy-=9.8*dt;m.y=Math.max(0,m.y+m.vy*dt)}
   m.l=Math.max(0,m.l-dt*3.2);m.r=Math.max(0,m.r-dt*3.2)
   if(!m.end){for(const b of blocks)meet(m,b);if(m.s>=LONG)m.end=clock}
  }
  for(const a of all)for(const b of all)if(a.i<b.i&&Math.abs(a.s-b.s)<1.1&&Math.abs(a.x-b.x)<.95&&!a.y&&!b.y){const k=Math.sign(a.x-b.x)||1;a.vx+=k*dt*9;b.vx-=k*dt*9}
  const last=tracks.at(-1);if(!me().y&&!me().stuck&&(!last||me().s-last[0]>.5))tracks.push([me().s,me().x]);if(tracks.length>40)tracks.shift()
  for(const b of bits){b.t+=dt;b.vy-=9*dt;b.x+=b.vx*dt;b.y+=b.vy*dt}bits=bits.filter(b=>b.y>0&&b.t<1.2)
  if(said?clock-said>1.1:clock>4.5){ui.tip('');said=0;if(clock<4.6)said=-1e9}
  if(phase==='race'){
   tell()
   // Nobody waits for a rider who does not push for long.
   if(me().end?clock-me().end>1.1:all.slice(1).every(m=>m.end)&&(late+=dt)>12){phase='done';ui.finish(0,0,places[place()-1],me().end?Math.round(me().end*10):0)}
  }
 }
 function resize(){tall=stage.h>stage.w}
 const band=(c,x0,x1,color,y0=0,y1=y0)=>{const p=[[x0,y0,4.2],[x0,y0,-230],[x1,y1,-230],[x1,y1,4.2]].map(p=>stage.project(p));c.fillStyle=color;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill()}
 const noise=i=>Math.abs(Math.sin(i*12.9898)*43758.5453)%1
 function draw(){
  const c=stage.canvas.getContext('2d'),m=me(),X=m.x*.6,z=s=>m.s-s
  stage.aim([X,tall?3.5:2.9,tall?5.9:5.2],[X+(m.x-X)*.5,tall?.5:.85,-4.5],tall?Math.min(stage.w*1.5,stage.h*.8):stage.h*1.02);stage.begin(c)
  const {w,h}=stage,ky=stage.project([X,stage.eye[1],-900])[1]
  let g=c.createLinearGradient(0,0,0,ky);g.addColorStop(0,'#5d86a8');g.addColorStop(.65,'#b9cbd6');g.addColorStop(1,'#f3d9b8');c.fillStyle=g;c.fillRect(0,0,w,ky+1);c.fillStyle='#e6edf1';c.fillRect(0,ky,w,h-ky)
  band(c,-W-3.4,-W-.5,'#cfdae1',1.1,0);band(c,W+.5,W+3.4,'#cfdae1',0,1.1);band(c,-W-.5,W+.5,'#9dbccb');band(c,-W+.4,W-.4,'#aecbd7')
  // Old scratches and drifts of snow slide by.
  for(let i=Math.floor((m.s+95)/2.1);i>=Math.floor((m.s-4)/2.1);i--){
   const s=i*2.1,j=noise(i),x=(j-.5)*2*W*.92,a=noise(i+.5)-.5
   if(i%4===0){const [px,py,d]=stage.project([x,0,z(s)]),q=stage.f/d;c.fillStyle='rgba(240,247,250,.75)';c.beginPath();c.ellipse(px,py,q*(.5+j*.6),q*.09,0,0,7);c.fill();continue}
   const p=stage.project([x,0,z(s)]),e=stage.project([x+a*1.6,0,z(s+2.4)]);c.strokeStyle='rgba(238,247,251,.7)';c.lineWidth=Math.max(.5,stage.f/p[2]*.02);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(e[0],e[1]);c.stroke()
  }
  c.strokeStyle='rgba(248,253,255,.95)';for(const o of [-.23,.23]){c.lineWidth=2;c.beginPath();let on=false,was=null;for(const [s,x] of tracks){if(z(s)>4)continue;const [px,py]=stage.project([x+o,0,z(s)]);if(on&&s-was<1.6)c.lineTo(px,py);else c.moveTo(px,py);on=true;was=s}c.stroke()}
  // The finish line.
  if(LONG-m.s<90&&z(LONG)<3.5)for(let i=0;i<12;i++)for(const r of [0,1]){const x=-W+i*W/6,p=[[x,r*.6],[x+W/6,r*.6],[x+W/6,r*.6+.6],[x,r*.6+.6]].map(([x,k])=>stage.project([x,0,z(LONG)-k]));c.fillStyle=(i+r)%2?'#26323a':'#f8fafb';c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill()}
  for(const b of blocks){
   if(!b.hole||z(b.s)>4||z(b.s)<-75)continue
   for(const [k,color] of [[1.16,'#eff7fa'],[1,'#17475a'],[.82,'#0f3546']]){c.fillStyle=color;c.beginPath();for(let i=0;i<18;i++){const a=i/18*Math.PI*2,q=k*(1+.12*Math.sin(i*2.4+b.s)),[x,y]=stage.project([b.x+Math.cos(a)*b.r*q,0,Math.min(4.4,z(b.s)+Math.sin(a)*b.long*q)]);i?c.lineTo(x,y):c.moveTo(x,y)}c.fill()}
  }
  for(let i=Math.floor((m.s+130)/13);i>=Math.floor(m.s/13);i--)for(const s of [-1,1]){const n=i*2+(s>0?1:0),at=z(i*13+6);if(at>-1.5)continue;stage.put(houses[Math.floor(noise(n)*4)],{at:[s*(13.4+noise(n+.3)*1.5),.9,at],light:.98});if(n%3)stage.put(tree,{at:[s*9.3,1,at+5.5],yaw:n,size:.9+noise(n)*.3})}
  stage.flush()
  const next=Math.ceil((m.s-2)/90)*90,spans=[next+90,next].filter(s=>s>0&&s<LONG+70&&z(s)<-.5&&z(s)>-110)
  const crowd=[...all.map(r=>({s:r.s,put(){if(r.stuck>.3)return stage.put(move(heads[r.i],[0,.25,0]),{at:[r.x,0,z(r.s)],size:1.15});stage.put(boy(r.i,r.l,r.r),{at:[r.x,r.y,z(r.s)],yaw:Math.max(-.4,Math.min(.4,-r.vx*.12)),roll:-r.vx*.05,pitch:r.y?.12:0,size:1.12})},x:r.x,r:.55,y:r.y,hide:r.stuck>.3})),...blocks.filter(b=>!b.hole).map(b=>({s:b.s,x:b.x,r:.5,put(){stage.put(fisher,{at:[b.x,0,z(b.s)],yaw:b.x>0?.7:-.7})}})),...[-1,1].map(s=>({s:LONG,x:s*(W+.2),r:.1,put(){stage.put(flag,{at:[s*(W+.2),0,z(LONG)],yaw:s>0?Math.PI:0})}})),...spans.map(s=>({s,x:0,r:0,put(){stage.put(bridge,{at:[0,0,z(s)]})}}))]
  for(const o of crowd.sort((a,b)=>b.s-a.s)){if(z(o.s)>3.4||z(o.s)<-105)continue;if(o.r&&!o.hide)stage.soft(o.x,z(o.s)+.1,o.r*(1+(o.y||0)*.4),.24);o.put();stage.flush()}
  for(const b of bits){const [x,y,d]=stage.project([b.x,b.y,z(b.s)]);c.fillStyle=b.wet?'#bfe0ea':'#fafdff';c.beginPath();c.arc(x,y,stage.f/d*(b.wet?.07:.035),0,7);c.fill()}
 }
 return {taps:true,start,step,draw,resize,look:()=>({me:me(),blocks,clock,phase}),push:side=>push(me(),side),
  down(x){if(!me().end)push(me(),x<stage.w/2?-1:1)},move(){},up(){},cancel(){},
  key(k){const s={ArrowLeft:-1,ArrowRight:1}[k];if(!s)return false;if(!me().end)push(me(),s);return true}}
}
export const open=options=>openGame(play,{...options,id:'chunki',title:'Гонка на чунках',year:'Канал · 1975',
 hint:'Касайтесь по очереди слева и справа: это дротики. Рыбаков объезжайте, через полыньи летите с разгона.',
 about:'Чунки делали из доски и двух старых коньков. На них стояли на коленях и толкались дротиками, железными прутьями с острым концом.'})
