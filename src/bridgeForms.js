// How the decks of bridges.js look: surface, edges, supports, railings, trusses.
// Lengths in metres. u runs along the axis, v to the right of it, y up.
import {Solid} from './temples'
import {surfaceColours} from './layers'
const {PI,sin,cos,hypot,min,max,round,floor,ceil,abs}=Math

const concrete=0xb9b3a6,pale=0xcac4b6,soffit=0x8d887e,steel=0x8f9696,silver=0xa9b2b6,iron=0x3f4a4c,plank=0x9b7550,board=0x92694a,beam=0x6b4a33,post=0x8a6241,grass=0x8a9a5c,paving=0xbdb2a1,line=0xf7ecc9,dark=0x57504a
// Depth under the surface, usual span and railing of each form.
const forms={
 timber:{depth:.5,span:4.8,rail:'wood',edge:beam},
 beam:{depth:.8,span:15,rail:'bars',edge:pale},
 arch:{depth:.55,span:14,rail:'bars',edge:pale},
 foot:{depth:.3,span:12,rail:'bars',edge:steel},
 ramp:{depth:.5,span:20,rail:'',edge:pale},
 plate:{depth:4.2,rail:'bars',edge:pale},
 under:{depth:.9,rail:'bars',edge:silver},
 through:{depth:1.3,rail:'bars',edge:silver},
 lift:{depth:1.3,rail:'bars',edge:silver}
}
const depthOf=(form,span)=>form==='beam'?min(1.5,max(.7,span*.056)):forms[form].depth

export function buildBridge(d,{wet,field,roads=[],year=0}){
 const g=new Solid(0,0),L=d.length,span=d.span||forms[d.form].span,parts=d.parts||[]
 const partAt=u=>parts.find(p=>u>=p.from&&u<=p.to)
 const formAt=u=>partAt(u)?.form||d.form,depthAt=u=>depthOf(formAt(u),span)
 const wide=d.r-d.l,mid=(d.l+d.r)/2,wooden=d.form==='timber'
 // Position, height and the unit frame at u.
 function P(u){
  let i=1
  while(i<d.s.length-1&&d.s[i]<u)i++
  const t=max(0,min(1,(u-d.s[i-1])/(d.s[i]-d.s[i-1]))),x=d.x[i-1]+(d.x[i]-d.x[i-1])*t,z=d.z[i-1]+(d.z[i]-d.z[i-1])*t
  const e=hypot(d.x[i]-d.x[i-1],d.z[i]-d.z[i-1]),tx=(d.x[i]-d.x[i-1])/e,tz=(d.z[i]-d.z[i-1])/e
  const k=t<1e-6?i-1:t>1-1e-6?i:-1
  return {x,z,h:d.h[i-1]+(d.h[i]-d.h[i-1])*t,nx:k<0?-tz:d.nx[k],nz:k<0?tx:d.nz[k],tx,tz}
 }
 const at=(p,v,y,w=0)=>[p.x+p.nx*v+p.tx*w,y,p.z+p.nz*v+p.tz*w]
 const earthAt=u=>d.earth?.some(([a,b])=>u>=a&&u<=b)

 // Where there is air below: over water and where a street fits under the deck.
 const n=ceil(L/(L>400?2:1)),air=[]
 const sea=p=>[d.l,mid,d.r].some(v=>wet(p.x+p.nx*v,p.z+p.nz*v))
 for(let i=0;i<=n;i++){
  const u=L*i/n,p=P(u),open=sea(p)||!earthAt(u)&&d.form!=='ramp'&&(p.h-depthAt(u)>2.6||!!partAt(u))
  const last=air.at(-1)
  if(!open||p.h<.25)continue
  if(last&&u-last[1]<5)last[1]=u;else air.push([u,u])
 }
 for(const a of air){a[0]=max(.5,a[0]-.8);a[1]=min(L-.5,a[1]+.8)}
 const airAt=u=>air.some(([a,b])=>u>a&&u<b)

 // Supports.
 const piers=[]
 const taken=(u,half)=>{
  const p=P(u)
  if(p.h<3)return false
  return roads.some(([w,b,a])=>{
   if(b||w<3)return false
   for(let j=2;j<a.length;j+=2){
    const x=a[j-2],z=a[j-1],X=a[j]-x,Z=a[j+1]-z
    if(min(x,x+X)>p.x+40||max(x,x+X)<p.x-40||min(z,z+Z)>p.z+40||max(z,z+Z)<p.z-40)continue
    for(let v=d.l+1;v<=d.r;v+=2.5){
     const q=max(0,min(1,((p.x+p.nx*v-x)*X+(p.z+p.nz*v-z)*Z)/(X*X+Z*Z||1)))
     if(hypot(p.x+p.nx*v-x-X*q,p.z+p.nz*v-z-Z*q)<w/2+half+.6)return true
    }
   }
  })
 }
 for(const [a,b] of air){
  let from=a
  const run=(a,b)=>{
   const k=max(1,round((b-a)/span))
   for(let i=1;i<k;i++){
    const u=a+(b-a)*i/k,free=[0,3,-3,6,-6].find(e=>!taken(u+e,.6))
    if(free!==undefined)piers.push({u:u+free,form:d.form})
   }
  }
  for(const p of parts)if(p.from<b&&p.to>a){
   if(p.from-from>4){run(from,p.from)}
   if(p.from>a+3&&!piers.some(q=>q.u===p.from))piers.push({u:p.from,form:p.form})
   for(const u of p.piers)piers.push({u,form:p.form})
   if(p.to<b-3)piers.push({u:p.to,form:p.form})
   from=p.to
  }
  if(b-from>4)run(from,b)
 }

 // Cross section: [from, to, kind].
 const strips=[]
 {
  let v=d.l
  for(const [i,[a,b]] of d.lanes.entries()){
   if(a-v>.25)strips.push([v,a,i?d.bed?'bed':'median':'walk'])
   strips.push([i||a-v>.25?a:v,b,'road']);v=b
  }
  if(d.r-v>.25)strips.push([v,d.r,'walk']);else if(strips.length)strips.at(-1)[1]=d.r
 }
 const tone=d.paved?surfaceColours[d.paved]:wooden?plank:surfaceColours[d.surface]||surfaceColours.plain
 const marks=new Set([...d.s,...air.flat(),...parts.flatMap(p=>[p.from,p.to]),...(d.earth||[]).flat()].filter(u=>u>=0&&u<=L))
 if(wooden&&!d.paved)for(let u=0;u<L;u+=1.6)marks.add(u)
 if(d.form==='arch')for(const [a,b] of air){
  const all=[a,...piers.map(p=>p.u).filter(u=>u>a&&u<b),b]
  for(let i=1;i<all.length;i++)for(let j=1;j<10;j++)marks.add(all[i-1]+(all[i]-all[i-1])*j/10)
 }
 const us=[...marks].sort((a,b)=>a-b).filter((u,i,a)=>!i||u-a[i-1]>.02)
 // The arch line under the deck.
 const vaultAt=u=>{
  const a=air.find(([a,b])=>u>=a-.01&&u<=b+.01)
  if(!a)return 0
  const all=[a[0],...piers.map(p=>p.u).filter(u=>u>a[0]&&u<a[1]),a[1]],i=max(1,all.findIndex(e=>e>=u-.001)),t=(u-all[i-1])/(all[i]-all[i-1])*2-1
  const crown=P((all[i]+all[i-1])/2).h-forms.arch.depth
  const foot=d.haunch?crown-d.haunch:.25
  return foot+(crown-foot)*Math.sqrt(max(0,1-t*t*.94))
 }
 const raised=u=>.14*min(1,u/2,(L-u)/2)
 const over=(a,b,v0,y0,v1,y1,k)=>g.quad(at(a,v0,a.h+y0),at(b,v0,b.h+y0),at(b,v1,b.h+y1),at(a,v1,a.h+y1),k)
 for(let i=1;i<us.length;i++){
  const u=us[i-1],U=us[i],m=(u+U)/2,a=P(u),b=P(U),form=formAt(m),open=airAt(m),F=forms[form],part=partAt(m)
  // The frame at a corner is the bisector for both pieces.
  const s0=raised(u),s1=raised(U)
  for(const [j,[v,V,kind]] of strips.entries()){
   const y=kind==='walk'||kind==='median'?1:0,color=kind==='road'?wooden&&!d.paved&&i%2?board:tone:kind==='walk'?wooden?plank:paving:kind==='median'?pale:part?dark:tone
   g.quad(at(a,v,a.h+y*s0),at(b,v,b.h+y*s1),at(b,V,b.h+y*s1),at(a,V,a.h+y*s0),color)
   if(y&&j)g.quad(at(a,v,a.h),at(b,v,b.h),at(b,v,b.h+s1),at(a,v,a.h+s0),pale)
   if(y&&j<strips.length-1)g.quad(at(a,V,a.h),at(b,V,b.h),at(b,V,b.h+s1),at(a,V,a.h+s0),pale)
   if(kind==='road'&&!wooden&&d.surface!=='wood'&&V-v>=9&&(d.traffic??true))over(a,b,(v+V)/2-.1,.02,(v+V)/2+.1,.02,line)
   if(kind==='bed'&&part)for(const r of [-.76,.76]){over(a,b,r-.05,.17,r+.05,.17,steel);over(a,b,r,0,r,.17,dark)}
  }
  const ends=[[d.l,strips[0]?.[2]],[d.r,strips.at(-1)?.[2]]]
  if(open){
   const T=form==='arch'?0:depthOf(form,span),slab=min(.42,T)
   for(const [v,kind] of ends){
    const y0=kind==='walk'?s0:0,y1=kind==='walk'?s1:0
    if(form==='arch')g.quad(at(a,v,a.h+y0),at(b,v,b.h+y1),at(b,v,vaultAt(U)),at(a,v,vaultAt(u)),pale)
    else g.quad(at(a,v,a.h+y0),at(b,v,b.h+y1),at(b,v,b.h-slab),at(a,v,a.h-slab),F.edge)
   }
   if(form==='arch')g.quad(at(a,d.l,vaultAt(u)),at(b,d.l,vaultAt(U)),at(b,d.r,vaultAt(U)),at(a,d.r,vaultAt(u)),soffit)
   else{
    over(a,b,d.l,-slab,d.r,-slab,wooden?beam:soffit)
    // Longitudinal girders below the slab.
    const inset=form==='plate'?wide*.24:min(1.1,wide*.1),count=['plate','under','through','lift'].includes(form)?2:max(2,min(4,round(wide/3.2))),half=form==='plate'?.3:wooden?.14:.28
    const color=form==='plate'?0xa39f97:wooden?beam:form==='beam'?concrete:steel
    if(T>slab+.1)for(let q=0;q<count;q++){
     const v=d.l+inset+(wide-2*inset)*q/(count-1)
     for(const e of [-half,half])over(a,b,v+e,-slab,v+e,-T,color)
     over(a,b,v-half,-T,v+half,-T,color)
     // Ribs of the plate girders.
     if(form==='plate'&&(q===0||q===1)){
      const e=q?half:-half,k=max(1,round((U-u)/9))
      for(let j=0;j<k;j++){const c=P(u+(U-u)*(j+.5)/k),o=v+e*1.05,O=v+e*2.6;g.quad(at(c,o,c.h-slab),at(c,O,c.h-slab),at(c,O,c.h-T+.15),at(c,o,c.h-T+.15),0x8b8880)}
     }
    }
   }
  }else{
   const low=-.17,wall=wooden?beam:concrete
   for(const [e,[v,kind]] of ends.entries()){
    const y0=kind==='walk'?s0:0,y1=kind==='walk'?s1:0,side=e?1:-1
    // An embankment has slopes, a short approach has walls.
    if((d.earth||L>95&&a.h>1.2)&&max(a.h,b.h)>.5&&earthy(u,U)){
     const out=h=>v+side*1.6*max(0,h-low)
     g.quad(at(a,v,a.h+y0),at(b,v,b.h+y1),at(b,out(b.h),low),at(a,out(a.h),low),grass)
    }else g.quad(at(a,v,a.h+y0),at(b,v,b.h+y1),at(b,v,low),at(a,v,low),wall)
   }
  }
 }
 function earthy(u,U){return !!d.earth?.some(([a,b])=>u>=a-.5&&U<=b+.5)}
 // Abutments close the earth towards the water.
 for(const [a,b] of air)for(const u of [a,b]){
  const p=P(u),k=wooden?beam:concrete
  if(p.h<.3)continue
  g.quad(at(p,d.l,p.h),at(p,d.r,p.h),at(p,d.r,-.5),at(p,d.l,-.5),k)
  if(earthAt(u-2)||earthAt(u+2))for(const s of [-1,1]){
   const v=s<0?d.l:d.r
   g.tri(at(p,v,p.h),at(p,v,-.17),at(p,v+s*1.6*(p.h+.17),-.17),k)
  }
 }
 // A block with its own footprint: half sizes along and across, optionally tapering.
 function block(u,v,y,Y,hu,hv,k,HU=hu,HV=hv,top=k,point=0){
  const p=P(u),ring=(a,b,y)=>point?[at(p,v-b,y,-a),at(p,v-b,y,a),at(p,v+b,y,a),at(p,v+b+point,y,0),at(p,v+b,y,-a)]:[at(p,v-b,y,-a),at(p,v-b,y,a),at(p,v+b,y,a),at(p,v+b,y,-a)]
  if(point){
   // Cutwaters on both faces.
   const six=(a,b,y)=>[at(p,v-b-point,y,0),...ring(a,b,y)]
   const A=six(hu,hv,y),B=six(HU,HV,Y)
   for(let i=0;i<6;i++)g.quad(A[i],A[(i+1)%6],B[(i+1)%6],B[i],k)
   for(let i=1;i<5;i++)g.tri(B[0],B[i],B[i+1],top)
   return
  }
  const A=ring(hu,hv,y),B=ring(HU,HV,Y)
  for(let i=0;i<4;i++)g.quad(A[i],A[(i+1)%4],B[(i+1)%4],B[i],k)
  g.quad(...B,top)
 }
 for(const {u,form} of piers){
  const p=P(u),T=depthOf(form,span),y=p.h-T,half=wide/2
  if(form==='timber'){
   const n=max(3,ceil(wide/2.4)+1)
   for(let i=0;i<n;i++)block(u,d.l+.35+(wide-.7)*i/(n-1),-.5,y,.14,.14,beam)
   block(u,mid,y-.28,y,.17,half,beam)
   const c=(v,y)=>at(p,v,y,.16)
   // Raking struts take the beams from below, on photographs they read as arches.
   if(d.struts)for(let i=0;i<n;i+=Math.max(1,(n-1)>>1))for(const e of [-1,1]){
    const v=d.l+.35+(wide-.7)*i/(n-1),q=P(max(.5,min(L-.5,u+e*span*.36)))
    rod(at(p,v,.35),at(q,v,q.h-T-.05),.2,.22,beam)
   }
   for(const [v,V] of [[d.l+.3,d.r-.3],[d.r-.3,d.l+.3]])g.quad(c(v,.1),c(v,.3),c(V,y-.1),c(V,y-.3),0x5c4230)
  }else if(form==='arch'){
   if(d.haunch)block(u,mid,-.5,vaultAt(u)+.15,.55,half*.92,concrete)
   else block(u,mid,-.5,.75,.75,half+.1,concrete,.75,half+.1,concrete,.8)
  }else if(form==='foot'&&d.legs){
   // One shallow arch on two raking legs.
   for(const s of [-1,1]){const e=u<L/2?-1:1,q=P(u+e*5);rod(at(q,mid+s*half*.6,-.4),at(p,mid+s*half*.6,y),.5,.6,concrete)}
  }else if(form==='foot'){
   for(const s of [-1,1])block(u,mid+s*half*.6,-.5,y,.16,.16,steel)
   block(u,mid,y-.18,y,.16,half,steel)
  }else if(form==='plate'){
   block(u,mid,-.5,1.3,3.4,wide*.38,concrete,3.4,wide*.38,pale)
   for(const s of [-1,1]){
    const v=mid+s*wide*.26
    block(u,v,1.3,y-2,1.7,1.7,pale);block(u,v,y-2,y-.4,1.7,1.7,pale,2.1,2.3);block(u,v,y-.4,y,.9,.9,steel)
   }
  }else if(form==='through'||form==='under'||form==='lift'){
   // The struts of the long truss stand on lower piers.
   const low=form==='through'&&!parts.some(q=>u===q.from||u===q.to)?7:.3
   block(u,mid,-.5,2.4,3.3,half*.8,0x9f988b,3,half*.76,0xb1aa9c,2);block(u,mid,2.4,y-low,2.5,half*.66,0xa9a295,2.1,half*.62,0xb1aa9c,1.4)
  }else{
   const tall=y>4.5
   if(tall||wide<9)for(const s of wide>22?[-.31,0,.31]:[-.27,.27])block(u,mid+s*wide,-.5,y-.8,tall?.75:.45,tall?.75:.45,pale)
   else{const n=ceil(wide/4.2);for(let i=0;i<n;i++)block(u,d.l+wide*(i+.5)/n,-.5,y-.45,.4,.4,pale)}
   block(u,mid,y-(tall||wide<9?.8:.45),y,tall?.95:.6,half*.9,concrete)
  }
 }

 // Straight member between two points, w across the bridge and h in its plane.
 function rod(a,b,w,h,k){
  const e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hypot(...e)
  if(l<.05)return
  let n=[-e[2],0,e[0]],q=hypot(...n)
  if(q<1e-3*l){const p=P(0);n=[p.nx,0,p.nz];q=hypot(...n)}
  n=n.map(v=>v/q)
  const o=[(e[1]*n[2]-e[2]*n[1])/l,(e[2]*n[0]-e[0]*n[2])/l,(e[0]*n[1]-e[1]*n[0])/l]
  const c=(p,i,j)=>p.map((v,m)=>v+n[m]*i*w/2+o[m]*j*h/2),r=p=>[c(p,-1,-1),c(p,1,-1),c(p,1,1),c(p,-1,1)],A=r(a),B=r(b)
  // Thin lattice is two crossed faces.
  if(w<.32){g.quad(A[0],A[2],B[2],B[0],k);g.quad(A[1],A[3],B[3],B[1],k);return}
  for(let i=0;i<4;i++)g.quad(A[i],A[(i+1)%4],B[(i+1)%4],B[i],k)
 }
 function truss(from,to,low,high,step,v,color,{ends=true,size=.6,braced=true}={}){
  const n=2*max(1,round((to-from)/step/2)),X=i=>P(from+(to-from)*i/n)
  for(const s of [-v,v]){
   const lower=i=>{const p=X(i);return at(p,mid+s,p.h+low)},upper=i=>{const p=X(i);return at(p,mid+s,p.h+high)},last=ends?n-1:n,first=ends?1:0
   rod(lower(0),lower(n),size*.8,size*1.2,color);rod(upper(first),upper(last),size*.8,size*1.2,color)
   if(!ends)for(const i of [0,n])rod(lower(i),upper(i),size*.7,size*.9,color)
   for(let i=0;i<n;i++){
    if(i>=first&&i&&i<=last)rod(lower(i),upper(i),size*.45,size*.55,color)
    // A triangle over every two panels.
    if(i%2===(ends?0:1))rod(lower(i),upper(i+1),size*.7,size*.9,color)
    else rod(upper(i),lower(i+1),size*.7,size*.9,color)
   }
  }
  if(braced)for(let i=ends?1:0;i<=(ends?n-1:n);i++){
   const p=X(i);rod(at(p,mid-v,p.h+high),at(p,mid+v,p.h+high),size*.45,size*.5,color)
   if(i<(ends?n-1:n)){const q=X(i+1),t=i%2?1:-1;rod(at(p,mid-v*t,p.h+high),at(q,mid+v*t,q.h+high),size*.3,size*.3,color)}
  }
 }
 for(const p of parts){
  if(p.form==='under'){const all=[p.from,...p.piers,p.to];for(let i=1;i<all.length;i++)truss(all[i-1]+.5,all[i]-.5,-5.8,-1,7,3.3,silver,{ends:false,size:.45,braced:false})}
  if(p.form==='through'){
   truss(p.from,p.to,.35,23,11.5,3.45,silver)
   for(const u of p.piers)for(const s of [-3.45,3.45])for(const e of [-1,1]){
    const a=P(u),b=P(u+e*11.5),c=P(u+e*23),foot=at(a,mid+s,a.h-7.6)
    rod(foot,at(c,mid+s,c.h-.6),.6,.9,silver);rod(at(b,mid+s,b.h-4.2),at(b,mid+s,b.h-.6),.4,.5,silver);if(e>0)rod(foot,at(a,mid+s,a.h),.6,.7,silver)
   }
  }
  if(p.form==='lift'){
   truss(p.from+3.6,p.to-3.6,.35,11.6,8.4,3.45,silver,{size:.5})
   const top=57
   for(const u of [p.from,p.to]){
    const c=P(u),leg=(i,j,y)=>{const t=(top-y)/top;return at(c,mid+j*(3.6+.7*t),y,i*(2.1+.9*t))},from=c.h-.5,n=5
    for(let q=0;q<n;q++){
     const y=from+(top-6-from)*q/n,Y=from+(top-6-from)*(q+1)/n
     for(const [i,j,I,J] of [[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){
      rod(leg(i,j,y),leg(i,j,Y),.55,.55,silver);rod(leg(i,j,Y),leg(I,J,Y),.3,.3,silver)
      // Keep the way of trains and cars clear at the foot.
      if(q||i===I){rod(leg(i,j,y),leg(I,J,Y),.22,.22,silver);rod(leg(I,J,y),leg(i,j,Y),.22,.22,silver)}
     }
    }
    // Machine room with a rounded roof, a counterweight below it.
    block(u,mid,top-6,top-2.2,2.9,4.6,0xb9bdb9)
    for(let i=0;i<6;i++){
     const f=j=>[4.6*cos(j*PI/6),top-2.2+2.6*sin(j*PI/6)],[v,y]=f(i),[V,Y]=f(i+1)
     g.quad(at(c,mid+v,y,-2.9),at(c,mid+v,y,2.9),at(c,mid+V,Y,2.9),at(c,mid+V,Y,-2.9),0x7f8a8c)
     for(const e of [-2.9,2.9])g.tri(at(c,mid,top-2.2,e),at(c,mid+v,y,e),at(c,mid+V,Y,e),0xb9bdb9)
    }
    block(u,mid,from+22,from+27,1.2,2.8,concrete)
   }
   const a=P(p.from),b=P(p.to)
   for(const v of [-1.3,1.3])for(const y of [top-6,top-3.8])rod(at(a,mid+v,y),at(b,mid+v,y),.25,.3,silver)
   for(let i=0;i<8;i++){const c=P(p.from+(p.to-p.from)*i/8),e=P(p.from+(p.to-p.from)*(i+1)/8);for(const v of [-1.3,1.3])rod(at(c,mid+v,top-(i%2?6:3.8)),at(e,mid+v,top-(i%2?3.8:6)),.14,.16,silver)}
  }
 }
 // The lifting span of the 2017 bridge: a break in the edge and a control cabin.
 if(d.draw){
  const [a,b]=d.draw
  for(const u of [a,b]){const p=P(u);for(const v of [d.l,d.r])block(u,v+(v<0?-1.1:1.1),-.5,p.h+.1,1.6,1,concrete)}
  const p=P(a);block(a,d.r+1.2,p.h+.1,p.h+4.2,1.5,1.1,0xe5e2d8,1.5,1.1,iron)
 }

 // Railings where one can fall. Another deck beside this one leaves them open.
 const beside=(p,v)=>{const s=v<mid?-1.3:1.3,h=field?.at(p.x+p.nx*(v+s),p.z+p.nz*(v+s));return h!=null&&abs(h-p.h)<1.4}
 const long=L>95
 for(const v of [d.l+.12,d.r-.12]){
  let u=0,k=0
  const foot=strips.length&&(v<mid?strips[0]:strips.at(-1))[2]==='walk'
  while(u<L-.4){
   const open=airAt(u),F=forms[formAt(u)],step=wooden?2.4:long?open?L>1000?12:10:L>1000?16:12:open?3:6,U=min(L,u+step),a=P(u),b=P(U)
   const y=foot?raised(u):0,Y=foot?raised(U):0,rail=d.rail||F.rail
   if(max(a.h,b.h)>.45&&!(d.bare&&u>d.bare[0]&&u<d.bare[1])&&!beside(P((u+U)/2),v)){
    const H=rail==='wood'?1.05:1.1,bar=(e,E,t,color)=>g.quad(at(a,v,a.h+y+e),at(b,v,b.h+Y+E),at(b,v,b.h+Y+E+t),at(a,v,a.h+y+e+t),color)
    if(rail==='wall'){
     // A solid parapet of concrete.
     for(const e of [-.12,.12])g.quad(at(a,v+e,a.h+y),at(b,v+e,b.h+Y),at(b,v+e,b.h+Y+1),at(a,v+e,a.h+y+1),pale)
     over(a,b,v-.12,y+1,v+.12,Y+1,0xd6d0c2)
    }else if(rail){
     const color=rail==='wood'?post:rail==='iron'?iron:d.id==='new'||d.id==='old'?silver:0x6f7f82
     // Thin parts of a long bridge are single faces.
     if(!long)over(a,b,v-.05,y+H,v+.05,Y+H,color)
     bar(H-.08,H-.08,long?.12:.09,color)
     if(rail==='wood'){bar(.1,.95,.09,color);bar(.95,.1,.09,color)}
     else if(rail==='iron'){bar(.1,.1,.06,color);for(const [e,E] of [[.12,1],[1,.12]])bar(e,E,.05,color)}
     else for(const e of long?[.45]:[.2,.55])bar(e,e,long?.09:.05,color)
     const w=rail==='wood'?.08:.05
     g.quad(at(a,v,a.h+y,-w),at(a,v,a.h+y,w),at(a,v,a.h+y+H,w),at(a,v,a.h+y+H,-w),color)
     if(!long&&rail!=='bars')g.quad(at(a,v-w,a.h+y),at(a,v+w,a.h+y),at(a,v+w,a.h+y+H),at(a,v-w,a.h+y+H),color)
     // Screens against noise since 2021.
     if(d.screen&&open)g.quad(at(a,v,a.h+y+1.2),at(b,v,b.h+Y+1.2),at(b,v,b.h+Y+3),at(a,v,a.h+y+3),0x9fb7b9)
    }else bar(.45,.45,.3,silver)
   }
   u=U;k++
  }
 }
 // Lamps, masts on alternate sides or on both of a wide deck.
 if(d.lamps??(year>=1960&&L>40&&(d.form==='beam'||d.form==='arch'))){
  const step=L>400?60:L>200?48:30,many=max(2,floor(L/step))
  for(let i=0;i<=many;i++){
   const u=L*(i+.5)/(many+1),p=P(u)
   if(p.h<.8||partAt(u)?.form==='through'||partAt(u)?.form==='lift')continue
   for(const s of wide>18?[-1,1]:[i%2?1:-1]){
    const v=s<0?d.l+.3:d.r-.3,y=p.h+raised(u)
    if(beside(p,v))continue
    if(d.form==='foot'){block(u,v,y,y+3.2,.05,.05,iron);block(u,v,y+3.2,y+3.55,.16,.16,0xe9d9ab);continue}
    rod(at(p,v,y),at(p,v,y+7.6),.16,.16,steel)
    rod(at(p,v,y+7.5),at(p,v-s*1.7,y+8.2),.07,.07,steel)
    block(u,v-s*1.9,y+8.1,y+8.25,.14,.42,0xe9d9ab)
   }
  }
 }
 return g
}
// Entries of the tile grid, like sites() in temples.js. `reach` keeps the high
// bridges in sight from the far side of the city.
export function bridgeSites(field,wet,year,roads){
 return field.decks.filter(d=>!d.drawn).map(d=>{
  const i=d.x.length>>1
  return {x:(d.x[0]+d.x.at(-1)+2*d.x[i])/4,z:(d.z[0]+d.z.at(-1)+2*d.z[i])/4,reach:d.length/2+(d.far?5200:0),make:()=>buildBridge(d,{wet,field,roads,year}).mesh()}
 })
}
