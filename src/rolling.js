// Local frame in metres: x forwards, z to the boarding side, rail head at y=0.
import {PI,cos,sin,wheel} from './figures'
export const contact=5.22
const side=[-1,1],white=0xf5ebce,red=0xb43225,steel=0x343b40,black=0x20282c,glass=0x274551,blue=0x418ab1
export const kinds={
 graz:   [8.04,2.04,1,1.421],
 early:  [8.77,2.085,1,1.54],
 xm:     [10.26,2.18,1,1.55,10.96],
 ktm1:   [9.71,2.53,1.524,1.70,10.35],
 ktm2:   [9.76,2.55,1.524,1.70,10.42],
 ural:   [15.05,2.55,1.524,3.75],
 '605':  [15.094,2.55,1.524,3.75],
 '605a': [15.094,2.55,1.524,3.75],
 '608k': [15.21,2.622,1.524,3.675],
 '608km':[15.21,2.50,1.524,3.675]
}
export const typeAt=y=>y<=1900?'graz':y<=1928?'early':y<1960?'xm':y<1963?'ktm2':y<1970?'ktm1':y<1972?'ural':y<1990?'605':y<1993?'605a':y<2000?'608k':y<2005?'608km':'605a'
const digits=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001001010010','111101111101111','111101111001111']
export function stencil(k,t,x,y,z,yaw,size,c){
 if(!t)return
 k.push(x,y,z,yaw,size/5)
 const text=String(t)
 for(let i=0;i<text.length;i++){
  const pattern=digits[text[i]]||'010101111101101'
  for(let j=0;j<15;j++)if(pattern[j]==='1')k.box((i-(text.length-1)/2)*4+j%3-1,2-Math.floor(j/3),0,1.014,1.014,.13,c)
 }
 k.pop()
}
function pane(k,x,y,z,w,h,trim,s,person,top=true){
 k.part('r',x,y,z,w+.096,h+.115,.06,trim)
 k.box(x,y,z+s*.038,w,h,.031,glass)
 if(top)k.box(x,y+h*.244,z+s*.067,w,.035,.038,trim)
 if(person){
  const u=x+w*.113*sin(x*5+s)
  k.egg(u,y-.108,z+s*.064,.197,.245,.054,0xab8063)
  k.egg(u-.012,y-.012,z+s*.072,.201,.106,.049,0x443329)
  k.box(u,y-.309,z+s*.065,.357,.167,.043,x>0?0x3c4749:0x454954)
 }
}
function lamp(k,x,y,z,s,r,lit=true){
 k.part('c',x,y,z,r,.092,r,steel,PI/2)
 k.part('lit',x+s*.052,y,z,.025,r*.76,r*.76,lit?0xffebb2:0xb53821)
}
function trucks(k,key,d,turn,detail){
 let [l,w,g,b]=kinds[key]
 const long=b>3,r=long?.355:.377
 k.shade(0,0,l+.24,w+.37)
 k.box(0,.614,0,l-.43,.237,w-.306,steel)
 for(const a of side){
  k.push(b*a,0,0,turn?.[a>0?1:0]||0)
  for(const s of side){
   for(const u of long?[-.97,.97]:[0]){
    wheel(k,u,r,g*.5*s,r,d/r)
    k.box(u,.323,s*(g*.5+.173),.315,.17,.106,black)
   }
   k.box(0,.457,s*(g*.5+.162),long?2.667:1.074,.167,.13,steel)
   if(detail){
    k.box(0,.553,s*(g*.5+.19),long?2.146:1.116,.048,.077,0x959392)
    for(let i=-1;i<=1;i++)k.part('c',i*.143,.341,s*(g*.5+.157),.115,.226,.115,0x53504c)
   }
  }
  k.pop()
 }
}
function pickup(k,bow,x,y,detail){
 const rust=0x80362c
 k.box(x,y+.045,0,1.472,.105,1.24,steel)
 for(let s of side){
  for(let a of side){
   k.part('c',x+a*.569,y+.162,s*.474,.181,.17,.18,0x754b3a)
   if(detail)k.part('c',x+a*.569,y+.176,s*.474,.221,.042,.22,0x4c3733)
  }
  if(bow){
   k.rod([x+.517,y+.197,s*.501],[x-1.6,contact-.17,s*.722],.047,black)
   k.rod([x-1.6,contact-.17,s*.722],[x-1.71,contact-.021,s*.592],.052,steel)
  }else{
   for(let a of side){
    k.rod([x+.227*a,y+.172,s*.51],[x+a*1.231,4.195,s*.457],.071,rust)
    k.rod([x+a*1.231,4.195,s*.457],[x,contact-.154,s*.435],.052,black)
    k.part('c',x+a*1.231,4.195,s*.457,.139,.138,.139,steel,0,0,PI/2)
   }
   k.rod([x,contact-.155,s*.435],[x,contact-.026,s*.68],.049,black)
   k.rod([x,contact-.026,s*.68],[x,contact-.173,s*.942],.049,black)
  }
 }
 if(!bow)k.box(x,contact-.026,0,.142,.052,1.42,black)
 else k.box(x-1.71,contact-.021,0,.062,.042,1.214,steel)
}
// Rounded vestibules on Х and КТМ-1, the less rounded КТМ-2 has larger windows.
function twinCar(k,key,c,detail){
 const [length,w]=kinds[key],xcar=key==='xm',first=key==='ktm1',end=length/2,sz=w/2
 const paint=c.paint||(xcar?0x884331:first?0xad352b:0xaf2823)
 const roof=xcar?0x817767:first?white:0xb9b4a1,h=first?2.734:2.857
 const cut=xcar?.499:first?.589:.263
 k.box(0,1.232,0,length-2*cut,1.161,w,paint)
 k.box(0,2.281,0,length-2*cut,1.011,w,white)
 k.part('r',0,h+.101,0,length-cut,.318,w+.035,roof)
 k.part('r',0,h+.237,0,length-1.184,.157,w-.32,roof)
 if(xcar)k.box(0,3.169,0,6.148,.184,1.144,0x807263)
 for(let s of side){
  k.box(0,1.759,sz*s,length-2*cut,.091,.053,white)
  k.box(0,.83,sz*s,length-2*cut,.092,.057,xcar?0xc2a975:white)
  const count=xcar?6:first?6:5,step=(length-4.522)/count
  for(let i=0;i<count;i++){
   const x=(i-(count-1)/2)*step
   pane(k,x,2.277,s*sz,step-.183,first?.714:.827,xcar?0x66442b:steel,s,detail&&i%3===0,!xcar)
  }
  for(const a of side){
   const door=a*(end-1.467)
   if(xcar||s>0){
    k.box(door,1.588,s*sz,1.271,2.313,.117,steel)
    const n=xcar?2:4
    for(let i=0;i<n;i++){
     const x=door+(i-(n-1)/2)*(1.215/n)
     k.box(x,1.635,s*(sz+.064),1.215/n-.022,2.17,.064,xcar?0x996c42:white)
     k.box(x,2.113,s*(sz+.115),1.215/n-.087,first?.875:.963,.052,glass)
     k.box(x,1.141,s*(sz+.115),1.215/n-.086,.715,.056,paint)
    }
    k.box(door,.437,s*sz,1.322,.097,.322,black)
   }else pane(k,door,2.262,s*sz,1.084,.794,steel,s,detail)
  }
  // Faceted curved front with three panes, recessed marker lights and bumper.
  for(let j=-1;j<=1;j++){
   const tilt=j*(xcar?.518:first?.562:.304)
   const part=j===0?.406*w:.336*w
   k.push(s*(end-(j===0?.045:cut*.502)),0,j*w*.354,s>0?PI/2-tilt:-PI/2+tilt)
   k.box(0,1.241,-.141,part,1.106,.356,paint)
   k.box(0,2.254,-.119,part,1.006,.327,white)
   k.box(0,2.261,.059,part-.082,.809,.073,glass)
   k.box(0,1.749,.082,part+.012,.075,.069,white)
   k.part('r',0,h+.071,-.145,part+.131,.332,.534,roof)
   k.box(0,.721,.052,part,.122,.141,steel)
   k.pop()
  }
  k.box(s*(end-.475),1.232,0,.747,1.187,w*.784,paint)
  k.box(s*(end-.52),2.272,0,.709,1.031,w*.762,white)
  k.box(s*(end+.275),.429,0,.526,.161,.219,steel)
  if(s>0&&!c.trailer)lamp(k,end+.04,1.176,0,s,.286)
  else for(let a of side)lamp(k,s*(end-.134),1.345,.65*a,s,.153,false)
  if(detail){
   stencil(k,c.trailer?c.trailerNumber:c.number,s*(end+.061),1.528,0,s*PI/2,.207,white)
   stencil(k,c.trailer?c.trailerNumber:c.number,0,1.243,s*(sz+.035),s>0?0:PI,.263,white)
   if(c.route){
    k.box(s*(end+.041),2.592,0,.084,.257,.584,white)
    stencil(k,c.route,s*(end+.096),2.592,0,s*PI/2,.186,black)
   }
  }
 }
 if(!c.trailer)pickup(k,true,xcar?.226:1.224,xcar?3.248:h+.271,detail)
}
function fourAxle(k,key,c,detail){
 const [length,w]=kinds[key],e=length/2,sz=w/2,ural=key==='ural',newer=key.startsWith('608'),km=key==='608km'
 const paint=c.paint||(km?blue:red),cream=km?0xfaf4dd:0xf1e8cd
 const base=newer||ural?cream:paint
 const skirt=km?0x778484:key==='605a'?0xd9d3be:cream
 const doorPos=newer?[6.286,1.907,-2.523,-6.481]:[5.267,0,-6.43]
 k.part('r',0,1.301,0,length-.15,1.331,w,base)
 k.box(0,2.358,0,length-.236,1.164,w-.102,newer?black:cream)
 k.part('r',0,3.012,0,length-.162,.23,w-.028,0xcac9be)
 k.box(-.665,3.138,0,7.362,.221,1.504,0x8e918c)
 for(let i=0;i<5;i++)k.box(-3.921+i*1.397,3.261,0,.412,.066,1.326,steel)
 for(let s of side){
  k.box(0,.727,s*sz,length-.272,.223,.052,skirt)
  k.box(0,1.76,s*sz,length-.316,.088,.034,cream)
  if(!newer&&!ural){
   for(let j=0;j<9;j++)k.box(0,.913+j*.091,s*(sz+.011),length-.268,.035,.029,paint)
  }else{
   k.box(0,km?1.329:1.442,sz*s,length-.252,km?.43:ural?.678:.48,.054,paint)
   k.box(0,.751,sz*s,length-.226,.112,.071,km?0x626765:paint)
  }
  const slots=s===-1?[]:doorPos.map((x,j)=>[x,newer?(j===0||j===3?.864:1.42):1.273]).reverse()
  let prev=-e+.244
  for(let [x,wid] of [...slots,[e-.211,0]]){
   const width=x-wid/2-prev,n=Math.max(0,Math.round(width/(newer?1.482:1.346)))
   for(let i=0;i<n;i++){
    let u=prev+(i+.5)*width/n
    pane(k,u,2.366,s*(sz-.014),width/n-.172,.935,black,s,detail&&Math.abs(u)<5.35&&i%2===0)
   }
   prev=x+wid/2
   if(!wid)continue
   const frame=km?cream:paint
   k.box(x,1.745,sz+.04,wid+.057,2.408,.118,black)
   const leaves=newer&&wid>1?2:1
   for(let l=0;l<leaves;l++){
    let tx=x+wid*((l+.5)/leaves-.5)
    k.box(tx,1.749,sz+.117,wid/leaves-.044,2.351,.079,frame)
    k.box(tx,2.214,sz+.177,wid/leaves-.176,1.16,.055,glass)
    if(newer)k.box(tx,1.281,sz+.176,wid/leaves-.04,.392,.052,paint)
    if(detail)k.box(tx,1.583,sz+.21,wid/leaves-.106,.034,.023,steel)
   }
   k.box(x,.541,sz+.029,wid+.07,.096,.264,steel)
   if(!newer)k.box(x-.312,2.954,sz+.099,1.963,.094,.102,steel)
  }
  // Windscreen and cab. The 608 family has an almost flat wraparound glass panel.
  k.box(s*(e-.097),2.263,0,.156,1.358,w-.178,black)
  for(let a of side){
   k.box(s*e,2.294,a*w*.207,.047,newer?1.177:1.061,w*.403,glass)
   if(s>0)k.rod([e+.048,1.807,a*.78],[e+.048,2.367,a*.296],.036,black)
   k.box(s*(e-.076),1.345,a*(sz-.244),.126,1.267,.478,base,0,-s*a*(km?.456:.194))
   lamp(k,s*(e+.016),1.152,a*(newer?.646:.847),s,.261,s>0)
   if(detail){
    lamp(k,s*(e+.02),1.409,a*.884,s,.128,false)
    if(s>0){
     k.rod([e-.114,2.67,a*sz],[e+.204,2.521,a*(sz+.256)],.045,black)
     k.box(e+.205,2.396,a*(sz+.253),.119,.292,.178,black)
    }
   }
  }
  k.box(s*(e-.009),1.182,0,.115,.98,w-.429,base)
  k.box(s*(e+.03),.802,0,.162,.183,w-.168,newer?black:skirt)
  k.box(s*(e+.149),.502,0,.376,.143,.257,steel)
  k.box(s*(e+.049),2.794,0,.068,.282,newer?1.247:.733,cream)
  if(detail){
   stencil(k,c.route,s*(e+.091),2.793,0,s*PI/2,.216,black)
   stencil(k,c.number,s*(e+.061),1.383,0,s*PI/2,.297,newer||ural?black:white)
   stencil(k,c.number,-3.39,1.349,s*(sz+.047),s>0?0:PI,.187,newer?white:cream)
  }
 }
 pickup(k,false,4.044,3.107,detail)
}
export function carShell(k,key,d,detail,c={}){
 trucks(k,key,d,c.turn,detail)
 if(kinds[key][4])twinCar(k,key,c,detail)
 else fourAxle(k,key,c,detail)
}
