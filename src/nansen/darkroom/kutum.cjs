// Regrade only the moving part of the original five-second Kutum clip.
// Registration was measured on the 962 x 956 video, against the 6d226 print.
const {execFileSync,spawn}=require('node:child_process')
const {once}=require('node:events')
const path=require('node:path')
const sharp=require('sharp')
const dir=path.resolve(__dirname,'../../../docs/nansen')
const width=1280,height=1272,w=962,h=956
const clip=execFileSync('ffmpeg',['-loglevel','error','-i',dir+'/kutum.mp4','-pix_fmt','gray','-f','rawvideo','-'],{maxBuffer:140e6})
if(clip.length!==121*w*h)throw Error('Unexpected dimensions or duration')
const sat=x=>Math.min(1,Math.max(0,x))
function ramp(a,b,x){const p=sat((x-a)/(b-a));return p*p*(3-2*p)}
const byte=x=>Math.round(Math.min(255,Math.max(0,x)))
const mix=(a,b,t)=>a+(b-a)*t
function sample(x,y,start){
 const i=x|0,j=y|0,p=start+i+j*w
 return mix(mix(clip[p],clip[p+1],x-i),mix(clip[p+w],clip[p+w+1],x-i),y-j)
}
// Tracks sampled every 15 frames. The hull changes heading independently of the oars.
const marks=[
 // bow, passenger head, oarlock, rower head, blade
 [218,697,189,654,166,787,102,742,300,815],
 [215,703,187,659,160,794,100,744,252,846],
 [213,710,185,664,156,801,94,750,234,839],
 [211,718,182,672,151,808,83,759,249,835],
 [207,725,179,679,146,815,72,768,265,823],
 [203,731,176,684,141,821,66,777,280,813],
 [199,736,170,690,135,828,61,780,282,846],
 [195,742,166,695,129,834,63,785,255,895],
 [189,746,162,700,123,840,56,788,213,895]
]
function coords(i){
 const k=Math.min(7,Math.floor(i/15))
 return marks[k].map((x,j)=>mix(x,marks[k+1][j],i/15-k))
}
async function render(){
 const print=sharp(dir+'/colour/226.webp')
 const photo=(a)=>print.clone().extract({left:Math.round(35*4*a),top:Math.round(36*4*a),
  width:Math.round(3793*(1-.065*a)),height:Math.round(3768*(1-.06*a))})
  .resize(width,height,{fit:'fill'}).removeAlpha().raw().toBuffer()
 const base=await photo(1)
 const encode=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',width+'x'+height,
  '-r','24','-i','-','-an','-c:v','libx264','-threads','3','-preset','medium','-crf','17',
  '-vf','scale=out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709',
  '-color_trc','bt709','-movflags','+faststart',dir+'/motion/226.mp4'],{stdio:['pipe','inherit','inherit']})
 const done=once(encode,'exit')
 // Push in on the print first. The resulting crop covers the clip to all four edges.
 for(let i=0;i<18;i++){
  const frame=await photo(ramp(0,18,i))
  if(!encode.stdin.write(frame))await once(encode.stdin,'drain')
 }
 for(let i=0;i<121;i++){
  const frame=Buffer.from(base),[bx,by,px,py,ox,oy,hx,hy,tx,ty]=coords(i)
  for(let j=Math.round(height*.53);j<height;j++){
   const Y=(j+.5)*h/height,y=Math.min(Y,954.9)
   const top=ramp(520,639,Y)
   for(let a=0;a<width*.47;a++){
    const X=(a+.5)*w/width,x=X
    const mask=top*ramp(408,326,X)*ramp(441,367,X+Math.max(0,648-Y)*.52)*ramp(-1,6,i)
    if(!mask)continue
    const l=sample(x,y,i*w*h)
    const dy=y-py
    const back=ramp(68,180,dy)
    const bottom=oy+12+(ox-x)*.25
    const left=mix(bx-82,bx-214,back)+9
    const right=bx+3-Math.max(0,dy-78)**1.4*.18
    const inHull=ramp(left-2,left+8,x)*ramp(right+4,right-5,x)*ramp(40,59,dy)*ramp(bottom+2,bottom-17,y)
    const cargo=ramp(1,.67,((x-bx+60)/39)**2+((dy-65)/20)**2)*ramp(180,203,l)
    const skin=ramp(11,4,Math.hypot(x-hx,y-hy))
    const shirt=ramp(25,12,Math.hypot((x-hx)*1.1,(y-hy-32)*.76))
    const passenger=ramp(26,17,Math.hypot(x-px-5,(y-py-27)*.68))*ramp(190,132,l)
    const blade=ramp(6,1,Math.abs(y-oy-(x-ox)*(ty-oy)/(tx-ox)))*ramp(ox-10,ox+14,x)*ramp(tx+8,tx-7,x)
    const boat=Math.max(inHull,skin,shirt,passenger,cargo,blade*ramp(142,80,l))
    const near=ramp(560,890,Y)
    let light=l+(.000018*(l-127)**3)-17-10*near
    light+=3*ramp(177,215,l)*near
    light=Math.max(10,Math.min(248,light))
    const warmth=ramp(23,131,light)*(1-.5*ramp(190,249,light))
    let red=mix(-15-5*near,10,boat),blue=mix(4,-11,boat)
    red=mix(mix(mix(red,-7,passenger),2,shirt),25,skin)
    blue=mix(mix(mix(blue,12,passenger),-3,shirt),-16,skin)
    red=red*warmth-4*(1-warmth);blue=blue*warmth+3*(1-warmth)
    const green=-(red*.2126+blue*.0722)/.7152
    const idx=3*(j*width+a)
    frame[idx]=byte(mix(base[idx],light+red,mask))
    frame[idx+1]=byte(mix(base[idx+1],light+green,mask))
    frame[idx+2]=byte(mix(base[idx+2],light+blue,mask))
   }
  }
  if(!encode.stdin.write(frame))await once(encode.stdin,'drain')
 }
 encode.stdin.end()
 if((await done)[0]!==0)throw Error('Could not encode the colour clip')
}
render()
