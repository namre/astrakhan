// Astrakhan, suspension frames. X along the rails. Z across them, Y up.
// The parent owns the longitudinal conductor and the collector on the car.
// Hangers terminate on the same centre line in both levels of detail.
const contact=5.22, offset=1.564
const steel=0x414846, iron=0x333132, strand=0x413b36, bronze=0x826345
const stone=0xafa999, pale=0xd0c4a8, enamel=0x36504e, ceramic=0xede5ca
const skyBlue=0x67959b, head=0x5d6767, lens=0xf9dfaa
const one=[0],two=[-offset,offset]
const at=(z,y)=>[0,y,z]
const along=(a,b,t)=>[0,a[1]+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2])]

// Two dark porcelain shoulders on a metal core. The entire fitting is
// collinear with the real tension wire, even for asymmetric spans.
function insulator(k,a,b){
 const d=Math.hypot(b[1]-a[1],b[2]-a[2])
 if(d<.63)return
 const t=Math.min(.39,.82/d)
 k.rod(along(a,b,t-.145/d),along(a,b,t+.145/d),.066,iron)
 for(const s of [-1,1]){
  const u=t+s*.067/d
  k.rod(along(a,b,u-.028/d),along(a,b,u+.028/d),.13,enamel)
 }
}
function band(k,z,y,d){
 k.part('c',0,y,z,d,.062,d,iron)
 k.box(.037,y,z-Math.sign(z)*d*.53,.094,.083,.072,steel)
}

// The early lamp and the bell shade are separate from the traction arm.
function hangingLight(k,z,early,detail){
 const s=-Math.sign(z),h=early?6.83:6.35,r=early?.96:1.38
 const end=z+r*s
 if(detail){
  if(early){
   band(k,z,h,.169)
   k.rod(at(z,h+.48),at(end,h),.039,iron)
   k.rod(at(z,h),at(end,h),.057,steel)
   k.rod(at(z,h-.25),at(z+.4*s,h),.041,steel)
   k.part('ring',0,h+.105,z+.45*s,.248,.248,.25,iron,0,Math.PI/2)
  }else{
   const p=at(z+r*.46*s,h+.269),q=at(z+r*.835*s,h+.31)
   k.rod(at(z,h-.214),p,.056,steel)
   k.rod(p,q,.054,steel)
   k.rod(q,at(end,h+.205),.053,steel)
   k.rod(at(end,h+.205),at(end,h),.043,steel)
  }
  k.part('c',0,h-.052,end,.124,.166,.124,iron)
  k.part('t',0,h-.179,end,.369,.166,.369,early?steel:enamel)
  k.part('c',0,h-.266,end,.414,.037,.414,iron)
  k.egg(0,h-.322,end,early?.213:.31,early?.269:.151,early?.213:.31,lens)
 }else{
  k.rod(at(z,h),at(end,h),.064,steel,'b')
  k.box(0,h-.147,end,.32,.297,.32,steel)
 }
}
function streetLight(k,z,fork,detail){
 const s=-Math.sign(z),h=fork?7.46:7.155
 // The forked head is confined to selected frames on broad approaches.
 for(const d of fork?[-1,1]:[s]){
  const end=z+d*(fork?1.697:1.917)
  if(detail){
   const a=at(z,h),b=at(z+d*.057,h+.244),c=at(z+d*.184,h+.441)
   const shoulder=at(z+d*.373,h+.579),tip=at(end,h+1.115)
   k.rod(a,b,.082,steel)
   k.rod(b,c,.078,steel)
   k.rod(c,shoulder,.074,steel)
   k.rod(shoulder,tip,.072,steel)
   k.egg(0,h+1.153,end+d*.15,.405,.184,.818,head,0,0,-d*.154)
   k.egg(0,h+1.107,end+d*.174,.349,.132,.706,lens,0,0,-d*.154)
  }else{
   k.rod(at(z,h),at(end,h+1.115),.082,steel,'b')
   k.part('b',0,h+1.115,end,.392,.19,.779,head,0,0,-d*.154)
  }
 }
}
function pole(k,z,type,lamp,detail){
 const early=type==='earlyArm'||type==='earlySpan',late=type==='sideArm'||type==='concreteSpan'
 const fork=type==='doubleSpan',bell=type==='bellSpan',narrow=type==='streetSpan'
 const h=early?(lamp?7.408:6.92):fork?7.49:late?7.192:bell?6.812:6.567
 const d=early?.199:narrow?.221:late?.313:.267
 const shade=early?pale:narrow?0x85725f:fork?0xaba495:stone
 if(!detail){
  k.box(0,h*.5,z,d*.936,h,d*.936,shade)
 }else{
  k.part('t',0,h*.5,z,d,h,d,shade)
  k.part('c',0,h,z,d*.705,.05,d*.705,early?bronze:steel)
  if(early){
   k.part('c',0,.34,z,d+.041,.68,d+.041,0x8f8066)
   for(let y of [.125,.668])k.part('c',0,y,z,d+.059,.057,d+.059,iron)
   k.part('t',0,h+.112,z,.119,.194,.119,steel)
   k.egg(0,h+.228,z,.096,.113,.096,bronze)
  }else{
   k.part('c',0,.06,z,d+.095,.119,d+.095,0x8f877a)
   if(type==='sideArm'){
    // Painted toe, two pairs of side pins below the luminaire, S. Perovskoy.
    k.part('c',0,.576,z,d+.01,1.15,d+.01,skyBlue)
    for(const y of [6.801,7.066]){
     for(const s of [-1,1]){
      k.rod(at(z,y),at(z+s*.22,y-.04),.029,steel)
      k.part('c',0,y+.013,z+s*.22,.082,.126,.082,ceramic)
      k.part('c',0,y+.039,z+s*.22,.105,.035,.105,ceramic)
     }
    }
   }
  }
 }
 if(lamp){
  if(early||bell)hangingLight(k,z,early,detail)
  else streetLight(k,z,fork,detail)
 }
}

// Lowermost jaw starts at contact height. The pantograph passes underneath.
function hanger(k,z,y,detail){
 if(!detail){
  k.box(0,(contact+y)*.5,z,.106,y-contact,.085,iron)
  return
 }
 k.part('c',0,(contact+y)*.5,z,.032,y-contact,.032,steel)
 k.box(0,contact+.029,z,.286,.058,.056,bronze)
 k.box(0,contact+.068,z,.151,.052,.082,iron)
 k.part('c',0,y-.038,z,.083,.089,.083,iron)
 k.box(0,y,z,.076,.058,.161,steel)
}

// The launch photo shows a thin rising arm, turning nearly horizontal at
// the tip. On S. Perovskoy the later tubular cantilever is straight and stayed.
function arm(k,z,contacts,old,detail){
 const s=-Math.sign(z)
 const far=s>0?contacts[contacts.length-1]:contacts[0]
 const span=Math.abs(far-z)+.435
 const end=z+s*span
 const foot=old?5.061:5.96
 const rise=d=>old?foot+.586*d+.239*Math.sin(Math.PI*d):foot
 const point=t=>at(z+span*s*t,rise(t))
 const color=old?steel:contacts.length>1?0x8c4935:0x565656
 const count=old?(detail?9:4):1
 // Split the arm at each hanger so the dropper lands on a tube vertex.
 const stops=contacts.map(v=>(v-z)/(end-z)).sort((a,b)=>a-b)
 const ts=[...stops,1]
 for(let j=1;j<count;j++)ts.push(j/count)
 ts.sort((a,b)=>a-b)
 let a=point(0)
 for(const t of ts){
  const b=point(t)
  k.rod(a,b,old?.059:.089,color,detail?'c':'b')
  a=b
 }
 if(detail){
  band(k,z,foot,old?.171:.254)
  k.part('c',0,rise(1),end,.111,.053,.111,iron,0,0,Math.PI/2)
 }
 if(!old){
  const top=at(z,6.621)
  if(detail)band(k,z,top[1],.251)
  for(const t of contacts.length>1?[.472,.959]:[.965]){
   k.rod(top,point(t),.024,strand,'b')
   if(detail)insulator(k,top,point(t))
  }
 }
 for(const v of contacts)hanger(k,v,rise((v-z)/(end-z)),detail)
}

function spanFrame(k,type,edges,contacts,detail){
 const heavy=type==='doubleSpan'
 const low=heavy?5.449:5.405
 const high=6.357
 for(const {z,wall} of edges){
  const s=Math.sign(z),v=contacts.length===1?0:offset*s
  const endY=heavy?5.627:5.835
  const a=at(z,endY),b=at(v,low)
  k.rod(a,b,.027,strand,'b')
  if(detail){
   insulator(k,a,b)
   if(wall){
    k.box(0,endY,z,.213,.243,.049,steel)
    k.rod(at(z,endY),at(z-s*.152,endY),.069,iron)
   }else band(k,z,endY,type==='earlySpan'?.159:type==='concreteSpan'?.251:type==='streetSpan'?.186:.217)
  }
  if(heavy){
   const top=at(z,6.823),inner=at(v,high)
   if(detail){
    if(wall)k.box(0,top[1],z,.225,.251,.051,steel)
    else band(k,z,top[1],.197)
    const p=along(top,inner,.41)
    p[1]-=.073
    k.rod(top,p,.03,strand,'b')
    k.rod(p,inner,.03,strand,'b')
    k.rod(p,along(a,b,.41),.022,steel,'b')
    k.part('c',0,p[1],p[2],.087,.112,.087,steel)
   }else k.rod(top,inner,.03,strand,'b')
  }
 }
 if(contacts.length===2){
  k.rod(at(-offset,low),at(offset,low),.027,strand,'b')
  if(heavy){
   if(detail)for(const v of contacts)k.rod(at(v,high),at(0,high-.049),.03,strand,'b')
   else k.rod(at(-offset,high),at(offset,high),.03,strand,'b')
  }
 }
 for(const v of contacts){
  if(heavy){
   k.rod(at(v,low),at(v,high),.025,steel,'b')
   if(detail)k.part('c',0,high,v,.094,.118,.094,steel)
  }
  hanger(k,v,low,detail)
 }
}

export function suspension(k,type,{left=4.5,right=4.5,twin=false,lamps=true,
 wallLeft=6.5,wallRight=6.5,detail=true}={}){
 const contacts=twin?two:one
 const sides=[{z:-(left>0?left:wallLeft),wall:!(left>0)},
              {z:right>0?right:wallRight,wall:!(right>0)}]
 const poles=sides.filter(e=>!e.wall)
 if((type==='earlyArm'||type==='sideArm')&&poles.length){
  const old=type==='earlyArm'
  const pair=old&&twin&&poles.length===2
  const supports=pair?poles:[poles[0]]
  for(const {z} of supports){
   pole(k,z,type,!old&&lamps,detail)
   arm(k,z,pair?[Math.sign(z)*offset]:contacts,old,detail)
  }
  return
 }
 if(type==='earlyArm')type='earlySpan'
 if(type==='sideArm')type='concreteSpan'
 for(const {z} of poles)pole(k,z,type,lamps&&type!=='streetSpan'&&z===poles[0].z,detail)
 spanFrame(k,type,sides,contacts,detail)
}
