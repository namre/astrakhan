import * as T from 'three'
import {Kit,hash,PI,TAU,sin,cos} from './figures'
export const ivory=0xf5dfb3,white=0xfff1d3,sand=0xcf9e6d,wood=0x87512d,umber=0x53392b,coal=0x283238,glass=0x315161,green=0x287067,red=0xb44b31,gold=0xe6a43d
export const sides=[-1,1]
const plaster=[0xeabb83,0xf6d8a1,0xe6c79c,0xbe7860,0xffe6c6,0xc3b89c,0xd39865]
export function words(scene,text,x,y,z,width,height,fg='#fff1c7',bg='#264438',angle=0){
 const canvas=document.createElement('canvas');canvas.width=960;canvas.height=160
 const g=canvas.getContext('2d')
 g.fillStyle=bg;g.fillRect(0,0,960,160);g.strokeStyle=fg;g.lineWidth=4;g.strokeRect(9,9,942,142)
 g.font='bold 92px Georgia, serif';g.fillStyle=fg;g.textAlign='center';g.fillText(text,480,112,872)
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
// The Grigoryev house. Both exposed façades are fixed to the two exterior
// segments of the original parcel. The courtyard is in the base extrusion.
export function bankFront(k,year,long=false){
 const rich=year>=1912, bays=long?19:6, width=long?Math.hypot(31,46):Math.hypot(14,10)
 const step=width/bays, peach=rich?0xd88b72:0xe7b685, H=rich?12.2:9
 k.box(0,H/2,-.08,width,H,.22,peach)
 for(let [h,d,w,c] of [[.34,.68,.45,0xaa795d],[1.018,.13,.36,ivory],[3.913,.19,.45,white],[4.22,.34,.315,ivory],[4.53,.092,.372,white],[H-.306,.25,.41,white],[H,.237,.74,ivory],[H+.141,.102,.85,umber]]){
  k.box(0,h,.051,width+.052,d,w,c)
 }
 for(let n=0;n<bays;n++){
  let u=(n-(bays-1)/2)*step
  const entry=n===2||long&&n===10
  k.box(u,entry?1.71:2.041,.094,1.867,entry?3.36:2.583,.142,umber)
  k.box(u,entry?1.71:2.041,.176,1.667,entry?3.25:2.427,.077,glass)
  k.box(u,2.92,.225,1.71,.083,.085,umber)
  k.box(u,1.962,.231,.081,entry?3.42:2.393,.078,umber)
  for(let a of sides){
   k.box(u+a*.966,2,.189,.204,3.529,.31,ivory)
   for(let j=0;j<7;j++)k.box(u+a*1.192,.611+.474*j,.156,.334,.387,.294,white)
   k.box(u+a*.96,3.48,.189,.407,.266,.422,white)
  }
  k.box(u,6.357,.091,1.351,2.81,.177,umber)
  k.box(u,6.36,.208,1.211,2.699,.095,glass)
  k.box(u,6.391,.257,.054,2.731,.076,umber)
  k.box(u,7.021,.272,1.254,.065,.086,umber)
  k.box(u,4.955,.242,2.013,.149,.498,white)
  if(!rich)continue
  k.box(u,10.336,.16,1.178,1.132,.263,white)
  k.box(u,10.346,.338,.945,.934,.096,glass)
  k.box(u,10.346,.398,.049,.907,.058,umber)
  k.box(u,11.106,.259,1.733,.174,.516,ivory)
  k.box(u,7.861,.257,1.766,.167,.437,white)
  for(let a of sides){
   k.box(u+a*.874,6.192,.203,.266,2.294,.408,white)
   k.box(u+a*.849,7.38,.249,.511,.327,.554,ivory)
   k.box(u+a*.88,5.066,.244,.398,.4,.512,ivory)
   k.box(u+a*.484,8.341,.331,1.119,.154,.447,white,-a*.335)
   k.part('c',u+a*.337,8.557,.431,.442,.24,.442,ivory,0,0,PI/2)
   k.box(u+a*1.294,9.2,.083,.11,4.781,.192,ivory)
  }
  k.part('t',u,8.103,.302,.572,.522,.528,white)
  k.egg(u,8.672,.49,.603,.676,.327,ivory)
  k.box(u,9.21,.144,1.556,.31,.224,white)
  k.box(u,11.652,.168,.258,.389,.492,white)
 }
 if(!rich)return
 let C=long?-width*.256:0
 k.box(0,H+.429,.017,width,.545,.34,peach)
 for(let i=-1;i<=1;i++)k.box(C,H+.95-.307*Math.abs(i),.11,5+2*Math.abs(i),1.41,.492,peach)
 for(let a of sides){
  k.box(C+a*2.938,H+1.27,.137,1.979,.182,.633,white,-a*.371)
  for(let u of [C+a*3.993,a*(width/2-.41)]){
   k.box(u,H+.806,.032,.765,1.197,.644,white)
   k.part('w',u,H+1.646,.021,.712,.632,.618,ivory)
   k.egg(u,H+2.084,.033,.448,.391,.487,ivory)
  }
 }
 // Shallow rounded attic over the principal bay as seen from Nikolskaya.
 for(let i=0;i<24;i++){
  let a=i*PI/24
  k.rod([C+3.99*cos(a),12.93+2.842*sin(a),-2.33],[C+3.99*cos(a+PI/24),12.93+2.842*sin(a+PI/24),-2.33],.143,0x504f53)
 }
 k.egg(C,12.472,-2.603,8.058,6.412,5.19,0x435460)
 k.box(C,13.823,.144,5.076,.226,.724,ivory)
 k.part('c',C,14.03,0,1.37,.433,1.374,peach,0,0,PI/2)
 k.part('t',C,14.314,.287,.607,.876,.432,ivory)
}
export function grigoriev(k,year){
 k.push(-11,0,-340,-Math.atan2(10,14));bankFront(k,year);k.pop()
 k.push(11.5,0,-358,Math.atan2(46,31));bankFront(k,year,true);k.pop()
}
export function quarter(k,year){
 if(year>=1838&&year<=1912){
  // Western edge of the square. The main frontage faces east.
  k.push(335,0,-19,PI/2,1.9)
  house(k,0,0,0,13,'library',1)
  house(k,22.074,0,0,6,'arcade',4)
  house(k,-21.666,0,0,6,'plain',2)
  k.pop()
  for(let i=-3;i<=3;i++)for(let side of sides)tree(k,391+side*17,-16+i*10.74,year>=1864?6:3.2)
  for(let x of [366,417])k.box(x,.361,-16,.171,.72,79,umber)
 }
 if(year>=1900)grigoriev(k,year)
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
