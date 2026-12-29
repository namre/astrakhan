import * as T from 'three'
import {Kit,hash,PI,TAU,sin,cos} from './figures'
export const ivory=0xf5dfb3,white=0xfff1d3,sand=0xcf9e6d,wood=0x87512d,umber=0x53392b,coal=0x283238,glass=0x315161,green=0x287067,red=0xb44b31,gold=0xe6a43d
export const sides=[-1,1]
const plaster=[0xeabb83,0xf6d8a1,0xe6c79c,0xbe7860,0xffe6c6,0xc3b89c,0xd39865]
export function words(scene,text,x,y,z,width,height,fg='#fff1c7',bg='#264438',angle=0,painted=false){
 const canvas=document.createElement('canvas');canvas.width=960;canvas.height=160
 const g=canvas.getContext('2d')
 g.fillStyle=bg;g.fillRect(0,0,960,160);g.strokeStyle=fg;g.lineWidth=4;g.strokeRect(9,9,942,142)
 g.font='bold 92px Georgia, serif';g.fillStyle=fg;g.textAlign='center'
 if(painted){
  // Separate, spaced capitals. Scale the line by the length of the painted
  // fascia rather than stretching one short label over an entire house.
  g.strokeStyle=fg;g.lineWidth=1;g.strokeRect(16,16,928,128)
  const letters=Array.from(text)
  const metrics=letters.map(c=>g.measureText(c).width)
  const sum=metrics.reduce((a,b)=>a+b,0)
  const factor=Math.min(865/sum,7.3*height/width)
  const gap=Math.min(56,(868-sum*factor)/(letters.length-1||1))
  let x=480-(sum*factor+gap*(letters.length-1))/2
  for(let i=0;i<letters.length;i++){
   const w=metrics[i]*factor
   g.save();g.translate(x+w/2,112);g.scale(factor,1)
   g.fillStyle='rgba(12,9,7,.35)';g.fillText(letters[i],2,4)
   g.fillStyle=fg;g.fillText(letters[i],0,0)
   g.restore();x+=w+gap
  }
 }else g.fillText(text,480,112,872)
 const tx=new T.CanvasTexture(canvas);tx.colorSpace=T.SRGBColorSpace
 const sign=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map:tx}))
 sign.position.set(x,y,z);sign.rotation.y=angle;scene.add(sign)
 return sign
}
export function tree(k,x,z,h=6,willow=false){
 let r=h*.285
 k.push(x,0,z)
 k.part('t',0,h*.268,0,r*.192,h*.535,r*.191,umber)
 for(let i=0;i<10;i++){
  const a=i*2.39,b=hash(i+3*x+z),dx=cos(a)*r*b,dz=sin(a)*r*b
  let y=h*.62+(1-b)*r*1.35
  k.rod([0,h*.31,0],[dx,y,dz],r*.119,wood,'t')
  k.part('l',dx,y,dz,r*1.57,willow?r*2.09:r*1.52,r*1.43,[0x658047,0x44633e,0x9b9e50,0x87964e,0x54764b][i%5],i*.31)
  if(willow)for(let q=1;q<=4;q++){
   let f=a+q*.5
   k.part('p',dx+cos(f)*r*.64,y-r*.85,dz+sin(f)*r*.64,r*.32,r*(1.9+b),r*.38,0x688047,PI+.05*q)
  }
 }
 k.pop()
}
export function lamp(k,x,z,height=3.82){
 k.push(x,0,z,0,height/3.82)
 k.part('t',0,.47,0,.26,.95,.26,coal);k.part('c',0,1.96,0,.098,2.4,.098,coal)
 for(let y of [.12,.78,1.01,2.84,3.04])k.part('c',0,y,0,.21,.067,.21,coal)
 k.box(0,3.165,0,.46,.115,.46,coal);k.part('lit',0,3.447,0,.346,.474,.346,0xffda83)
 for(let x of sides)for(let z of sides)k.box(x*.18,3.447,z*.18,.038,.51,.038,coal)
 k.box(0,3.703,0,.52,.064,.52,coal);k.part('p',0,3.824,0,.58,.209,.58,coal)
 k.pop()
}
export function crate(k,x,z,base=0,size=1,barrel=false){
 k.push(x,base,z,.114*sin(x*z),size)
 if(barrel){
  k.part('w',0,.218,0,.715,.438,.715,wood);k.part('t',0,.636,0,.711,.403,.711,wood)
  for(let [y,d] of [[.105,.568],[.41,.74],[.729,.577]])k.part('c',0,y,0,d,.072,d,coal)
 }else{
  k.box(0,.334,0,.91,.666,.68,0xb47c49)
  for(let y of [.063,.614])k.box(0,y,0,.96,.092,.73,wood)
  k.box(0,.337,.359,1.038,.081,.043,wood,.55)
 }
 k.pop()
}
// The square drawing (1838) and photograph (1864) show a long two-storey
// library, central pediment and mezzanine, then a line of arched shop bays.
export function house(k,x,z,angle,bays=6,style='plain',palette=1,scale=1){
 k.push(x,0,z,angle,scale)
 const lib=style==='library',arc=style==='arcade',merchant=style==='shop',corner=style==='corner',one=style==='low'
 let color=plaster[palette%plaster.length],roof=palette%2?0x59645b:0x835444
 const levels=corner?3:one?1:2,H=levels*3.59+.42,w=2.27*bays
 k.box(0,H/2,-3.62,w,H,7.24,color)
 k.box(0,.253,-3.56,w+.177,.502,7.366,0xb89c80)
 for(let s of sides){
  k.part('b',0,H+.573,-3.62+s*1.891,w+.562,.195,4.145,roof,0,0,s*.269)
  k.box(0,H-.145,-3.58,w+.618,.218,7.76,white)
  k.box(0,H-.427,.11,w+.267,.158,.281,ivory)
  k.box(s*(w/2-.224),H/2,.055,.447,H,.204,white)
  for(let h=.653;h<3.6;h+=.398)k.box(s*(w/2-.221),h,.162,.502,.338,.106,ivory)
 }
 for(let j=0;j<bays;j++){
  const u=(j-(bays-1)/2)*2.27
  for(let i=0;i<levels;i++){
   let y=i*3.59,high=i===0&&arc,shop=i===0&&(merchant||corner||one)
   if(high){
    k.box(u,1.308,.034,1.776,2.61,.12,umber)
    k.part('c',u,2.512,.09,1.777,.124,1.777,umber,0,0,PI/2)
    k.part('ring',u,2.521,.167,1.977,1.977,.55,white)
    k.box(u,1.434,.197,1.8,2.262,.12,0x74513c)
    for(let s of sides){k.box(u+s*.965,1.331,.17,.258,2.654,.31,ivory);k.box(u+s*.965,2.572,.23,.369,.202,.456,white)}
    continue
   }
   let ww=shop?1.64:1.04,wh=shop?2.54:1.945,yc=y+(shop?1.343:1.928)
   let frame=shop?umber:white
   k.box(u,yc,.059,ww+.25,wh+.274,.137,frame)
   k.box(u,yc,.146,ww,wh,.079,glass)
   k.box(u,yc,.197,.068,wh,.053,frame)
   k.box(u,yc+wh*.196,.197,ww,.056,.055,frame)
   k.box(u,yc-wh/2-.092,.16,ww+.414,.147,.326,ivory)
   if(!shop){
    k.box(u,yc+wh/2+.18,.155,ww+.382,.146,.271,white)
    if(corner||merchant){
     k.box(u,yc+wh/2+.317,.197,.349,.144,.146,white)
     for(let s of sides)k.box(u+s*.662,yc,.157,.111,wh,.114,ivory)
    }
   }
  }
  if(merchant||lib||corner)k.box(u,H-.585,.154,.194,.23,.22,white)
 }
 for(let i=1;i<levels;i++){
  k.box(0,3.63*i,.109,w,.25,.314,white);k.box(0,3.63*i-.197,.123,w,.076,.279,sand)
 }
 if(lib){
  let a=w*.217
  k.box(0,H+.204,-.25,a*1.85,1.07,1.44,ivory)
  for(let s of sides)k.box(s*a/2,H+.488,.506,Math.hypot(a,1.147),.262,.336,white,-s*Math.atan2(1.147,a))
  k.box(0,H-.09,.497,a*2,.24,.374,white)
 }
 if(corner||merchant){
  k.box(0,H+.283,.088,w+.31,.559,.317,color)
  for(let i=0;i<=bays;i++)k.box(i*2.27-w/2,H+.402,.096,.326,.907,.382,white)
  k.box(0,H+.586,.1,w+.256,.156,.429,ivory)
  k.box(0,3.89,.668,w*.46,.18,1.41,white)
  for(let u=-w*.218;u<=w*.218;u+=.28)k.box(u,4.32,1.288,.044,.74,.056,coal)
  k.box(0,4.699,1.287,w*.46,.076,.09,coal)
 }
 k.pop()
}
export function square(k,late=false,openView=false){
 house(k,-7.5,-14,0,13,'library',1)
 house(k,7.37,-14,0,3,'corner',2)
 house(k,20.012,-14,0,8,'arcade',4)
 house(k,-22.29,-3,PI/2,10,'plain',3)
 house(k,-22.29,17,PI/2,7,'plain',2)
 house(k,29,-1,-PI/2,9,'plain',1)
 k.box(0,.01,-12.216,52,.042,2.82,0xdbbc8b)
 // The planted rectangle, cross paths and low boundary on the watercolour.
 k.box(0,.001,8,22,.046,10.8,0x919b4a)
 for(let side of sides){
  k.box(0,.027,8,24,.056,.918,0xe9c793,0,side*.44)
  for(let i=-5;i<=5;i++){
   k.box(i*2,.41,8+side*5.4,.073,.761,.084,umber)
   if(i%2!==0&&(!openView||Math.abs(i)>=4))tree(k,i*2,8+side*4.4,late?5.08:2.41)
  }
  k.box(0,.637,8+side*5.4,20,.068,.071,umber)
 }
}
export function arcade(k){
 for(let a of [-1,1]){
  house(k,a*20,-8,0,8,'corner',a>0?2:3)
  house(k,a*29,-8,0,4,'shop',1)
 }
 house(k,-5.151,-8,0,5,'shop',1)
 house(k,5.932,-8,0,5,'arcade',2)
}
export function market(k,x,z,shade=0x9d3e2b){
 k.push(x,0,z)
 for(let s of sides)for(let a of sides)k.box(1.743*s,1.38,a*.69,.081,2.762,.081,wood)
 for(let i=0;i<11;i++){
  let col=i%2?ivory:shade
  k.box((i-5)*.371,2.766,0,.373,.068,2.48,col,0,0,.261)
  k.box((i-5)*.371,2.334,1.172,.374,.256,.054,col)
 }
 k.box(0,.454,0,3.816,.892,1.422,wood);k.box(0,.909,0,3.883,.108,1.554,ivory)
 for(let i=0;i<48;i++){
  const a=Math.floor(i/16)
  k.egg((a-1)*1.214+hash(i+7)*.878-.446,1.055+hash(i)*.148,hash(i*3+2)-.5,.274,.251,.269,[0xc87a24,0xb73d21,0x617845][a])
 }
 for(let i=0;i<3;i++){k.box(i*.95-.901,.487,.725,.678,.876,.041,[green,red,gold][i]);k.box(i*.95-.901,.171,.75,.66,.058,.022,white)}
 k.pop()
}
export function waterfront(k){
 for(let j=0;j<52;j++){
  let x=j*2.52-64
  k.box(x,-.239,2.3,2.495,.454,4.26,j%2?0xba8455:0xb78756)
  k.part('c',x,-.4,.356,.277,1.75,.277,wood)
  k.part('c',x,.362,.356,.29,.122,.29,umber)
 }
}
export function bridge(k,x,z,angle=0){
 k.push(x,0,z,angle)
 k.box(0,1.891,0,38,.282,4.21,wood)
 for(let i=-3;i<=3;i++){
  for(let s of sides){
   for(let q of sides){
    k.box(i*5.563+q*.161,.167,1.771*s,.286,3.38,.29,umber)
    k.rod([i*5.563,.164,s*1.771],[i*5.563+2.113*q,1.797,s*1.771],.232,wood)
    k.rod([i*5.563,2.11,s*2],[i*5.563+q*2.651,3,s*2],.096,umber)
   }
   k.box(i*5.563,2.535,2*s,.127,1.114,.144,umber)
  }
 }
 for(let s of sides)k.box(0,3.051,2*s,38,.098,.128,umber)
 k.pop()
}
export function fort(k,palisade=false){
 if(palisade){
  for(let i=-80;i<=80;i++){
   let x=i*.302,h=4.16+.189*hash(i)
   k.part('c',x,h*.5,-4,.326,h,.326,i%2?0x97633b:0xb9814e)
   k.part('p',x,h+.245,-4,.327,.497,.327,0xd4a468)
  }
  for(let j of [.65,2.926])k.box(0,j,-3.831,46,.259,.166,wood)
 }else{
  k.box(0,3.174,-4.951,63,6.348,1.86,0xe8c39b)
  for(let h of [.347,5.871,6.203])k.box(0,h,-3.999,61,.162,.237,white)
  for(let x=-28;x<=28;x+=1.611){
   k.box(x,6.851,-4.272,1.088,1.088,.84,0xf7dab2)
   k.box(x,7.44,-4.266,1.208,.133,1,white)
   if(x%4>1.8)k.box(x,4.05,-4,.173,1.146,.053,coal)
  }
  for(let i=0;i<140;i++)k.box(hash(i)*40-20,.73+hash(i*2+9)*4.857,-4,.177+hash(i+82)*.24,.103,.071,0xc8956c)
 }
 for(let x of [-10.45,13.221]){
  k.push(x,0,-4,PI/8)
  const wall=palisade?wood:ivory
  k.part('c',0,4.571,0,6.4,9.14,6.4,wall)
  for(let y of [.48,6.634,8.886])k.part('c',0,y,0,6.817,.256,6.817,palisade?umber:white)
  k.part('p',0,12.201,0,7.519,6.217,7.519,palisade?umber:green)
  k.part('c',0,15.389,0,.136,1.569,.136,gold)
  for(let i=0;i<12;i++){
   let a=i*PI/6
   k.box(sin(a)*3.175,7.872,cos(a)*3.175,.402,1.252,.158,coal,0,a)
  }
  k.pop()
 }
}
// Grigoriev. Nine axes on Nikolskaya, four more in the high corner section
// along Skarzhinskaya. The lateral wing retains its lower cornice.
// Main sources: the Sharber-era bank card and the theatre's elevation photos.
function overdoor(k,x,y,arc,detail){
 const plaster=0xfff0cc
 k.box(x,y,.23,1.496,.136,.346,ivory)
 if(arc){
  for(let i=0;i<9;i++){
   const t=(i-4)*.243
   k.box(x+.967*sin(t),y-.245+.693*cos(t),.262,.236,.13,.348,plaster,-.738*t)
  }
 }else{
  for(const s of sides)k.box(x+s*.474,y+.195,.286,1.002,.137,.316,plaster,-s*.386)
 }
 for(const s of sides){
  k.box(x+s*.766,y-.329,.215,.116,.738,.315,plaster)
  k.part('w',x+s*.769,y-.229,.311,.219,.502,.257,ivory)
  k.box(x+s*.766,y+.018,.236,.276,.138,.395,white)
  if(detail){
   k.box(x+s*.311,y+.432,.311,.392,.113,.163,white,-s*.36)
   k.part('c',x+s*.383,y+.331,.42,.202,.171,.207,white,0,0,PI/2)
  }
 }
 if(detail){
  k.part('t',x,y+.293,.358,.638,.466,.264,ivory)
  k.part('c',x,y+.323,.483,.374,.09,.364,plaster,0,0,PI/2)
  k.part('c',x,y+.323,.531,.234,.058,.239,0xd6ac87,0,0,PI/2)
  k.box(x,y+.667,.169,.318,.212,.244,ivory)
  k.box(x,y+.811,.206,.486,.142,.432,white)
 }
}
function bankBay(k,x,pitch,i,high,rich,arc,detail,entry){
 const w=Math.min(1.54,pitch*.656)
 const glassTone=[0x213a43,0x405866,0x2d4149,0x395261][i%4]
 const lo=entry?.111:.831
 k.box(x,(lo+3.516)/2,.144,w+.208,3.636-lo,.159,umber)
 k.box(x,(lo+3.516)/2,.226,w,3.516-lo,.073,glassTone)
 k.box(x,3.031,.277,w,.073,.064,wood)
 k.box(x,(lo+3.516)/2,.292,.064,3.516-lo,.062,wood)
 if(entry){
  for(const s of sides){
   k.box(x+s*w/4,.551,.316,w*.446,.795,.13,umber)
   k.box(x+s*.103,1.246,.366,.043,.382,.072,gold)
  }
  k.box(x,.12,.476,w+.318,.212,.946,0xab9b88)
 }else{
  k.box(x,.803,.217,w+.3,.127,.361,ivory)
  k.box(x,1.094,.275,w-.124,.459,.018,i%2?0x8e4732:0xb38a5d)
  if(i%3===0)k.box(x,1.356,.295,w*.62,.257,.069,0xc9a474)
 }
 for(const s of sides){
  k.box(x+s*w*.517,2.104,.198,.102,2.961,.278,ivory)
  k.box(x+s*w*.509,3.601,.207,.19,.127,.355,white)
 }
 k.box(x,6.314,.145,1.233,2.895,.173,umber)
 k.box(x,6.305,.247,1.114,2.763,.066,glassTone)
 k.box(x,6.332,.303,.066,2.788,.054,wood)
 k.box(x,6.942,.302,1.149,.093,.081,wood)
 k.box(x,4.883,.247,1.536,.137,.447,white)
 if(!rich){
  k.box(x,7.867,.213,1.582,.128,.401,white)
  return
 }
 overdoor(k,x,7.835,arc,detail&&high)
 if(!high)return
 k.box(x,9.948,.137,1.273,1.537,.193,ivory)
 k.box(x,9.948,.259,1.056,1.379,.088,umber)
 k.box(x,9.948,.322,.931,1.251,.063,glassTone)
 k.box(x,9.945,.361,.057,1.271,.063,wood)
 k.box(x,10.775,.24,1.511,.157,.462,white)
 k.box(x,10.918,.247,1.62,.108,.532,ivory)
 k.box(x,9.169,.243,1.322,.126,.391,white)
}
function finial(k,x,y){
 k.box(x,y+.381,.092,.52,.756,.557,white)
 k.box(x,y+.802,.108,.734,.133,.673,ivory)
 k.part('w',x,y+1.123,.133,.626,.436,.587,ivory)
 k.egg(x,y+1.404,.135,.323,.307,.341,white)
 for(let s of sides)k.box(x+.249*s,y+1.354,.105,.106,.424,.235,white,-.593*s)
}
function attic(k,H){
 const pink=0xd88f72,iron=0x46525b
 for(let s of sides){
  k.box(s*5.856,H+.366,-.054,2.518,.706,.489,pink)
  k.box(s*5.856,H+.751,.014,2.681,.098,.526,white)
  for(const x of [3.224,4.728,7.062])finial(k,s*x,H)
  k.box(s*2.35,H+1.36,.349,2.431,.174,.548,ivory,-s*.571)
 }
 // Barrel roof with standing seams and a short iron crest above the centre.
 const p=(a,z)=>[3.543*sin(a),H+.347+4.466*cos(a),z]
 for(let j=0;j<20;j++){
  const t=(j-10)*PI/20,u=t+PI/20,a=p(t,0),b=p(u,0)
  k.box((a[0]+b[0])/2,(a[1]+b[1])/2,-2.436,.732,.138,6.018,iron,Math.atan2(b[1]-a[1],b[0]-a[0]))
  k.rod(p(t,.639),p(u,.639),.126,ivory,'b')
  k.rod(p(t,.606),p(t,-5.375),.068,0x29383b,'b')
 }
 for(const z of [-5.297,-.21])k.part('c',0,H+.387,z,7.059,.106,8.882,iron,0,0,PI/2)
 for(const s of sides){
  k.box(s*1.826,H+2.03,.389,3.587,.177,.546,white,-s*.452)
  k.box(s*1.369,H+2.019,.208,.998,1.107,.231,pink)
 }
 k.box(0,H+1.185,.173,4.214,2.245,.34,pink)
 k.box(0,H+.73,.156,5.749,1.25,.354,pink)
 k.box(0,H+2.335,.258,3.484,.167,.394,white)
 k.part('c',0,H+2.232,.189,1.156,.367,1.159,pink,0,0,PI/2)
 k.part('w',0,H+2.419,.393,.493,.703,.337,white)
 k.egg(0,H+2.92,.427,.394,.43,.392,ivory)
 k.box(0,H+4.911,-.857,1.651,.768,1.668,iron)
 k.box(0,H+5.23,-.857,2.188,.192,2.117,ivory)
 k.box(0,H+5.391,-.857,2.317,.123,2.276,coal)
 k.part('p',0,H+6.008,-.857,.154,1.381,.145,coal)
}
export function bankFront(k,year,long=false){
 const rich=year>=1912,W=long?Math.hypot(31,46):Math.hypot(14,10)
 const pink=rich?0xd88e77:0xdfb082,H=rich?12.2:9
 const parts=long?[[10.19,4,true],[14.57,6,false],[W-24.76,12,false]]:[[W,9,true]]
 let offset=-W/2
 for(const [w,n,tall] of parts){
  const high=rich&&tall,h=high?H:9,pitch=w/n
  k.push(offset+w/2,0,0)
  k.box(0,h/2,.006,w,h,.134,pink)
  for(const [y,b,d,c] of [[.33,.66,.427,0x997861],[3.75,.128,.342,white],[4.471,.198,.291,ivory],[4.681,.097,.424,white],[h-.52,.107,.308,ivory],[h-.246,.175,.479,white],[h,.163,.742,ivory],[h+.119,.068,.903,coal]]){
   k.box(0,y,.098,w+.052,b,d,c)
  }
  if(high)k.box(0,8.981,.149,w,.153,.253,ivory)
  for(let j=0;j<=n;j++){
   const x=(j-n/2)*pitch,atEnd=j===0||j===n
   const gap=pitch-Math.min(1.54,pitch*.656)-.125
   const f=x+(j===0?.254:j===n?-.254:0)
   for(let r=0;r<7;r++)k.box(f,.913+r*.425,.153,atEnd?gap*.685:gap,.344,.182,0xd5a186)
   if(high){
    k.box(f,10.031,.125,.129,2.307,.188,ivory)
    k.box(f,11.128,.182,.284,.246,.318,white)
   }
   k.box(f,h-.483,.254,.198,.378,.299,white)
   if(j===n)continue
   const arc=long?j===0||j===3||!high&&!tall:j%3===0||j===8||j===5
   bankBay(k,x+pitch/2,pitch,j,high,rich,arc,!long||tall,long?j===2||j===7:j===2||j===6)
  }
  for(const s of sides){
   const f=s*(w/2-.131)
   k.box(f,h/2,.138,.253,h-.11,.256,ivory)
   k.part('c',f,h/2,.339,.121,h-.261,.121,0x70635b)
   k.part('w',f,h-.521,.341,.302,.473,.299,0x564f45)
   k.rod([f,.289,.339],[f,.127,.589],.141,0x70635b)
  }
  if(high&&!long)attic(k,h)
  if(rich&&long&&tall){
   k.box(0,h+.317,-.012,w,.598,.495,pink)
   k.box(0,h+.798,.052,4.146,.552,.517,pink)
   k.box(0,h+1.047,.096,2.321,.247,.626,ivory)
   for(const s of sides)k.box(2.011*s,h+.723,.167,.39,.39,.577,white,PI/4)
  }
  if(rich&&long&&!tall&&n===12){
   // Further down Skarzhinskaya a dark projecting balcony and parapet
   // break the rhythm of the long lateral elevation on the bank card.
   const f=-w/2+pitch*1.637
   k.box(f,4.823,.893,pitch*2.412,.174,1.697,ivory)
   k.box(f,5.814,1.731,pitch*2.429,.084,.093,coal)
   for(let j=-15;j<=15;j++)k.box(f+j*.173,5.323,1.732,.042,.974,.044,coal)
   for(const s of sides){
    k.box(f+s*pitch*1.205,5.81,.928,.086,.084,1.661,coal)
    k.rod([f+s*pitch,4.773,1.618],[f+s*pitch,4.234,.384],.094,coal,'b')
    for(let i=1;i<=7;i++)k.box(f+s*pitch*1.205,5.317,.197+i*.192,.043,.983,.042,coal)
   }
   k.box(f,h+.354,.004,pitch*2.494,.773,.54,pink)
   for(let x of [-1,0,1])k.box(f+x*pitch*1.094,h+.544,.113,.371,1.14,.569,white)
  }
  if(rich&&long&&!tall&&n===6){
   for(const s of sides)k.box(s*2.425,h+.966,.073,5.197,.242,.663,white,-s*.306)
   k.box(0,h+.461,-.041,8.313,.934,.551,pink)
   k.box(0,h+1.078,-.041,4.32,.633,.551,pink)
   k.part('c',0,h+.695,.216,1.346,.281,1.346,ivory,0,0,PI/2)
  }
  k.pop()
  offset+=w
 }
}
export function grigoriev(k,year){
 k.push(-11,0,-340,-Math.atan2(10,14))
 if(year>=1912){
  // The main volume drops to two storeys after the fourth bay. The back
  // wall of the upper storey remains inside the courtyard outline.
  k.box(-.014,10.581,-5.067,17.146,3.187,10.101,0xd59377)
  k.box(-.014,12.167,-5.067,17.12,.134,10.103,0x586165)
  for(const s of sides)k.box(0,12.816,-5.038+s*2.423,16.98,.136,5.033,0x656969,0,0,s*.236)
  for(const x of [-6.766,5.722])k.box(x,13.417,-4.571,.716,1.447,.568,0x48464a)
 }
 bankFront(k,year)
 k.pop()
 k.push(11.5,0,-358,Math.atan2(46,31));bankFront(k,year,true);k.pop()
}
export function quay(k,path,wooden,greenery=false){
 for(let j=2;j<path.length;j+=2){
  let dx=path[j]-path[j-2],dz=path[j+1]-path[j-1],L=Math.hypot(dx,dz),ang=-Math.atan2(dz,dx)
  k.push(path[j-2],0,path[j-1],ang)
  k.box(L/2,.041,0,L,.132,3.16,wooden?0xbd8756:0xbaa68a)
  if(wooden){
   const n=Math.ceil(L/2.85)
   for(let i=0;i<n;i++){
    k.box(i*L/n,.108,0,.063,.009,3.162,umber)
    k.part('c',i*L/n,.124,1.28,.219,.93,.218,wood)
   }
   k.box(L/2,.488,1.276,L,.107,.125,umber)
   for(let y of [-.013,.152])k.box(L/2,y,1.452,L,.154,.142,wood)
  }
  if(greenery)for(let i=4;i<L;i+=14)tree(k,i,-3.671,6)
  k.pop()
 }
}
