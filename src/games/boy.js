// "Sea Battle", the arcade machine of the seventies and eighties: a periscope, a sea
// in a box and ten torpedoes, three more for ten hits. The torpedo is a row of lamps
// lit one after another. The ships and the sea are drawn anew.
import {openGame} from './shell'
const SHOTS=10,BONUS=3,LAMPS=10,RUN=1.35,EDGE=1.15,WORLD=2.35
// Silhouettes in units of the ship's length: deck line first, then what stands on it.
const ships=[
 {size:.4,hull:[[-.5,.1],[.5,.13],[.46,0],[-.47,0]],top:[[-.3,.1,.18,.05],[-.12,.1,.2,.1],[.1,.1,.13,.13],[-.03,.2,.05,.08],[.28,.11,.1,.04]],mast:[.15,.33]},
 {size:.52,hull:[[-.5,.085],[.52,.12],[.47,0],[-.48,0]],top:[[-.36,.085,.12,.05],[-.2,.085,.3,.07],[-.13,.15,.05,.09],[.02,.15,.05,.09],[.14,.085,.13,.12],[.3,.1,.12,.045]],mast:[.2,.32]},
 {size:.6,hull:[[-.5,.1],[.5,.1],[.47,0],[-.47,0]],top:[[-.45,.1,.16,.12],[-.4,.22,.06,.07],[-.1,.1,.03,.09],[.1,.1,.03,.09],[.28,.1,.03,.09],[.42,.1,.05,.04]],mast:[-.33,.3]},
 {size:.3,hull:[[-.48,.13],[.52,.18],[.44,0],[-.46,0]],top:[[-.22,.13,.24,.12],[-.14,.25,.1,.08]],mast:[0,.42]}
]
export function play(ui){
 const {stage}=ui;let phase='aim',pan=0,left=SHOTS,hits=0,bonus=false,fleet=[],shot=null,booms=[],next=0,count=0,clock=0,grip=null,seed=1,shake=0
 const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
 const limit=v=>Math.max(-EDGE,Math.min(EDGE,v))
 const tell=()=>ui.count((bonus?'Призовые торпеды: ':'Торпед: ')+left+' · Попаданий: '+hits)
 function start(){phase='aim';pan=0;left=SHOTS;hits=0;bonus=false;fleet=[];shot=null;booms=[];next=0;count=0;grip=null;seed=1+Math.floor(performance.now())%99999;tell()}
 function launch(){
  const kind=Math.floor(rnd()*ships.length),side=rnd()<.5?-1:1,first=count<2
  fleet.push({...ships[kind],x:-side*(first?.85:WORLD),v:side*(.2+Math.min(.22,count*.016)+rnd()*.1),sink:0,id:count++})
 }
 function fire(){
  if(phase!=='aim')return
  phase='run';shot={x:pan,t:0};left--;ui.tip('');ui.buzz(12);tell()
 }
 function step(dt){
  clock+=dt;shake*=Math.exp(-dt*5)
  if((next-=dt)<=0&&fleet.filter(s=>!s.sink).length<2){launch();next=1.6+rnd()*1.5}
  for(const s of fleet){s.x+=s.v*dt*(s.sink?.25:1);if(s.sink)s.sink+=dt}
  fleet=fleet.filter(s=>Math.abs(s.x)<WORLD+.2&&s.sink<2.4)
  booms=booms.filter(b=>(b.t+=dt)<1.2)
  if(phase==='run'&&(shot.t+=dt/RUN)>=1){
   const hit=fleet.find(s=>!s.sink&&Math.abs(s.x-shot.x)<s.size*.52)
   booms.push({x:shot.x,t:0,hit:!!hit});phase='rest';shot.wait=hit?1:.55
   if(hit){hit.sink=.001;hits++;shake=1;ui.buzz(60)}
   tell()
  }else if(phase==='rest'&&(shot.wait-=dt)<=0){
   if(left){phase='aim';shot=null}
   else if(!bonus&&hits===SHOTS){bonus=true;left=BONUS;phase='aim';shot=null;ui.tip('Десять из десяти! Три призовые торпеды');tell()}
   else{phase='done';ui.finish(hits,bonus?SHOTS+BONUS:SHOTS,hits>=SHOTS?'Весь флот на дне':hits>6?'Меткий торпедист':hits>2?'Море ещё волнуется':'Корабли ушли')}
  }
 }
 // The eyepiece, the lamps and the button fit the window in any shape.
 let cx=0,cy=0,R=100,lamps=true,button=[0,0,40],back=document.createElement('canvas')
 function resize(){
  const {w,h}=stage,tall=h>w
  // Under the eyepiece: the lamps (dropped on a short screen, the counter has the number), the button, the hint.
  lamps=tall?h>=640:h>=600
  if(tall){
   const r=lamps?46:38,under=lamps?92+r:34+r
   R=Math.min(w*.47,(h-150-under-r-90)/2);cx=w/2;cy=150+R+Math.max(0,h-150-2*R-under-r-100)*.3;button=[cx,cy+R+under,r]
  }
  else{R=Math.min(h*.44,w*.3);cx=w/2;cy=h*.52;button=[Math.min(w-80,cx+R+(w-cx-R)/2),h*.6,Math.min(50,h*.13)]}
  back.width=stage.canvas.width;back.height=stage.canvas.height;cabinet()
 }
 function cabinet(){
  const c=back.getContext('2d'),{w,h,scale}=stage;c.setTransform(scale,0,0,scale,0,0)
  let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#24535c');g.addColorStop(.55,'#173c45');g.addColorStop(1,'#0c242b');c.fillStyle=g;c.fillRect(0,0,w,h)
  // Painted waves on the case.
  c.lineWidth=9
  for(let i=0;i<4;i++){c.strokeStyle=['#2f6d75','#c9553a','#e3b15b','#2f6d75'][i];c.globalAlpha=.6;c.beginPath();for(let x=-20;x<=w+20;x+=6){const y=cy+R*.62+i*15+Math.sin(x*.026+i*.5)*13;x<-15?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}
  c.globalAlpha=1
  c.shadowColor='#0009';c.shadowBlur=26;c.shadowOffsetY=9;c.fillStyle='#10201f';c.beginPath();c.arc(cx,cy,R+17,0,7);c.fill();c.shadowColor='transparent'
  g=c.createLinearGradient(cx-R,cy-R,cx+R,cy+R);g.addColorStop(0,'#8d9a97');g.addColorStop(.4,'#39494a');g.addColorStop(.7,'#66716f');g.addColorStop(1,'#1c2828');c.strokeStyle=g;c.lineWidth=15;c.beginPath();c.arc(cx,cy,R+8,0,7);c.stroke()
  for(let i=0;i<12;i++){const a=i*Math.PI/6+.26;c.fillStyle='#172323';c.beginPath();c.arc(cx+Math.cos(a)*(R+8),cy+Math.sin(a)*(R+8),2.8,0,7);c.fill()}
  const [x,y,r]=button;c.fillStyle='#0b1c21';c.beginPath();c.arc(x,y,r+9,0,7);c.fill();c.strokeStyle='#7b8886';c.lineWidth=3;c.stroke()
 }
 const at=x=>cx+(x-pan)*R
 function sea(c,t){
  const horizon=cy-R*.12
  let g=c.createLinearGradient(0,cy-R,0,horizon);g.addColorStop(0,'#173a52');g.addColorStop(.55,'#8d6a68');g.addColorStop(1,'#f3b163');c.fillStyle=g;c.fillRect(cx-R,cy-R,2*R,horizon-cy+R+1)
  const sun=at(.35);c.fillStyle='#ffe2a0';c.beginPath();c.arc(sun,horizon-R*.05,R*.1,0,7);c.fill()
  c.fillStyle='#33475a88';for(let i=0;i<9;i++){const x=at(-1.9+i*.47)*.6+cx*.4,y=cy-R*(.75-.09*(i*7%5));c.beginPath();c.ellipse(x,y,R*(.2+.05*(i%3)),R*.022,0,0,7);c.fill()}
  // A far shore, so that a turn of the periscope is felt.
  c.fillStyle='#4b5560';c.beginPath();c.moveTo(at(-2.6),horizon);for(let i=0;i<=52;i++){const x=-2.6+i*.1,h=Math.max(0,Math.sin(i*.9)*.02+Math.sin(i*.37+1)*.045);c.lineTo(at(x),horizon-h*R)}c.lineTo(at(2.6),horizon);c.fill()
  for(const s of fleet)ship(c,s,horizon,t)
  g=c.createLinearGradient(0,horizon,0,cy+R);g.addColorStop(0,'#b98a5e');g.addColorStop(.06,'#4a7370');g.addColorStop(.4,'#1d525b');g.addColorStop(1,'#0a2730');c.fillStyle=g;c.fillRect(cx-R,horizon,2*R,cy+R-horizon)
  // Glints of the sun and rows of waves that grow towards the viewer.
  for(let i=1;i<16;i++){
   const k=(i/16)**1.8,y=horizon+k*(cy+R-horizon),w=R*(.035+k*.3),gap=w*2.1,off=((i*.37+t*(.05+k*.1)-pan/(gap/R))%1+1)%1
   c.strokeStyle='rgba(150,205,198,'+(.16+.2*(1-k))+')';c.lineWidth=.8+k*3
   c.beginPath();for(let x=cx-R-gap+off*gap;x<cx+R+gap;x+=gap){c.moveTo(x,y);c.quadraticCurveTo(x+w/2,y-R*.012-k*R*.035,x+w,y)}c.stroke()
   c.fillStyle='rgba(255,215,140,'+(.55*(1-k))+')';c.fillRect(sun-R*(.06+.05*Math.sin(i*2+t*2)),y,R*(.12+.08*Math.sin(i*3.1+t*2.7)),1+k*2.5)
  }
  if(phase==='run'){
   // Ten lamps, each lit in its turn.
   const on=Math.min(LAMPS-1,Math.floor(shot.t*LAMPS))
   for(let i=0;i<=on;i++){
    const k=(1-(i+.5)/LAMPS)**1.75,y=horizon+k*(cy+R*.93-horizon),r=R*(.009+k*.05),fresh=i===on?1:.4*Math.max(0,1-(on-i)*.17)
    if(fresh<=0)continue
    const q=c.createRadialGradient(at(shot.x),y,0,at(shot.x),y,r*3);q.addColorStop(0,'rgba(255,250,210,'+fresh+')');q.addColorStop(.35,'rgba(255,205,110,'+fresh*.6+')');q.addColorStop(1,'rgba(255,190,90,0)')
    c.fillStyle=q;c.beginPath();c.arc(at(shot.x),y,r*3,0,7);c.fill()
   }
  }
  for(const b of booms)boom(c,b,horizon)
 }
 function ship(c,s,horizon,t){
  const L=s.size*R,k=s.sink/2.3
  c.save();c.translate(at(s.x),horizon+R*.012+Math.sin(t*1.4+s.id)*R*.004+k*k*L*.5);c.rotate(s.sink?-.5*k*Math.sign(s.v):Math.sin(t*1.1+s.id)*.012);c.scale(Math.sign(s.v)*L,L)
  c.fillStyle='#1d2f3a';c.beginPath();s.hull.forEach(([x,y],i)=>i?c.lineTo(x,-y):c.moveTo(x,-y));c.fill()
  s.top.forEach(([x,y,w,h],i)=>{c.fillStyle=i%2?'#263c48':'#1f323e';c.fillRect(x,-y-h,w,h+.02)})
  c.strokeStyle='#1d2f3a';c.lineWidth=.012;c.beginPath();c.moveTo(s.mast[0],-.1);c.lineTo(s.mast[0],-s.mast[1]);c.moveTo(s.mast[0]-.05,-s.mast[1]*.82);c.lineTo(s.mast[0]+.05,-s.mast[1]*.82);c.stroke()
  c.fillStyle='#d98d4f';c.fillRect(-.45,-.075,.9,.008)
  if(!s.sink){c.fillStyle='#ffdf93';for(let i=0;i<5;i++)c.fillRect(-.24+i*.1,-.125,.018,.014)}
  c.restore()
 }
 function boom(c,b,horizon){
  const k=b.t/1.2,x=at(b.x)
  if(b.hit){
   const r=R*(.08+.34*Math.sqrt(k)),q=c.createRadialGradient(x,horizon-R*.05,0,x,horizon-R*.05,r);q.addColorStop(0,'rgba(255,246,200,'+(1-k)+')');q.addColorStop(.4,'rgba(255,140,50,'+(1-k)*.9+')');q.addColorStop(1,'rgba(160,40,20,0)')
   c.fillStyle=q;c.beginPath();c.arc(x,horizon-R*.05,r,0,7);c.fill()
   for(let i=0;i<9;i++){const a=i*.7+b.x*9,d=R*.36*k*(.6+.4*Math.sin(i*5));c.fillStyle='rgba(40,32,34,'+(1-k)+')';c.fillRect(x+Math.cos(a)*d,horizon-Math.abs(Math.sin(a))*d*1.3+k*k*R*.2,R*.018,R*.018)}
  }else{
   c.fillStyle='rgba(222,240,232,'+(1-k)*.85+')';for(let i=-2;i<=2;i++){c.beginPath();c.ellipse(x+i*R*.02,horizon,R*.014,R*.13*Math.sin(Math.min(1,k*1.15)*Math.PI)*(1-Math.abs(i)*.25),0,0,7);c.fill()}
  }
 }
 function draw(t){
  if(ui.calm)t*=.4
  const c=stage.canvas.getContext('2d'),dx=ui.calm?0:Math.sin(t*80)*shake*4
  c.setTransform(1,0,0,1,0,0);c.drawImage(back,0,0);c.setTransform(stage.scale,0,0,stage.scale,0,0)
  c.save();c.beginPath();c.arc(cx,cy,R,0,7);c.clip();c.translate(dx,0);sea(c,t);c.translate(-dx,0)
  // The sight, a scale of bearings and the shade at the rim.
  c.strokeStyle='rgba(8,24,28,.85)';c.lineWidth=1.6;c.beginPath();c.moveTo(cx,cy-R);c.lineTo(cx,cy-R*.24);c.moveTo(cx,cy+R*.02);c.lineTo(cx,cy+R);c.moveTo(cx-R,cy-R*.12);c.lineTo(cx-R*.14,cy-R*.12);c.moveTo(cx+R*.14,cy-R*.12);c.lineTo(cx+R,cy-R*.12)
  for(let i=-30;i<=30;i++){const x=at(i*.1);if(Math.abs(x-cx)<R){c.moveTo(x,cy+R*.62);c.lineTo(x,cy+R*(i%5?.65:.69))}}c.stroke()
  const v=c.createRadialGradient(cx,cy,R*.62,cx,cy,R);v.addColorStop(0,'rgba(3,14,18,0)');v.addColorStop(1,'rgba(3,14,18,.85)');c.fillStyle=v;c.fillRect(cx-R,cy-R,2*R,2*R)
  c.restore()
  const total=bonus?BONUS:SHOTS,y=stage.h>stage.w?cy+R+42:cy+R*.55,upright=stage.h<=stage.w,x0=cx-R-(cx-R)/2
  for(let i=0;lamps&&i<total;i++){
   const x=upright?x0+(i%2?16:-16):cx+(i-(total-1)/2)*Math.min(30,R*.19),q=upright?cy-R*.35+Math.floor(i/2)*R*.27:y
   c.fillStyle='#08171b';c.beginPath();c.arc(x,q,9,0,7);c.fill()
   const on=i<left;if(on){c.shadowColor='#ffbf55';c.shadowBlur=12}c.fillStyle=on?'#ffcf74':'#38494a';c.beginPath();c.arc(x,q,6,0,7);c.fill();c.shadowBlur=0
  }
  const [bx,by,r]=button,down=phase!=='aim',g=c.createRadialGradient(bx-r*.3,by-r*.4,r*.1,bx,by,r)
  g.addColorStop(0,down?'#a14636':'#f47c5e');g.addColorStop(1,down?'#6d2519':'#b32f1d');c.fillStyle=g;c.beginPath();c.arc(bx,by+(down?2:0),r-(down?2:0),0,7);c.fill()
  c.fillStyle='#fff3dd';c.font='800 '+Math.round(r*.36)+'px Manrope,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('Огонь',bx,by+(down?2:0))
 }
 const onButton=(x,y)=>Math.hypot(x-button[0],y-button[1])<button[2]+14
 return {start,step,draw,resize,look:()=>({phase,pan,left,hits,bonus,fleet,run:RUN}),
  // The button fires at once. Elsewhere a drag turns the periscope and a tap fires.
  down(x,y){if(onButton(x,y)){grip=null;fire()}else grip={x,pan,far:0}},
  move(x){if(grip){grip.far=Math.max(grip.far,Math.abs(x-grip.x));pan=limit(grip.pan-(x-grip.x)/R*1.15)}},
  up(){if(grip&&grip.far<9)fire();grip=null},
  cancel(){grip=null},
  key(k){
   if(k===' '||k==='Enter'){fire();return true}
   const d={ArrowLeft:-.06,ArrowRight:.06}[k];if(!d)return false
   pan=limit(pan+d);return true
  }}
}
export const open=options=>openGame(play,{...options,id:'boy',title:'Морской бой',year:'Кинотеатр «Октябрь» · 1985',
 hint:'Ведите пальцем, чтобы повернуть перископ. Стреляйте с упреждением: торпеда идёт не сразу.',
 about:'Игровые автоматы стояли на втором этаже «Октября». Был ли там «Морской бой», точно не известно. Десять торпед и три призовые были у настоящего автомата, корабли нарисованы заново.'})
