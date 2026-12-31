import {atYear} from './portraits'
import {inTheRoad} from './turn'
import {rafTraffic,isQuayStreet} from './raf'
import {flotilla} from './river'
import {folk,passer,harnessed} from './folk'
import {platformLife} from './platforms'
import {traffic,transportLane} from './mobility'
import {excavate} from './dig'
import {service} from './railway'
import {pose} from './sharpness'
import {stand} from './bridges'
import * as T from 'three'
import {direct} from './haze'
import {Kit,person,animal,walkDog,car,cart,bird,PI,hash,mod} from './figures'

// Dogs by year: strays in groups on the roadway, or one walker in 'every' with a
// dog on a leash. Strays are documented in 1867, 1887 and 1905. Other years have none.
const dogYears=[
 {from:1862,to:1917,stray:true,every:85},
 {from:1975,to:Infinity,stray:false,every:19}
]

// Horse carts by year and street. Cabmen are first counted in 1809, their streets are
// not named: the main streets, the bazaar and the way to the piers are условно.
// From 1975 cars use every street. No street means no carts.
const cartYears=[
 {from:1809,to:1861,streets:['Соборная','Никольская','Екатерининская','Полицейская','Белогородская','Индийская','Адмиралтейская']},
 {from:1862,to:1924,streets:['Соборная','Никольская','Екатерининская','Полицейская','Большие Исады']},
 {from:1925,to:1925,streets:['Никольская','Екатерининская','Полицейская','Большие Исады']},
 // Cars and buses. The streets of https://pastvu.com/p/1155726 and https://pastvu.com/p/1155732, the rest условно.
 {from:1958,to:1960,streets:['Александровская','Белогородская','Никольская','Екатерининская','Полицейская','Адмиралтейская','Большие Исады','Эспланадная вдоль кремля']}
]
export function hasCarts(year,street){return cartYears.some(c=>year>=c.from&&year<=c.to&&c.streets.includes(street))}

// The city is stationary between camera moves. Keep both its colour and its depth
// so people, animals and vehicles can pass behind buildings without redrawing them.
export function streets(rend,D,sky,water){
 let decks=null
 let tile=null,lastKey='',posed='',year=0,dark=false,roads=[],seconds=0,previous=0
 const base=new T.Scene(),using=new T.Camera()
 const flat=new T.ShaderMaterial({
  uniforms:{rgb:{value:null},depth:{value:null}}, depthFunc:T.AlwaysDepth,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'varying vec2 v; uniform sampler2D rgb,depth;void main(){gl_FragColor=linearToOutputTexel(texture2D(rgb,v));gl_FragDepth=texture2D(depth,v).x;}'
 })
 base.add(new T.Mesh(new T.PlaneGeometry(2,2),flat))
 const moving=new T.Scene(),sun=new T.DirectionalLight(),ambient=new T.HemisphereLight()
 sun.position.set(-2,6,5);moving.add(ambient,sun)
 const k=new Kit(moving),size=new T.Vector2()
 let lines=[],onTrack
 function set(y,land,radius,routes,network,exclude,bridges){
  lastKey=posed='';year=y;roads=[];seconds=previous=0;around.list=null
  lines=network;onTrack=exclude;decks=bridges
  for(let [w,b,a,surface,street] of routes){
   if(b||w<3||year<1817&&!land(a[0],a[1])||year<1975&&Math.hypot(a[0],a[1])>radius*1.05)continue
   for(let j=2;j<a.length;j+=2){
    let x=a[j-2],z=a[j-1],dx=a[j]-x,dz=a[j+1]-z,len=Math.hypot(dx,dz)
    if(len<(w<6?28:40)||stand(decks,x+dx*.5,z+dz*.5)>.3)continue
    let az=Math.atan2(-dz,dx),central=x===225&&z===41&&dx===210
    let rail=((y===1985||y===1987)&&isQuayStreet(a,D))||(y>=1975&&!!street)||onTrack(x+dx*.5,z+dz*.5,1.5)
    const vehicle=y>=1975||hasCarts(y,street)
    roads.push({vehicle,x,z,len,dx:dx/len,dz:dz/len,az,w:w*(y<1817?.52:1),walk:w<6||surface==="wood",rail,central,seed:roads.length+1,street})
   }
  }
  // The bridges themselves, end to end, so nobody vanishes at a bend.
  for(const d of decks.decks){
   if(d.drawn||!d.lanes.length)continue
   const n=d.x.length>>1,x=d.x[n],z=d.z[n],len=d.length,w=Math.max(d.lanes.at(-1)[1],-d.lanes[0][0])*2,street=d.name
   const drive=d.lanes.length>1||w<6.8?d.lanes.flatMap(([a,b])=>b-a>=6.5?[a+(b-a)*.27,a+(b-a)*.73]:[(a+b)/2]):[-w*.217,w*.217]
   if(year<1975&&Math.hypot(x,z)>radius*1.05)continue
   roads.push({vehicle:d.form!=='foot'&&!d.people&&(y>=1975||hasCarts(y,street)),x,z,len,dx:1,dz:0,az:0,w,walk:w<6||d.form==='timber'&&!d.walk,rail:onTrack(x,z,1.5),seed:roads.length+1,street,deck:d,drive})
  }
 }
 // Place on a deck, s along it and o to the right.
 function along(d,s,o){
  let lo=0,hi=d.s.length-1
  while(lo+1<hi){const m=(lo+hi)>>1;if(d.s[m]<=s)lo=m;else hi=m}
  const t=(s-d.s[lo])/(d.s[hi]-d.s[lo]),x=d.x[hi]-d.x[lo],z=d.z[hi]-d.z[lo],l=Math.hypot(x,z)
  return {x:d.x[lo]+x*t-(d.nx[lo]*(t-1)-d.nx[hi]*t)*o,z:d.z[lo]+z*t-(d.nz[lo]*(t-1)-d.nz[hi]*t)*o,a:Math.atan2(-z,x),y:d.h[lo]+(d.h[hi]-d.h[lo])*t+(o<d.lanes[0][0]||o>d.lanes.at(-1)[1]?.15:.02),slope:Math.atan((d.h[hi]-d.h[lo])/l)}
 }
 // The figures step at the rate of a resting city, see tick() in app.js, while the
 // camera may turn faster than that. What was placed stays on the screen as long as
 // the camera is within the margin of the last placement.
 const STEP=36,CLOSER=28
 const field=new T.Frustum(),strict=new T.Frustum(),lens=new T.Matrix4(),ahead=new T.Vector3(),bound=new T.Sphere()
 const last={p:new T.Vector3(),q:new T.Quaternion(),pixels:0,frame:0},eye={p:new T.Vector3(),q:new T.Quaternion(),t:-1,pixels:0,at:0,move:0,turn:0}
 // Roads around the camera. The list is made again after a walk of 'SLACK' metres.
 const SLACK=60,around={x:0,z:0,area:0,list:null}
 function nearby(cx,cz,area){
  const n=around
  if(!n.list||n.area!==area||(n.x-cx)**2+(n.z-cz)**2>SLACK*SLACK){
   n.x=cx;n.z=cz;n.area=area;n.list=roads.filter(a=>distance(a,cx,cz)<=(area+SLACK)**2)
  }
  const relevant=[]
  for(const a of n.list){
   a.near=distance(a,cx,cz)
   if(a.near<=area*area&&inView(a))relevant.push(a)
  }
  return relevant.sort((a,b)=>a.near-b.near)
 }
 function distance(a,cx,cz){
  if(a.deck){
   const {x,z}=a.deck
   let near=Infinity
   for(let i=1;i<x.length;i++){
    const X=x[i]-x[i-1],Z=z[i]-z[i-1],t=Math.max(0,Math.min(1,((cx-x[i-1])*X+(cz-z[i-1])*Z)/(X*X+Z*Z)))
    near=Math.min(near,(x[i-1]+X*t-cx)**2+(z[i-1]+Z*t-cz)**2)
   }
   return near
  }
  const u=Math.max(0,Math.min(a.len,(cx-a.x)*a.dx+(cz-a.z)*a.dz))
  return (a.x+a.dx*u-cx)**2+(a.z+a.dz*u-cz)**2
 }
 // Whether any place on the road can be in the picture.
 function inView(a){
  // Bridges bend and rise, their figures are tested one by one.
  if(a.deck)return true
  const r=reach+a.w/2+5,X=a.x+a.dx*a.len,Z=a.z+a.dz*a.len
  for(const {normal:n,constant:c} of field.planes){
   const d=n.y*1.44+c
   if(n.x*a.x+n.z*a.z+d<-r&&n.x*X+n.z*Z+d<-r)return false
  }
  return true
 }
 let reach=0
 const inside=(f,x,y,z,r)=>{bound.center.set(x,y,z);bound.radius=r;return f.intersectsSphere(bound)}
 // Whether the figures of the last placement still serve this camera at the time t.
 function settled(camera,t,now,run,pixels){
  return eye.t>=0&&eye.pixels===pixels&&(run?now-eye.at<(camera.position.y<10?CLOSER:STEP):t===eye.t)&&
   eye.p.distanceTo(camera.position)<=eye.move+1e-3&&eye.q.angleTo(camera.quaternion)<=eye.turn+1e-5
 }
 function animate(camera,now,run,ride){
  if(ride)seconds=ride.time
  if(run&&previous)seconds+=Math.min(.11,Math.max(0,now-previous)/1000)
  if(!previous)eye.t=-1
  previous=now
  const t=seconds,cp=camera.position,pixels=camera.projectionMatrix.elements[5]*innerHeight*rend.getPixelRatio()/2
  // A margin for the frames before the next placement, if there will be any: three
  // times what the camera has just done, or nothing on a slow or resting screen.
  const quick=!ride&&now-last.frame<STEP*.75&&pixels===last.pixels
  const move=quick?Math.min(12,3*last.p.distanceTo(cp)):0,turn=quick?Math.min(.12,3*last.q.angleTo(camera.quaternion)):0
  last.p.copy(cp);last.q.copy(camera.quaternion);last.pixels=pixels;last.frame=now
  if(!ride&&settled(camera,t,now,run,pixels))return
  eye.p.copy(cp);eye.q.copy(camera.quaternion);eye.t=t;eye.pixels=pixels;eye.at=now;eye.move=move;eye.turn=turn
  strict.setFromProjectionMatrix(lens.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  field.copy(strict);camera.getWorldDirection(ahead)
  // Lean the planes outwards by the margin of the turn.
  if(turn)for(const p of field.planes){p.normal.addScaledVector(ahead,turn*1.1);p.constant-=turn*1.1*ahead.dot(cp)}
  reach=4.9+move
  k.reset();k.look(cp.x,cp.y,cp.z,pixels)
  const cx=cp.x,cz=cp.z,area=cp.y<10?110:285
  // Only test streets within sight. One traffic stream and two walking lanes
  // per segment, with the busiest roads kept closest to the observer.
  const relevant=nearby(cx,cz,area)
  let count=0
  const dogs=dogYears.find(d=>year>=d.from&&year<=d.to)
  for(let a of relevant){
   let {vehicle,x,z,az,dx,dz,w,len,walk,rail,central,seed,street,deck,drive}=a
   const on=(u,side,dir=1,scale=1,vehicle=false)=>{
    if(u<1||u>len-1)return false
    const p=deck&&along(deck,u,Math.max(deck.l+.45,Math.min(deck.r-.45,side)))
    const px=p?p.x:x+dx*u-dz*side,pz=p?p.z:z+dz*u+dx*side
    if(p&&(px-cx)**2+(pz-cz)**2>area*area*2)return false
    // A street may run on the approach of a bridge.
    const h=p?p.y:stand(decks,px,pz),y=1.44+(h||0)
    if(!inside(field,px,y,pz,reach))return false
    if(year===1896||year===1912){
     const u=(px+3)*.807+(pz+324)*.590,v=(pz+324)*.807-(px+3)*.590
     // Preserve the pedestrians and carriages posed in the foreground.
     if(u>159&&u<224&&Math.abs(v)<21||year===1912&&u>-10&&u<10&&v>-16&&v<21) return false
    }
    const anchor=atYear[year]
    if(anchor?.some(t=>Math.hypot(t.x-px,t.z-pz)<(vehicle?3.4:1.55)))return false
    if(inTheRoad(year,px,pz,vehicle))return false
    if(year<1817&&(pz<-.67*px-110||year<1710&&pz>341))return false
    if(Math.hypot(px-cx,pz-cz)<(cp.y-(h||0)<3?.74+move:0))return false
    if(onTrack(px,pz,vehicle?1.31:.19))return false
    k.push(px,Math.max(.008,h??0),pz,(p?p.a:az)+(dir<0?PI:0),scale,p&&vehicle?p.slope*dir:0)
    // Those in the margin do not count.
    if(inside(strict,px,y,pz,4.9))count++
    return true
   }
   if(!walk&&!rail&&vehicle&&!transportLane(year,x+dx*len*.5,z+dz*len*.5)){
    const modern=year>=1958
    for(let dir of w>=6.8?[1,-1]:[1]){
     const per=modern?(year>=1970?31:65):54
     let speed=modern?(year>1950?8.3:5.7):2.02
     for(let j=0;j<Math.ceil(len/per);j++){
      const n=seed*39+j*3+dir,shift=central?dir>0?12:19:hash(seed*dir)*per
      let u=mod(j*per+shift+dir*speed*t,Math.ceil(len/per)*per)
      if(!on(u,deck?drive.filter(o=>o*dir>=0)[j%2]??drive.find(o=>o*dir>=0)??drive[0]:w<6.8?0:dir*w*.217,dir,1,true))continue
      if(modern)car(k,n,year,t*speed,year>=1958&&w>=9&&n%6===0)
      // The leg from x 1746 leads to the market at Большие Исады.
      else cart(k,n,year,t,t*speed,n%2===1,true,harnessed(year,n,n%2===1,x===1746&&dir>0&&j<2))
      k.pop()
     }
    }
   }
   const step=central?10:walk?21:w>=7?13:18
   for(let side of [-1,1]){
    for(let j=0;j<Math.ceil(len/step);j++){
     const n=seed*137+j*7+side,dir=side
     let dist=t*(1.17+.115*side),u=mod(j*step+hash(n)*step*.77+dir*dist,Math.ceil(len/step)*step)
     let off=side*(walk?w*.25:w/2+.63+hash(n*3)*.51)
     // Steps are counted in the figure's own scale, or the feet slide.
     const size=.927+.089*hash(n)
     if(!on(u,off,dir,size))continue
     person(k,n,year,t,dist/size,'',a.near<52**2,null,passer(year,street,n,x))
     if(dogs&&!dogs.stray&&n%dogs.every===0)walkDog(k,n,t,dist/size)
     else if(n%4===0){
      k.push(.29,0,.68,0,.953);person(k,n+1,year,t,dist/size/.953,'',a.near<52**2,null,passer(year,street,n+1,x));k.pop()
     }
     k.pop()
    }
   }
   if(dogs?.stray&&!rail)for(let side of [-1,1])for(let j=0;j<Math.ceil(len/dogs.every);j++){
    const n=seed*53+j*17+side,rest=n%3===0,dist=rest?0:t*(.83+.12*hash(n))
    if(hash(n*5)>.62)continue
    let u=mod((j+.8*hash(n*7))*dogs.every+side*dist,Math.ceil(len/dogs.every)*dogs.every)
    if(!on(u,side*(walk?w*.42:w/2-.3),side))continue
    for(let i=0;i<1+Math.floor(3*hash(n*11));i++){
     k.push(-1.05*i,0,.3*(i%2)-.14,rest?i*2.3:0);animal(k,n+i,'dog',t+i,rest?null:dist);k.pop()
    }
    k.pop()
   }
   if(count>158)break
  }
  const visible=(x,z)=>inside(field,x,2,z,50+move)
  for(const line of lines){
   service(k,line,t,visible,cp,ride)
   if(line.row.anchors&&!line.row.staticOnly)platformLife(k,line,t,cp,visible)
  }
  traffic(k,year,t,cp,visible,D)
  rafTraffic(k,D,year,t,cp,visible)
  excavate(k,year,t,cp,visible)
  flotilla(k,year,t,cp,visible,D)
  folk(k,year,t,cp,visible)
  // Visitors on the pedestrian paths inside the walls.
  const lanes=[[12,140,151,140],[-162,152,-29,150],[108,27,178,32],[44,56,94,58],[175,35,226,37]]
  for(let [i,[x,z,X,Z]] of lanes.entries()){
   for(let n=0;n<(year<1817?4:10);n++){
    let dir=n%2?-1:1,dist=t*1.29,u=mod(hash(200*i+n)+dir*dist/Math.hypot(X-x,Z-z),1)
    let px=x+(X-x)*u,pz=z+(Z-z)*u+dir*(n%3+.45)
    if(!inside(field,px,1,pz,4+move))continue
    k.push(px,.023,pz,Math.atan2(z-Z,X-x)+(dir>0?0:PI));person(k,77*i+n,year,t,dist,'',false);k.pop()
   }
  }
  for(let j=0;j<19;j++){
   let f=t*.165+j*.117
   let x=114+Math.sin(f)*79+(j%4)*7,z=40+Math.cos(f)*47+(j%3)*8
   k.push(x,53+7*Math.sin(t*.42+j*.48)+(j%5)*2,z,f,1.04);bird(k,t+j*4);k.pop()
  }
  k.end()
 }
 // The cached city pays off only when a second frame shares its camera. While the
 // camera moves, draw straight to the canvas: resolving a multisampled colour and
 // depth copy every frame is the costliest thing a phone's tiled GPU can be asked.
 function render(city,camera,view,now,run,moon){
  const key=[pose(view),moon,innerWidth,innerHeight,rend.getPixelRatio()].join('|')
  if(view.map||view.d>850){
   lastKey=posed='';rend.render(city,camera);return
  }
  const cached=!view.ride&&key===posed
  if(key!==posed){
   sun.color.setHex(moon?0xb7caff:0xffe1b4);ambient.color.setHex(moon?0x718edf:0xfcebd6)
   ambient.groundColor.setHex(moon?0x524582:0xecd2b2)
   sun.intensity=moon?.9:2.68;ambient.intensity=moon?1.12:1.75
   moving.fog=city.fog;posed=view.ride?'':key
  }
  if(view.ride){lastKey='';rend.render(city,camera)}
  else if(!cached){lastKey='';direct(rend,city,camera)}
  else if(lastKey!==key){
   rend.getDrawingBufferSize(size)
   if(!tile){
    tile=new T.WebGLRenderTarget(size.x,size.y,{samples:Math.min(4,rend.capabilities.maxSamples),depthTexture:new T.DepthTexture(size.x,size.y)})
    tile.texture.colorSpace=T.SRGBColorSpace
    flat.uniforms.rgb.value=tile.texture;flat.uniforms.depth.value=tile.depthTexture
   }
   if(tile.width!==size.x||tile.height!==size.y)tile.setSize(size.x,size.y)
   rend.setRenderTarget(tile);rend.render(city,camera);rend.setRenderTarget(null)
   lastKey=key
  }
  if(view.elapsed!=null)seconds=view.elapsed
  const before=seconds
  if(view.print)seconds=0
  animate(camera,now,!view.print&&run&&view.elapsed==null,view.ride)
  if(view.print)seconds=before
  if(cached)rend.render(base,using)
  rend.autoClear=false;rend.render(moving,camera);rend.autoClear=true
 }
 // The copy of the city is half of the picture's memory. A hidden tab keeps none of it,
 // so the phone has less reason to take the whole context away.
 function release(){tile?.dispose();tile?.depthTexture.dispose();tile=null;lastKey=posed=''}
 return {set,render,release,restart:()=>{seconds=previous=0;lastKey=posed=''},invalidate:()=>{lastKey=posed='';previous=0}}
}
