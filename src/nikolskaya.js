import {shopCorner,drain,showcase} from './nikolskayaShops'
import {streetPlate} from './streetPlate'
import {nikSites,axis} from './nikolskayaLots'
import {grigoriev,lamp,crate,words,ivory,white,wood,umber,coal,glass,green,gold} from './architecture'
import {person,cart,car,hash,PI} from './figures'

const steel=0x46525b,cream=0xeed4a5,ochre=0xd3a56f,brick=0xa85a47,burgundy=0x852f27
const sides=[-1,1]
function board(k,text,x,y,z,w,h,bg='#203a41',fg='#ffe6b7'){
 k.box(x,y,z,w+.14,h+.12,.114,umber)
 if(!k.root||typeof document==='undefined')return
 const mesh=words(k.root,text,x,y,z+.065,w,h,fg,bg,0,/[ѢІЪ]/.test(text))
 mesh.applyMatrix4(k.stack[k.depth])
 mesh.geometry.addEventListener('dispose',()=>{mesh.material.map.dispose();mesh.material.dispose()})
}
function balcony(k,x,y,w){
 k.box(x,y-.07,.77,w,.18,1.43,ivory)
 k.box(x,y+.91,1.44,w,.078,.073,coal)
 const n=Math.ceil(w/.28)
 for(let j=0;j<=n;j++)k.box(x+w*(j/n-.5),y+.45,1.44,j%4?.032:.081,.92,.056,coal)
 for(let s of sides){
  k.box(x+s*w/2,y+.91,.78,.073,.078,1.38,coal)
  k.box(x+s*w*.37,y-.36,.52,.24,.21,1.2,ivory,0,0,-.52)
  for(let i=1;i<=4;i++)k.box(x+s*w/2,y+.45,.15+i*.254,.043,.93,.043,coal)
 }
}
function arch(k,x,y,w,c,n=8){
 const r=w/2
 for(let i=0;i<n;i++){
  const t=(i+.5)*PI/n
  k.box(x+Math.cos(t)*r,y+Math.sin(t)*r,.21,.12+w/(n*.61),.19,.25,c,t-PI/2)
 }
 k.box(x,y+r,.268,.227,.351,.245,white)
}
// Stepped corner attic of the striped building at Fioletova.
function belvedere(k,h,width){
 const x=-width/2+2.64
 k.push(x,h,-2.61)
 k.box(0,1.29,0,5.25,2.58,5.25,brick)
 for(let a=0;a<4;a++){
  k.push(0,0,0,a*PI/2)
  for(let dx of [-1.23,0,1.23]){
   k.box(dx,1.19,2.66,.74,1.27,.155,glass)
   k.push(dx,0,2.52)
   k.part('c',0,1.76,.16,.76,.113,.76,glass,0,0,PI/2)
   arch(k,0,1.76,.86,ivory,5)
   k.pop()
  }
  for(let dx of [-2.344,2.344])for(let q=0;q<5;q++)k.box(dx,.548+.431*q,2.749,.436,.247,.184,ivory)
  for(let q=0;q<14;q++)k.box((q-6.5)*.371,2.327,2.737,.17,.253,.207,white)
  k.box(0,2.55,2.64,5.57,.246,.31,ivory)
  k.box(0,.35,2.64,5.57,.19,.31,ivory)
  k.pop()
 }
 k.egg(0,2.475,0,5.284,3.885,5.284,steel)
 for(let j=0;j<12;j++){
  const t=j*PI/6
  const p=a=>[2.656*Math.cos(t)*Math.cos(a),2.475+1.958*Math.sin(a),2.656*Math.sin(t)*Math.cos(a)]
  for(let i=0;i<5;i++)k.rod(p(PI*i/10),p(PI*(i+1)/10),.063,coal,'b')
 }
 k.part('c',0,5.03,0,.087,2.03,.087,coal)
 k.egg(0,4.76,0,.29,.29,.29,gold)
 k.part('p',0,6.12,0,.16,.68,.16,coal)
 k.pop()
}
function lintel(k,x,y,w,c){
 for(const s of sides)k.box(x+s*w*.245,y+.126,.24,w*.56,.126,.31,c,-s*.29)
 k.box(x,y-.089,.195,w+.17,.11,.31,c)
}
function drape(k,x,y,w,tint){
 const n=Math.floor(w/.339)
 for(let j=0;j<n;j++){
  const u=x+w*((j+.5)/n-.5),c=j%2?white:tint
  k.box(u,y-.245,.839,w/n,.065,1.619,c,0,0,.31)
  k.box(u,y-.58,1.593,w/n,.184,.073,c)
 }
}
function frontage(k,year,site,edge,bays,levels,color,style='plain',side=false){
 const {a,h,key}=site
 // Reverse each outward-facing edge of the counterclockwise x,z footprint.
 const i=edge*2,j=(i+2)%a.length,x=a[i],z=a[i+1],X=a[j],Z=a[j+1]
 const width=Math.hypot(X-x,Z-z),pitch=width/bays,rise=h/levels
 const tav=style==='striped',ag=style==='round',old=year<1918
 const bank=style==='bank',grand=style==='shops',rich=tav||ag||bank||grand
 const trim=style==='red'?0xd68361:rich?white:ivory
 k.push((x+X)/2,0,(z+Z)/2,-Math.atan2(z-Z,x-X))
 k.box(0,h/2,.016,width,h,.112,color)
 k.box(0,.232,.115,width,.46,.188,style==='red'?burgundy:0x957769)
 k.box(0,h-.23,.16,width+.16,.173,.43,trim)
 k.box(0,h,.195,width+.27,.196,.633,steel)
 for(let l=1;l<levels;l++){
  k.box(0,l*rise,.173,width,.164,.415,trim)
  if(rich)k.box(0,l*rise+.207,.124,width,.122,.248,ivory)
 }
 if(tav){
  for(let l=0;l<levels;l++)for(let r=1;r<9;r++)k.box(0,(l+r/9)*rise,.078,width,.105,.052,0xf2bc9e)
  const n=Math.floor(width/.512)
  for(let j=0;j<n;j++)k.box(width*((j+.5)/n-.5),h-.358,.258,.224,.233,.236,white)
  for(let i=2;i<bays;i+=5)drain(k,pitch*(i-bays/2),h,.417)
 }
 if(rich)for(let s of sides){
  const u=s*(width/2-.353)
  k.box(u,h/2,.171,.57,h,.31,trim)
  if(tav||grand)for(let r=0;r<h-.35;r+=.56)k.box(u,r+.295,.252,.708,.278,.219,color)
 }
 for(let n=0;n<bays;n++){
  const u=(n-(bays-1)/2)*pitch
  const door=bays===1||n===Math.floor((bays-1)/2)||(bays>8&&n%5===1)
  for(let l=0;l<levels;l++){
   const entry=!l&&door,arched=l&&(tav||ag),pediment=l===1&&(grand||bank)
   const w=Math.min(l?1.56:2.678,pitch*(l?.482:.643)),lo=l*rise+(entry?.083:l?.673:.531)
   const hi=(l+1)*rise-(arched?.68:pediment?.986:l?.65:year<1871?.64:.946),a=hi-lo,b=(hi+lo)/2
   const frame=entry?umber:rich?white:0xf5eacb
   const pane=[0x24414a,0x44616d,0x4d6265,0x253642,0x3c5459][Math.floor(hash(n+l*21+key)*5)]
   if(arched){
    const y=hi-w/2
    k.part('c',u,y,.155,w,.122,w,pane,0,0,PI/2)
    arch(k,u,y,w+.142,trim)
    if(tav){
     for(const a of [-.927,0,.927])k.rod([u,y,.295],[u+Math.sin(a)*w*.458,y+Math.cos(a)*w*.458,.295],.047,ivory,'b')
     for(const s of sides)k.box(u+s*w*.5,y,.252,.304,.187,.245,white)
     for(const s of sides)k.box(u+s*.195,lo-.351,.131,.148,.326,.208,ivory)
    }
   }
   if(!l&&old&&year>=1896&&!side&&[3151,3153,15265,29687,3247,3248].includes(key)){
    showcase(k,u,w,hi-.04,door,n)
    continue
   }
   const shift=arched?w/2:0
   k.box(u,b-shift/2,.114,w+.189,a+.138-shift,.156,frame)
   k.box(u,b-shift/2,.193,w,a-shift,.053,pane)
   k.box(u,b-shift/2,.241,.069,a-shift,.046,frame)
   k.box(u,hi-(arched?shift:a*.275),.249,w,.074,.059,frame)
   if(entry){
    k.box(u,.322,.24,w,.452,.143,umber)
    k.box(u,.121,.483,w+.233,.219,.823,0xae987b)
    k.box(u+.107,1.142,.311,.049,.289,.045,gold)
   }else{
    k.box(u,lo-.067,.179,w+.412,.138,.376,trim)
    if(!l&&old&&year>=1896){
     k.box(u,lo+.21,.225,w-.161,.348,.056,n%2?burgundy:green)
     if(n%2)k.box(u+.173,lo+.51,.232,w*.55,.214,.047,ochre)
    }
   }
   if(pediment)lintel(k,u,hi+.171,w+.44,trim)
   if(ag&&l&&((n%4===1&&l===1)||(n%4===3&&l===2)||edge===11&&bays===1&&(l===1||l===3)))balcony(k,u,lo-.32,Math.min(pitch*1.12,4.2))
  }
  if(rich||style==='red')k.box(u,h-.497,.265,.279,.368,.325,trim)
  if((tav||ag||bank||grand)&&n>0&&n%4===0){
   const f=u-pitch*.5
   k.box(f,h/2,.174,.307,h-.498,.237,trim)
   k.box(f,h-.583,.185,.644,.281,.335,trim)
   k.box(f,h+.113,.148,.614,.386,.524,ivory)
   k.egg(f,h+.468,.15,.44,.47,.44,steel)
  }
 }
 if(!side&&tav)belvedere(k,h,width)
 if(ag&&edge===11){
  k.part('c',0,h+.25,-.67,5.83,.545,3.477,cream)
  k.part('c',0,h+.566,-.67,5.98,.166,3.559,white)
 }
 if(!side){
  if(old&&year>=1896){
   const label={3151:'КОЛОНІАЛЬНЫЕ ТОВАРЫ',3153:'БАКАЛЕЯ',15265:'ПОРТНОЙ',3247:'ТОРГОВЫЙ РЯДЪ',29687:'АПТЕКАРСКІЙ МАГАЗИНЪ',1848:'АЗОВСКО-ДОНСКОЙ БАНКЪ'}[key]
   if(label)board(k,label,0,rise-.448,.45,Math.min(width*.85,label.length*.575),.748,key%2?'#314e44':'#6d2921')
   if(key===3153||key===3247||key===15265){
    for(let n of [-1,1])drape(k,pitch*n*2,rise-.897,pitch*1.35,key===3247?green:burgundy)
   }
  }
  if((key===29685||key===3248)&&year>=1896)board(k,year<1920?'НИКОЛЬСКАЯ':year<2007?'РОЗЫ ЛЮКСЕМБУРГ':'НИКОЛЬСКАЯ',(width/2-1.952)*(key===29685?1:-1),rise-.463,.428,2.454,.53,'#264061')
 }
 k.pop()
}
function facades(k,year,D){
 for(const site of nikSites(year,D)){
  const face=(...args)=>frontage(k,year,site,...args)
  if(year===1896&&site.key===-600002)shopCorner(k,site,year,board)
  if(year<=1925&&[-600001,-600008,29685].includes(site.key)){shopCorner(k,site,year,board);continue}
  switch(site.key){
   case 3248:
    face(1,19,3,brick,'striped')
    face(2,12,3,brick,'striped',true)
    face(0,13,3,brick,'striped',true)
    break
   case 3891:
    face(10,11,4,0xe4c89e,'round')
    face(11,1,4,0xe4c89e,'round',true)
    face(0,1,4,0xe4c89e,'round',true)
    face(2,7,4,0xe4c89e,'round',true)
    break
   case 1848:
    face(7,11,3,0xe8c7a2,'bank')
    face(6,6,3,0xe8c7a2,'bank',true)
    break
   case 1858:face(5,7,2,0xe1b871);break
   case 15284:face(1,9,1,cream);break
   case 15285:face(1,10,2,0xe5ac85);break
   case 3151:
    face(11,18,2,0xe4c79d,'bank')
    face(0,16,2,0xe4c79d,'bank',true)
    break
   case 3153:
    face(1,6,2,0x952f24,'red')
    if(year<=1925)face(0,4,2,0x952f24,'red',true)
    break
   case 15265:
    face(1,11,2,0xa94732,'red')
    if(year<=1925)face(2,10,2,0xa94732,'red',true)
    break
   case 3247:
    face(3,13,1,0xdbc899)
    if(year<=1925)face(2,11,1,0xdbc899,'plain',true)
    break
   case 29685:{
    const count=year>=1975?3:2,c=count===3?0xcf9767:cream
    face(5,7,count,c,'shops')
    face(4,1,count,c,'shops',true)
    face(3,5,count,c,'shops',true)
    break
   }
   case 29604:face(1,3,2,0xdb9560);break
   case 29687:face(1,6,2,0xe7be82);break
   case 29688:face(1,4,2,0xcd8766);break
   case 29689:face(1,1,1,0xd18d56);break
   case 29690:face(1,3,1,0xeec482);break
   default:{
    const idx=[-600004,-600006,-623,-626].includes(site.key)?0:2
    face(idx,Math.round(Math.hypot(site.a[2*idx+2]-site.a[2*idx],site.a[2*idx+3]-site.a[2*idx+1])/3.45),site.h>5?2:1,site.key%2?ochre:cream)
   }
  }
 }
}
// The dense ranks of insulators above the two banks are particularly clear
// on the pre-revolutionary postcard. They are separate from the tram supports.
function pole(k,u,v,rows){
 k.push(u,0,v)
 k.part('t',0,5.91,0,.252,11.82,.252,umber)
 k.part('c',0,.756,0,.297,1.51,.297,coal)
 for(let i=0;i<rows;i++){
  const y=11.46-.31*i
  k.box(0,y,0,.103,.101,1.97,steel)
  for(const z of [-.863,-.522,.522,.863])k.part('c',0,y+.116,z,.103,.136,.103,white)
 }
 k.pop()
}
function walk(k,year){
 const late=year>=1975
 const segments=[[-156,-86,-2.36,-.37],[-71,-9,-.17,0],[9,72,.112,.9],
  [87,131,late?.95:.64,late?.63:year===1912?.13:-1.38],[143,164,late?.57:year===1912?.1:-1.97,late?.42:year===1912?.16:-2.95]]
 for(const [u,U,v,V] of segments){
  const l=Math.hypot(U-u,V-v)
  k.push((u+U)/2,0,(v+V)/2,-Math.atan2(V-v,U-u))
  if(year<=1880){
   // The early surface is left unsealed, with two pairs of shallow wheel marks.
   for(let r of [-2.49,-1.23,1.43,2.69])k.box(0,-.021,r,l,.009,.117,0xa98c68)
  }else{
   const edge=late?3.62:4.71
   for(const s of sides){
    const w=late?3.25:2.61
    k.box(0,-.026,s*(edge+w*.5),l,.125,w,late?0xb7ada1:0xc9ae8c)
    k.box(0,.026,s*edge,l,.148,.217,late?0xd4cbb8:0xa18b71)
    const n=Math.floor(l/(late?1.67:2.31))
    for(let i=1;i<n;i++)k.box(l*(i/n-.5),.041,s*(edge+w*.5),.026,.017,w-.19,0x897864)
   }
  }
  k.pop()
 }
 if(year>=1896&&year<1926){
  for(const [u,v] of [[-142,5.07],[-95,-5.7],[-48,5.76],[20,-5.01],[66,-5.6],[124,6.13],[149,6.02]])lamp(k,u,v)
  if(year>=1900&&year!==1912){
   pole(k,-8.34,-6.47,12)
   pole(k,167,-8.17,11)
   pole(k,76,-6.44,8)
   // Fine aerial lines above the bank and the Esplanade, separate from the
   // traction return. The number of conductors is illustrative.
   for(const [u,v,U,V] of [[-8.34,-6.47,76,-6.44],[76,-6.44,167,-8.17]]){
    for(const z of [-.863,.863])for(const h of [11.53,10.6]){
     const p=t=>[u+(U-u)*t,h-3.54*t*(1-t),v+(V-v)*t+z]
     for(let i=0;i<8;i++)k.rod(p(i/8),p((i+1)/8),.025,steel,'b')
    }
   }
  }
 }else if(year>=1975){
  for(const [u,v] of [[-141,4.36],[-96,-4.713],[-54,5.4],[32,-4.45],[66,-4.67],[112,5.22],[154,5.38]]){
   if(year>=2007){
    for(let s of sides){
     lamp(k,u+.448*s,v,3.943)
     k.box(u+.228*s,3.105,v,.542,.098,.104,coal)
    }
   }else{
    const s=Math.sign(v)
    k.part('t',u,3.43,v,.219,6.862,.219,0x868077)
    k.rod([u,6.6,v],[u,7.23,v-s*1.854],.096,steel)
    k.egg(u,7.23,v-s*2.013,.489,.22,.882,steel)
    k.egg(u,7.151,v-s*2.013,.428,.14,.746,white)
   }
  }
 }
}
function streetLife(k,year){
 const old=year<=1925
 const plate=year===1896||year===1912
 // Print advertisement, not an attribution of today's parcel number.
 if(year===1925){
  k.push(-71.46,0,6.035,PI-.59)
  for(const s of sides)k.box(s*1.126,1.263,0,.117,2.526,.117,umber)
  board(k,'СТАЛЬПАЙТОРГ',0,2.053,.125,2.816,.647,'#eed0a6','#542c1f')
  board(k,'РОЗЫ ЛЮКСЕМБУРГ 11/8',0,1.493,.126,2.816,.41,'#eed0a6','#542c1f')
  k.pop()
 }
 if(old){
  if(!plate){
   k.push(148,.033,4.09,PI)
   cart(k,62,year,0,0,false,true)
   k.pop()
  }
  for(let [u,v] of [[-18,6.45],[36,-5],[108,7.48]]){
   crate(k,u,v,.05,.79,true)
   crate(k,u+.961,v,.05,.972)
   crate(k,u+1.079,v,.695,.67)
  }
 }else{
  for(const [u,v,i] of [[-115,3.69,23],[94,-3.773,17],[149,3.61,35]]){
   k.push(u,.033,v,v>0?0:PI)
   car(k,i,year,0)
   k.pop()
  }
 }
 const groups=[[-133,-5.43,1],[-92,4.72,2],[-55,-4.99,2],[-40,6.556,1],[-14,-6.33,2],
  [15,6.31,2],[43,-5.37,2],[61,3.93,1],[98,6.73,2],[116,-6.457,1],[152,7.4,2],[158,-5.36,2]]
 for(const [j,[u,v,count]] of groups.entries()){
  if(plate&&u>95||year<1896&&j%2)continue
  for(let n=0;n<count;n++){
   const id=71+j*5+n+year%19
   k.push(u+n*.904,.041,v+.176*Math.cos(id),count===1?-Math.sign(v)*PI*.5:n===0?.178:PI-.164,.922+hash(id)*.122)
   person(k,id,year,0,null,'',false)
   k.pop()
  }
 }
}
// Grigoriev site. The theatre dates construction to 1894–1900. Until the
// finished house is attested, build only unfinished walls on its own ring.
function works(k,D){
 const a=D.b[3890][2]
 for(let j=0;j<a.length;j+=2){
  const next=(j+2)%a.length,x=a[j],z=a[j+1],dx=a[next]-x,dz=a[next+1]-z
  const w=Math.hypot(dx,dz),front=j>=a.length-4
  k.push(x,0,z,-Math.atan2(dz,dx))
  k.box(w/2,.27,0,w,.54,.73,0x927969)
  const n=Math.max(1,Math.round(w/3.5)),p=w/n
  for(let i=0;i<n;i++){
   const h=front?3.12+hash(i)*1.12:1.55+hash(i)*.97
   k.box(i*p,h/2+.52,0,p*.53,h,.65,0xaf6550)
   k.box((i+.5)*p,.82,0,p,.61,.58,0xb87358)
   if(front&&i%3!==1)k.box((i+.5)*p,3.8,0,p,.46,.63,0xa4563e)
   if(!front)continue
   for(const v of [-.55,-1.56]){
    k.box(i*p,2.38,v,.134,4.76,.135,wood)
    k.rod([i*p,.43,v],[(i+1)*p,3.49,v],.093,wood,'b')
   }
   for(let h of [2.41,3.81])for(let j=0;j<4;j++)k.box((i+.5)*p,h,-.592-.317*j,p,.13,.299,j%2?0xa87a4f:0xbb8b57)
   if(i===2){
    for(let s of sides)k.rod([i*p+s*.29,0,-2.262],[i*p+s*.29,2.975,-1.073],.083,wood,'b')
    for(let j=1;j<=9;j++)k.box(i*p,.295*j,-2.26+.117*j,.669,.066,.094,0xb48154)
   }
   if(i%4===0){
    for(let n=0;n<3;n++)for(const r of [0,1])k.box(i*p+1.555+.293*n+.063*r,2.535+.118*r,-1.172,.28,.105,.157,r?0xa9503d:0xc27252)
    k.push(i*p+.65,2.47,-1.01,i*.76)
    person(k,19+i,1896,0,null,'work',true)
    k.pop()
   }
  }
  k.pop()
 }
}
export function nikolskaya(k,year,D){
 if(year<1852)return
 facades(k,year,D)
 if(year>=1894&&year<1900)works(k,D)
 if(year>=1900){
  grigoriev(k,year)
  k.push(-11,0,-340,-Math.atan2(10,14))
  if(year<1918){
   k.box(-7.233,4.135,.417,2.473,1.067,.141,0x321f1d)
   board(k,'КАРДАНАХЪ',-3.38,4.135,.495,5.442,.974,'#321f1d')
   board(k,'Т-во В. ВЫСОЦКІЙ и К°',3.989,4.135,.495,8.97,.974,'#321f1d')
   if(year>=1912)board(k,'РУССКО-АЗІАТСКІЙ БАНКЪ',0,12.872,.466,6.247,.622,'#9b7955','#fff5d4')
   k.rod([8.264,5.144,.322],[8.892,5.144,.953],.114,coal)
   k.push(8.944,5.424,1.015,.641)
   k.part('c',0,0,0,1.202,.184,1.33,coal,0,0,PI/2)
   k.part('c',0,0,.106,1.103,.045,1.221,0x926f48,0,0,PI/2)
   k.part('c',0,0,.139,.989,.047,1.112,0x302a2b,0,0,PI/2)
   k.pop()
  }
  if(year>=1991)board(k,'ТЕАТР КУКОЛ',-1.42,4.191,.447,5.77,.68,'#872d26')
  k.pop()
  if(year<1918){
   k.push(-4,0,-335,Math.atan2(46,31))
   board(k,'Т-во В. ВЫСОЦКІЙ и К°',5.239,4.135,.495,10.137,.921,'#321f1d')
   k.pop()
  }
 }
 k.push(-3,0,-324,axis)
 walk(k,year)
 if(year===1896||year===1912)streetPlate(k,year)
 streetLife(k,year)
 k.pop()
}
