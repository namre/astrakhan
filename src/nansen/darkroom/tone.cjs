const sharp=require('sharp'),fs=require('fs'),buildPalette=require('./palette.cjs');
const {resolve}=require('node:path')
const dst=resolve(__dirname,'../../../docs/nansen')
const dir=dst+'/scans/'
const out=resolve(process.env.OUT || 'prints')
sharp.concurrency(1)
for(const path of [out+'/full',out+'/trial',dst+'/colour',dst+'/small'])fs.mkdirSync(path,{recursive:true})
const cw=(v,min=0,max=1)=>v<min?min:v>max?max:v
const ramp=(a,b,t)=>{t=cw((t-a)/(b-a));return t*t*(3-2*t)}
function band(src,w,h,r){
 // separable, symmetric lowpass at the source coordinates
 let a=new Float32Array(w*h),b=new Float32Array(w*h);
 for(let y=0;y<h;y++){
  let s=0,j=y*w;
  for(let x=-r;x<=r;x++)s+=src[j+Math.max(0,x)]
  for(let x=0;x<w;x++){
   a[j+x]=s/(2*r+1)
   s+=src[j+Math.min(w-1,x+r+1)]-src[j+Math.max(0,x-r)]
  }
 }
 for(let x=0;x<w;x++){
  let s=0;
  for(let y=-r;y<=r;y++)s+=a[Math.max(0,y)*w+x]
  for(let y=0;y<h;y++){
   b[y*w+x]=s/(2*r+1)
   s+=a[Math.min(h-1,y+r+1)*w+x]-a[Math.max(0,y-r)*w+x]
  }
 }
 return b
}
async function run(n,full=false){
 let orig=sharp(dir+n+'.jpg')
 if(!full)orig=orig.resize(1650)
 const {data:rgb,info:{width:w,height:h}}=await orig.removeAlpha().raw().toBuffer({resolveWithObject:true})
 const N=w*h,photo=new Float32Array(N)
 const study=n===225||n===226
 const m=1650,mask=await (study?buildPalette:require('./masks.cjs'))(n,m),mh=mask.length/3/m
 for(let j=0;j<N;j++)photo[j]=rgb[j*3]*.23+rgb[j*3+1]*.67+rgb[j*3+2]*.10
 let s=band(photo,w,h,Math.max(1,Math.round(w/1680))),m1=band(photo,w,h,Math.round(w/265)),m2=band(photo,w,h,Math.round(w/48)),m3=band(m2,w,h,Math.round(w/77))
 // Restrained suppression of emulsion dirt in open sky and water only.
 let mid=band(m1,w,h,Math.round(w/123))
 const rgb2=Buffer.alloc(3*N),bw=Buffer.alloc(N)
 let maxErr=0,totalErr=0
 const knot=!study?require('./profiles.cjs')(n):n===226?[[0,9],[20,12],[32,19],[58,39],[87,62],[116,91],[143,119],[170,153],[190,186],[204,220],[213,243],[221,250],[250,254]]:[[0,9],[28,14],[45,22],[69,43],[92,65],[124,94],[152,132],[170,164],[187,198],[199,227],[211,248],[225,252],[255,254]]
 let lut=[]
 for(let k=0;k<2560;k++){let v=k*.1,i=1;while(i<knot.length-1&&v>knot[i][0])i++;let [x,y]=knot[i-1],[a,b]=knot[i];lut.push(y+(v-x)*(b-y)/(a-x))}
 for(let y=0;y<h;y++){
  let v=y/h,Y=v*820,py=v*(mh-1),ay=py|0,fy=py-ay;
  for(let x=0;x<w;x++){
   let f=x/w,j=y*w+x,p=f*(m-1),b=p|0,fx=p-b,i=3*(ay*m+b),i2=i+3*m
   const c=k=>((1-fx)*mask[i+k]+fx*mask[i+k+3])*(1-fy)+fy*((1-fx)*mask[i2+k]+fx*mask[i2+k+3])
   const red=c(0)-128,blue=c(1)-128,area=c(2),sky=ramp(165,243,area),water=ramp(50,130,area)*(1-sky);
   let a=photo[j],u=s[j],q=m1[j],z=m3[j];
   let val=!study?a:n===226?(a+(1-f)**2*(16-6*ramp(470,780,Y))*ramp(22,180,a)-8*f*ramp(170,212,a)):(a+13*(1-f)**2*ramp(360,780,Y)*ramp(42,160,a));
   let base=lut[cw(Math.round(val*10),0,2559)]
   const hazy=n===226?ramp(85,270,Y)*(1-ramp(320,530,Y))*(.8+.65*f):ramp(110,265,Y)*(1-ramp(420,535,Y))
   const contrast=(.21+.48*ramp(50,170,z)+.58*hazy)*(.45+.55*ramp(1.3,9,Math.abs(q-z)))
   let detail=.56*(u-q)+.72*(q-z)
   let correction=contrast*detail
   correction=cw(correction,-17,16)
   let t=base+correction-(a-u)*(.46+.49*(1-ramp(145,295,Y)))
   if(!study){
     const calm=1-ramp(3,17,Math.abs(q-z))
     const flat=sky*calm
     const detailGain=cw((u-q)*.42+(q-z)*.39,-15,15)
     t=base+detailGain-(a-u)*(.56+.49*flat)
     // The east gate has a veil of light on the right side of the print.
     if(n===224)t-=23*f*f*ramp(103,191,z)*(1-ramp(193,213,z))
     if(n===237)t+=4*(1-ramp(18,77,z))
     t-=flat*.6*cw(a-mid[j],-20,20)
   }else if(n===226){
     t-=hazy*ramp(50,133,z)*ramp(215,166,z)*23
     t-=22*(1-ramp(0,278,Y));
     t-=21*ramp(302,410,Y)*ramp(113,200,z)*(1-ramp(520,730,Y))
   }else{
     t-=hazy*ramp(50,150,z)*ramp(205,145,z)*10
     t+=6*ramp(110,185,z)*(1-ramp(180,340,Y));t-=6*ramp(465,760,Y)
   }
   const X=f*825
   let dustHold=0,light=0,skyTone=0
   function spot(cx,cy,dx,dy){return ramp(1,.32,((X-cx)/dx)**2+((Y-cy)/dy)**2)}
   if(n===226){
     skyTone = ramp(225-42*f,193-42*f,Y)
     dustHold=Math.max(skyTone*.50,ramp(232-25*f,162-25*f,Y)*.4,spot(690,197,36,21),spot(187,218,40,28),spot(732,236,9,6),spot(166,242,14,8))
     light=Math.max(spot(244,497,62,88),spot(226,541,32,28),spot(29,455,65,41))*ramp(189,220,X)+spot(126,481,101,67)*.32
   }else if(n===225){
     skyTone=Math.min(ramp(234,197,Y),ramp(231,262,X),ramp(585,493,X),1-spot(398,206,27,73))
     const left=ramp(338,239,Y)*ramp(173,94,X)*ramp(1,28,Y-X*1.25)
     dustHold=Math.max(.26*skyTone,.26*left,spot(134,171,9,8),spot(51,332,22,32),spot(302,170,22,8),spot(494,122,10,10),spot(383,636,16,12))
   }
   const blemish=dustHold*.76+cw(light)*.44
   if(blemish>.001){
     const delta=a-mid[j]
     t-=blemish*(cw(delta,-23,23)*(n===226?1.93:1.84) + (u-q)*.22 + .26*(q-z))
   }
   t=cw(Math.round(t),7,250);bw[j]=t
   let mix=(.40+.60*ramp(4,115,t))*(1-.57*ramp(190,253,t))*(1+sky*.25+water*.17)
   let R=mix*red,B=mix*blue;
   if(n===225){
      const head=spot(257,428,14,13);R+=head*(13-R);B+=head*(-12-B);R*=1-.34*sky;B*=1-.31*sky
      if(Y>392&&Y<486&&X>230&&X<285){R+=spot(259,428,12,16)*4; B-=spot(259,428,12,16)*2}
   } if(n===226){R*=1-.46*water;B*=1-.81*water;R*=1-.23*sky;B*=1-.23*sky}
   const cool=3.3*(1-ramp(22,126,t))+.3
   R+=-cool*.55;B+=cool
   let G=-(.2126*R+.0722*B)/.7152
   let k=Math.min(1,(255-t)/Math.max(R,G,B,.01),t/Math.max(-R,-G,-B,.01));
   let r=Math.round(t+k*R),g=Math.round(t+k*G),bb=Math.round(t+k*B)
   rgb2[3*j]=r;rgb2[3*j+1]=g;rgb2[3*j+2]=bb
   const e=Math.abs(.2126*r+.7152*g+.0722*bb-t)
   maxErr=Math.max(maxErr,e);totalErr+=e
  }
 }
 console.log(n,[w,h],maxErr,totalErr/N)
 if(maxErr>.500001)throw Error('Tone drift on '+n)
 const colour=sharp(rgb2,{raw:{width:w,height:h,channels:3}})
 await colour.clone().resize(640).jpeg({quality:94}).toFile(out+'/trial/'+n+'.jpg')
 if(!full)return
 await colour.png({compressionLevel:2}).toFile(out+'/full/'+n+'-color.png')
 await sharp(bw,{raw:{width:w,height:h,channels:1}}).toColourspace('b-w')
   .png({compressionLevel:2}).toFile(out+'/full/'+n+'-mono.png')
}
async function web(n){
 const master=sharp(out+'/full/'+n+'-color.png')
 await master.clone().resize(1520).webp({quality:88,smartSubsample:true}).toFile(dst+'/small/'+n+'.webp')
 await master.clone().webp({quality:87,smartSubsample:true}).toFile(dst+'/colour/'+n+'.webp')
}
;(async()=>{
 const full=process.argv.includes('--full')
 const files=process.argv.slice(2).map(Number).filter(Boolean)
 for(const n of files.length?files:require('../guide.json').map(row=>row.n)){
   if(!process.argv.includes('--web'))await run(n,full)
   if(full||process.argv.includes('--web'))await web(n)
 }
})()
