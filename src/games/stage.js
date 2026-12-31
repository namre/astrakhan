// A small painter's renderer on a 2D canvas. The games do not need the city's engine:
// a few hundred flat-shaded faces are sorted from back to front and filled.
export const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
export const unit=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)}
const sun=unit([-.55,.8,.45])
export const shade=(hex,k)=>'rgb('+[16,8,0].map(s=>Math.max(0,Math.min(255,Math.round((hex>>s&255)*k)))).join()+')'

// Rings of points joined into a closed skin. Each ring is a list of [x,y,z].
export function loft(rings,color){
 const v=rings.flat(),n=rings[0].length,faces=[]
 for(let r=0;r+1<rings.length;r++)for(let i=0;i<n;i++){const j=(i+1)%n,a=r*n;faces.push({at:[a+i,a+j,a+n+j,a+n+i],color})}
 faces.push({at:[...Array(n).keys()].reverse(),color},{at:[...Array(n).keys()].map(i=>(rings.length-1)*n+i),color})
 return {v,faces}
}
// A four-sided limb from a to b.
export function limb(a,b,r,s,color){
 const n=unit(sub(b,a)),u=unit(cross(Math.abs(n[1])>.9?[0,0,1]:[0,1,0],n)),w=cross(n,u)
 const ring=(p,q)=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>p.map((v,k)=>v+(u[k]*i+w[k]*j)*q))
 return loft([ring(a,r),ring(b,s)],color)
}
const ring=(n,r,y,flat=1)=>Array.from({length:n},(_,i)=>{const a=-i/n*Math.PI*2;return [Math.cos(a)*r,y,Math.sin(a)*r*flat]})
// A turned body: pairs of [radius, height] from the bottom up.
export const lathe=(profile,color,n=8,flat=1)=>loft(profile.map(([r,y])=>ring(n,Math.max(r,.001),y,flat)),color)
export function box(w,h,d,color,at=[0,0,0]){
 const x=w/2,z=d/2
 return move(loft([[[-x,0,z],[-x,0,-z],[x,0,-z],[x,0,z]].reverse(),[[-x,h,z],[-x,h,-z],[x,h,-z],[x,h,z]].reverse()],color),at)
}
export const move=(m,at)=>({v:m.v.map(p=>add(p,at)),faces:m.faces})
export function turn(m,yaw=0,pitch=0,roll=0){
 const spin=spinner(yaw,pitch,roll);return {v:m.v.map(spin),faces:m.faces}
}
export function join(...parts){
 const v=[],faces=[]
 for(const m of parts){const n=v.length;v.push(...m.v);faces.push(...m.faces.map(f=>({...f,at:f.at.map(i=>i+n)})))}
 return {v,faces}
}
function spinner(yaw,pitch,roll){
 const [a,b,c,d,e,f]=[Math.cos(yaw),Math.sin(yaw),Math.cos(pitch),Math.sin(pitch),Math.cos(roll),Math.sin(roll)]
 return ([x,y,z])=>{
  [x,y]=[x*e-y*f,x*f+y*e];[y,z]=[y*c-z*d,y*d+z*c]
  return [x*a+z*b,y,z*a-x*b]
 }
}

export function makeStage(canvas){
 const ctx=canvas.getContext('2d')
 const s={ctx,canvas,w:0,h:0,scale:1,eye:[0,10,10],look:[0,0,0],f:1,resize,aim,project,ground,begin,put,flush,soft}
 let right,up,ahead,list=[]
 function resize(){
  const r=canvas.getBoundingClientRect()
  s.scale=Math.min(2,devicePixelRatio||1);s.w=Math.max(1,r.width);s.h=Math.max(1,r.height)
  canvas.width=Math.round(s.w*s.scale);canvas.height=Math.round(s.h*s.scale)
 }
 // f is the focal length in CSS pixels.
 function aim(eye,look,f){
  s.eye=eye;s.look=look;s.f=f
  ahead=unit(sub(look,eye));right=unit(cross(ahead,[0,1,0]));up=cross(right,ahead)
 }
 function project(p){
  const q=sub(p,s.eye),z=Math.max(.05,dot(q,ahead))
  return [s.w/2+dot(q,right)/z*s.f,s.h/2-dot(q,up)/z*s.f,z]
 }
 // Where the line of sight through a point of the screen meets the ground.
 function ground(x,y){
  const d=add(add(ahead,right.map(v=>v*(x-s.w/2)/s.f)),up.map(v=>-v*(y-s.h/2)/s.f))
  if(d[1]>-.001)return null
  const t=-s.eye[1]/d[1];return add(s.eye,d.map(v=>v*t))
 }
 function begin(target=ctx){s.ctx=target;target.setTransform(s.scale,0,0,s.scale,0,0);list=[]}
 function put(mesh,{at=[0,0,0],yaw=0,pitch=0,roll=0,size=1,light=1}={}){
  const spin=spinner(yaw,pitch,roll),v=mesh.v.map(p=>add(spin(p.map(k=>k*size)),at)),flat=v.map(project)
  for(const face of mesh.faces){
   const [a,b,c]=face.at.map(i=>v[i]),n=unit(cross(sub(b,a),sub(c,a)))
   if(dot(n,sub(s.eye,a))<=0)continue
   let depth=0;for(const i of face.at)depth+=flat[i][2]
   list.push([depth/face.at.length,face.at.map(i=>flat[i]),shade(face.color,light*(.62+.46*Math.max(0,dot(n,sun))+.08*n[1]))])
  }
 }
 function flush(){
  const c=s.ctx;c.lineJoin='round';c.lineWidth=.7
  for(const [,pts,color] of list.sort((a,b)=>b[0]-a[0])){
   c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()
   c.fillStyle=c.strokeStyle=color;c.fill();c.stroke()
  }
  list=[]
 }
 // A soft contact shadow on the ground.
 function soft(x,z,r,alpha=.25){
  const [px,py,d]=project([x,0,z]),[qx]=project([x+r,0,z]),near=project([x,0,z+r])[1],w=Math.abs(qx-px)
  if(!d||w<.3)return
  s.ctx.fillStyle='rgba(58,36,22,'+alpha+')';s.ctx.beginPath();s.ctx.ellipse(px,py,w,Math.max(.4,Math.abs(near-py)),0,0,7);s.ctx.fill()
 }
 return s
}
