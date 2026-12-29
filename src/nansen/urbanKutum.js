import * as T from 'three'
import {PI,abs,sqrt,sides,cos,sin,tau,tint,bark,shade,cream,soot,coal,iron,wood} from './urbanKit.js'
import {person} from './urbanPeople.js'
import {facade,tree} from './urbanArchitecture.js'
const planks=0xa9855b,canvas=0xeeddb7,cloth=0xf5ebd6
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
const shift=(a,x,y,z)=>[a[0]+x,a[1]+y,a[2]+z]
function boat(k,x0,y0,x1,y1,w,h,body,sail=0){
 const a=k.project(x0,y0,k.depth(y0)),b=k.project(x1,y1,k.depth(y1))
 const yaw=Math.atan2(b[0]-a[0],b[2]-a[2]),len=Math.hypot(b[0]-a[0],b[2]-a[2])
 const pt=(t,s,u)=>{
  const co=mix(a,b,t),r=(.07+.93*powHull(t))*s*w*.5*(1+u*.12)
  return shift(co,cos(yaw)*r,h*(u+.88*powEnd(t)),-sin(yaw)*r)
 }
 const powHull=t=>Math.pow(Math.sin(PI*t),.75)
 const powEnd=t=>Math.pow(abs(2*t-1),3)
 for(let j=0;j<12;j++){
  const t=j/12,q=(j+1)/12
  for(const s of sides){
   for(let r=0;r<3;r++){
    const u=-.65+r*.55,v=u+.55
    k.poly(tint(body,.76+.12*r+.11*k.rnd()),pt(t,s,u),pt(q,s,u),pt(q,s,v),pt(t,s,v))
   }
   k.rod(pt(t,s,1),pt(q,s,1),h*.136,planks)
   if(j%2===0)k.rod(pt(t,s,1),pt(t,s,.05),h*.1,wood)
  }
  k.poly(0x413323,pt(t,-1,.1),pt(t,1,.1),pt(q,1,.1),pt(q,-1,.1))
  if(j%3===2)k.poly(tint(planks,.66+.4*k.rnd()),pt(t,-1,.77),pt(t,1,.77),pt(t+.061,1,.77),pt(t+.061,-1,.77))
 }
 k.rod(pt(0,0,-.8),pt(0,0,1.43),h*.22,bark)
 k.rod(pt(0,0,1.42),pt(.14,0,.95),h*.09,wood)
 if(body===0x423429){
  for(let j=0;j<4;j++)k.e(...pt(.46+.055*j,.03,.87),w*.68,h*1.35,w*.36,tint(0xdfcda6,.74+.25*k.rnd()),yaw,k.rnd()*.24)
 }else{
  for(const s of sides){
   for(let j=0;j<3;j++){
    const t=.1+k.rnd()*.2,u=.63+k.rnd()*.31,r=(.52+.24*k.rnd())*s
    k.rod(pt(t,r,1),pt(u,r,1.05),h*.164,tint(planks,.66+.58*k.rnd()))
   }
   k.rod(pt(.23,.99*s,1.02),pt(.22,1*s,1.79),h*.09,bark)
  }
  for(let j=0;j<5;j++){
   const t=.57+j*.028
   k.poly(tint(canvas,.57+k.rnd()*.3),pt(t,-.91,.73),pt(t+.029,-.91,.69),pt(t+.029,.91,.72),pt(t,.91,.79))
  }
  if(k.rnd()<.42){
   for(let j=0;j<3;j++)k.ring(...pt(.38,.09,.63+j*.117),w*.39,w*.43,h*.53,bark,0,0,PI/2)
  }
 }
 if(sail){
  const root=pt(.56,0,.21),top=shift(root,5,sail,0)
  k.rod(root,top,Math.max(h*.13,.7),bark,.6)
  for(const p of [0,1])k.rod(top,pt(p,0,1.25),Math.max(.34,h*.061),0x6a543f)
  if(sail>0){
   const foot=pt(.9,0,1.65),head=shift(root,6,sail*1.02,1)
   const f=(t,u)=>shift(mix(mix(shift(root,0,h*2,0),foot,t),mix(head,shift(foot,-7,sail*.92,0),t),u),0,0,Math.sin(t*PI)*Math.sin(u*PI)*w*.38)
   for(let r=0;r<8;r++)for(let j=0;j<8;j++){
    const t=j/8,u=r/8
    k.poly(tint(canvas,.88+.04*(j%2)),f(t,u),f(t+.125,u),f(t+.125,u+.125),f(t,u+.125))
   }
   k.rod(f(0,0),f(1,0),h*.095,wood)
   k.rod(f(0,1),f(1,1),h*.092,wood)
  }
 }
}
function bridge(k,x,y,d,w,h){
 k.at(x,y,d)
 k.b(0,h,1,w,h*.24,h*1.7,tint(bark,.85))
 k.b(0,h*1.24,1,w,1.45,h*1.79,planks)
 for(let j=-4;j<=4;j++){
  const x=w*j/9
  for(const s of sides){
   k.b(x,h*.43,h*.68*s,h*.13,h*1.3,h*.13,bark)
   k.rod([x,h*.31,0],[x+s*w/22,h,h*.4],h*.064,wood)
  }
 }
 for(let j=0;j<=41;j++)k.b((j/41-.5)*w,h*1.46,h*.76,.78,h*.52,.91,iron)
 k.b(0,h*1.73,h*.77,w,.79,.71,iron)
 k.pop()
}
function shed(k,x,y,d,w,h,ry){
 k.at(x,y,d,ry)
 k.b(0,h*.45,0,w,h,w*.85,wood)
 for(let j=0;j<11;j++)k.b(0,h*j*.084,w*.42,w*.99,h*.078,h*.035,tint(planks,.77+.28*k.rnd()))
 k.b(0,h*.36,w*.461,w*.58,h*.74,1,k.rnd()<.35?shade:0x906f4a)
 for(const s of sides){
  k.b(s*w*.48,h*.46,w*.45,w*.093,h,1.3,bark)
  k.b(s*w*.271,h*1.12,0,w*.68,2.1,w*1.17,0xb7b2a1,0,-s*.55)
 }
 k.poly(planks,[-w*.49,h*.88,w*.47],[w*.49,h*.88,w*.47],[0,h*1.39,w*.47])
 k.pop()
}
export function arm(k){
 k.water()
 // Trade façades on either side of the channel and timber-faced quay.
 const edge=d=>486-.187*d
 k.b(edge(2230)+512,-k.g-82,-2230,1000,165,4750,0xb99c72,.185)
 k.b(edge(2260)+589,-k.g-60,-2260,1000,207,4750,0xb99c72,.185)
 k.b(-1217,-k.g-21,-3200,1120,97,5600,0xbca478)
 for(let j=0;j<16;j++){
  const d=970+j*224
  const x=edge(d)+176
  facade(k,x,-k.g+42,-d, -1.492,228,95+k.rnd()*89,6,tint(0xd5b98c,.72+.5*k.rnd()))
  facade(k,-722,-k.g+32,-d,1.49,228,86+45*k.rnd(),6,tint(0xe4c3a3,.74+.33*k.rnd()))
  if(j%3===1)tree(k,x-60,-k.g+56,-d,86)
 }
 for(let i=0;i<99;i++){
  const d=749+32*i, x=edge(d)+74
  k.push(x,-k.g+41,-d,-1.752)
  k.b(0,-22,-9,34,48,18,wood)
  for(let j=0;j<11;j++)k.b(0,-j*4-2,2,34,3.8,5,tint(planks,.63+.44*k.rnd()))
  k.b(0,-22,5,4.6,53,6.32,bark)
  k.b(0,0,6,36,4,6,0xc5ac86)
  k.pop()
  if(i%2!==0){
   const q=d*.001
   shed(k,k.cx+(x+46)/q,k.h+(k.g-44)/q,d,40/q,37/q,-.71)
  }
 }
 for(let i=0;i<13;i++)tree(k,-91+170*k.rnd(),-k.g,-3900-1300*k.rnd(),103+40*k.rnd())
 bridge(k,120,271,3950,302,13)
 rowboat(k)
 const vessels=[
  [421,599,741,737,30,6.9,0x4c3b2b,0],[398,563,731,682,36,6.3,0x4a3b2c,74],
  [395,536,749,633,39,7,0x6e4b31,0],[364,499,738,580,43,9,0x5d402c,0],
  [386,476,664,461,41,9,0x896849,0],[325,415,564,443,34,8,0x6e503e,0],
  [320,376,507,390,34,7,0x6c4a2d,59],[314,359,486,377,33,8,0x967555,0],
  [278,329,399,355,32,8,0x6a4735,42],[270,320,350,333,27,6.5,0x6e4a35,0],
  [97,355,-110,377,34,7,0x60452f,0],[108,337,-21,349,35,7,0x3f3c2b,0]
 ]
 for(const a of vessels)boat(k,...a)
 for(let i=0;i<11;i++){
  const y=306-i*3
  boat(k,260-i*1.5,y,335-i*4,y+11,34,7,tint(bark,.7+.45*k.rnd()),i%4===0?48:0)
  boat(k,190-i*6,y,60-i*5,y+7,35,7,tint(bark,.67+.77*k.rnd()))
 }
 k.rod(k.project(491,553,522),k.project(521,319,523),2.52,wood)
 k.rod(k.project(491,553,522),k.project(522,333,523),1.03,canvas)
 k.rod(k.project(377,494,662),k.project(703,600,511),2.1,planks)
 person(k,653,433,44,-2.14,0xddc8a9,0x544231,{hat:'',step:29})
 k.b(314,-k.g-5,-875,188,14,353,0xc0ad89,.34)
 for(let i=0;i<12;i++){
  const d=863+k.rnd()*1973
  const p=edge(d)+28+k.rnd()*19
  person(k,k.cx+1000*p/d,k.h+(k.g-1)*1000/d,33700/d,k.rnd()*6,i%2?cloth:0x815d40,shade,{step:23,hat:'',woman:i%3===0})
 }
 k.b(-31,-191,-4150,1248,98,86,0xc5b188)
 for(let i=0;i<19;i++)tree(k,-490+61*i,-k.g+33,-4000+88*k.rnd(),111+42*k.rnd())
 k.at(470,347,k.depth(344))
 for(let a=0;a<9;a++)k.b(0,a*4,-a*4,25,5,6.1,wood)
 k.pop()
 for(let j=0;j<5;j++)boat(k,42*j,352-j*10,-130+j*64,369-j*14,35,6.9,0x453526)
 for(let i=0;i<7;i++){
  const x=295+k.rnd()*97,y=357+k.rnd()*66
  boat(k,x,y,x+109,y+9,27,6.4,0x765034,0)
 }
 k.rod(k.project(576,547,505),k.project(604,415,514),2.13,bark)
 k.rod(k.project(563,583,505),k.project(694,603,505),2.64,bark)
 k.rod(k.project(522,536,546),k.project(654,581,493),1.31,wood)
 k.rod(k.project(396,477,748),k.project(532,428,750),3.7,planks)
 k.rod(k.project(330,386,1020),k.project(475,305,1032),1.4,bark)
 k.rod(k.project(446,399,945),k.project(455,285,963),1.3,wood)
 for(const [x,y,a,s] of [[599,657,.31,cloth],[626,655,.82,0xaf8059],[666,649,-1.64,cream],[651,605,2.9,0x63594f],[615,593,-.69,0xb48d67]]){
  person(k,x,y,70,a,s,bark,{seat:true,hat:'',d:k.depth(y+25)})
 }
}

function rowboat(k){
 const dinghy=new T.Group()
 k.scene.add(dinghy)
 const o=k.batch(dinghy)
 boat(o,46,611,175,500,28,5.6,0x423429)
 person(o,97,585,79,2.77,cloth,0x6d5943,{seat:true,pose:'row',hat:'',d:470})
 person(o,157,519,69,.46,0x897152,0x544e42,{seat:true,hat:'',d:591})
 o.finish()
 const pivots=[]
 for(const s of sides){
  const blade=new T.Group()
  blade.position.fromArray(k.project(104+25*s,553+2*s,503))
  const z=5*s
  const o=k.batch(blade)
  o.rod([-14*s,3,-2*s],[52*s,-10,z],1.33,wood)
  o.rod([35*s,-6.8,z*.66],[56*s,-10.65,z*1.08],2.65,bark,.66)
  o.finish()
  dinghy.add(blade);pivots.push([s,blade])
 }
 k.animate=t=>{
  const phase=t*tau/2.95
  dinghy.position.set(t*3.47+sin(phase)*.68,.27*sin(phase*1.36),-t*7.6-1.11*sin(phase))
  for(const [s,b] of pivots){
   b.rotation.y=.39*sin(phase)*s
   b.rotation.z=s*.121*(.5-.5*cos(phase))
  }
 }
}
function sheep(k,x,y,h,s){
 k.at(x,y,k.depth(y),1.94+s,h/70)
 const white=0xc6a87c,muzzle=0x594331
 for(const t of sides){
  for(const z of [-19,19]){
   k.rod([t*9,33,z],[t*11,5,z],9,0x735844,.7)
   k.e(t*11,4,z,8,7,9,coal)
  }
 }
 k.e(0,42,0,39,39,64,white)
 for(let i=0;i<127;i++){
  const a=i*2.39,b=k.rnd()*PI,u=18*sin(b)*cos(a),v=18*sin(b)*sin(a),z=29*cos(b)
  k.item('rock',u,43+v,z,9,8.7,10,tint(white,.68+k.rnd()*.44),a,k.rnd())
 }
 k.rod([0,47,19],[0,29,39],25,0xaa895b,.63)
 k.e(0,26,41,17,25,17,muzzle,0,0,-.55)
 for(const t of sides)k.e(t*10,33,38,12,4,5,muzzle,0,-t*.19)
 k.e(0,44,-31,10,15,12,0xb99c78)

 k.pop()
}
function firehouse(k){
 // Upper lookout gallery and its narrow mast, visible over the cottonwoods.
 const d=2011
 k.at(540,182,d)
 k.b(0,40,-9,14,80,11,0xd19361)
 for(const s of sides)k.b(6.6*s,43,-3.4,1.5,73,2,planks)
 for(const h of [61,76,79,80])k.b(0,h,-8,20,1.9,18,0x905837)
 k.b(0,87,-8,13,9,13,shade)
 for(const x of [-7,-2,2,7])k.b(x,87,0,1.1,10,1.1,planks)
 k.b(0,92,-8,19,2,18,iron)
 k.item('cone',0,94,-8,20,3.8,20,iron)
 k.cyl(-7,110,1,.6,44,.6,bark)
 k.pop()
}
export function beach(k){
 k.pavement(false,(x,d)=>{
  const dist=x+.357*d-232+sin(d*.043)*4+sin(.009*d)*14
  return Math.min(4,-dist*.069)+.45*cos(.073*d+.18*x)+.49*sin(x*.103)
 })
 k.water()
 // Distant banks, inset at the mouths of the approaches.
 k.b(120,-k.g-19,-2561,3041,41,1370,0xab8760,.032)
 k.b(-936,-k.g-27,-3500,1570,70,1300,0xab8760)
 for(let j=0;j<20;j++){
  const x=-849+105*j
  facade(k,x,-k.g+3,-2011,0,112,37+k.rnd()*26,5,tint(0xce9b74,.62+.6*k.rnd()))
 }
 k.at(456,181,1982)
 k.b(0,28,-33,64,55,33,0xddb383)
 k.b(0,56,-31,71,4,39,0x6a5842)
 for(let j=0;j<6;j++){
  k.b(j*10-26,41,-15,6,16,2,0x695545)
  k.b(j*10-26,43,-14,1,16,1,cream)
 }
 k.b(16,60,-22,5,12,5,bark)
 k.pop()
 firehouse(k)
 for(let i=0;i<22;i++){
  const x=-110+k.rnd()*854
  const d=1883+k.rnd()*89,h=x<370?19+k.rnd()*22:44+k.rnd()*26
  tree(k,...k.project(x,185,d),h*d*.001,tint(0x687446,.71+.55*k.rnd()))
 }
 for(const [x,h] of [[333,44],[462,49],[502,62],[569,57],[620,70],[653,84],[665,79]]){
  const d=1820
  tree(k,...k.project(x,187,d),h*d*.001,0x4c6039)
 }
 for(let i=0;i<44;i++)k.item('rock',-450+i*28,-k.g,-1849+k.rnd()*19,68,6+10*k.rnd(),51,tint(0xb79262,k.rnd()*.35+.73),k.rnd()*tau)
 bridge(k,119,189,1907,173,10)
 for(let i=0;i<36;i++)k.b(-285+i*10,-k.g+11,-1843,3,23,4,bark)
 k.b(-110,-k.g+18,-1842,355,4,4,wood)
 for(const x of [36,57,79,197]){
  k.at(x,184,1991)
  k.rod([0,0,0],[-2,67-k.rnd()*23,0],1.16,bark,.77)
  k.pop()
 }
 boat(k,557,229,781,238,58,14,0x56362a)
 boat(k,330,189,408,189,40,7,0x6b492f)
 k.rod(k.project(567,211,909),k.project(716,210,912),1.87,bark)
 for(const [x,y,a] of [[639,226,.7],[626,225,-.8]])person(k,x,y,30,a,cloth,bark,{seat:true,hat:'',d:940})
 // The original catches two children independently looking in or away.
 // Cotton clothes and colours are neutral interpretations.
 k.push(0,4.2,0)
 person(k,548,449,190,-.15,0xd7b684,0x90734e,{step:10,pose:'fold',child:true,hat:'crop',turn:-.044,barefoot:true,skin:0xb67d57,hair:0x68442d})
 person(k,512,619,184,2.27,0xf5ebd6,0xbbab92,{pose:'lean',child:true,seat:true,barefoot:true,hat:'crop',turn:-.38,hair:0x9a6e42})
 sheep(k,148,368,74,.32);sheep(k,182,353,65,.85)
 for(const [x,y,h,a] of [[105,274,67,2.81],[142,280,62,.3],[209,260,42,1.42],[33,221,33,3.1],[284,229,37,2.9],[388,227,29,.48]]){
  person(k,x,y+(x>263?11:3),h,a,x%2?0xa78a63:0xe9d2a7,0x755941,{step:12,pose:'fold',child:true,hat:'crop',barefoot:true})
 }
 k.pop()
 for(let i=0;i<28;i++){
  const x=81+k.rnd()*157,y=194+k.rnd()*32
  person(k,x,y,(y-165)*(.6+k.rnd()*.19),k.rnd()*tau,i%3?cloth:0x806a50,i%2?0x635539:0xb69e75,{hat:'',woman:i%3===0,child:i%2===0})
 }
 for(const [x,y] of [[57,255],[302,340],[188,244],[68,218]]){
  k.at(x,y,k.depth(y)*.936);k.e(0,5,0,23,10,14,0x8d755f)
  for(let i=0;i<4;i++)k.item('rock',i*3-5,8,2,9,8,15,i%2?cloth:bark,k.rnd(),k.rnd())
  k.pop()
 }
 for(let i=0;i<408;i++){
  const z=100+k.rnd()*1500
  const x=230-z*.357+sin(.009*z)*14
  const d=x-k.rnd()*43
  k.item('rock',d,-k.g+Math.min(4,(x-d)*.06),-z,k.rnd()*9+4,.3+k.rnd()*.51,k.rnd()*14+6,tint(0x9e865a,.66+.44*k.rnd()),tau*k.rnd())
 }
 for(let i=0;i<171;i++){
  const x=k.rnd()*740,y=231+k.rnd()*470
  if(x>=(y-153)*3.15-18)continue
  k.at(x,y,k.depth(y)*.932)
  const w=(y-204)*.015*k.rnd()+1.2
  k.item('rock',0,0,0,w*1.6,w,w*.9,tint(0xb7926c,.61+.61*k.rnd()),tau*k.rnd())
  k.pop()
 }
}
