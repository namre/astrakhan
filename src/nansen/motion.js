// Study-print coordinates, 640 px across. Only the marked parts of the
// photograph can move. The sky, horizon, architecture and faces stay fixed.
const sceneMasks={
 224:[714,
  ['leaves','M6 500L17 477 41 459 84 463 92 475 61 482 58 500 32 509Z M90 469L129 465 115 483 98 484Z']],
 225:[637,
  ['leaves','M316 250L339 226 364 202 403 194 426 208 391 261 392 354 369 352 356 336 341 355 308 336 318 310 309 297 325 266Z M20 330L32 298 49 282 72 283 66 317 39 327Z'],
  ['cloth','M477 329L506 311 505 339Z M392 309L428 296 419 312 391 323Z']],
 226:[636,
  ['river','M1 334L117 302 145 284 168 282 182 246 208 248 228 302 290 347 283 403 170 454 152 419 61 486 0 502Z M217 446L310 416 328 457 357 479 338 510 369 559 461 636 158 636 195 563 234 555Z']],
 227:[626,
  ['shade','M276 304Q381 206 510 305L498 310 455 306 435 323 413 331 386 323 354 318 305 315Z'],
  ['cloth','M381 233Q400 212 439 232L422 258 415 259Z'],
  ['cloth','M5 338L32 327 51 391 45 434 61 487 1 492Z M96 311L137 301 149 369 169 422 112 440Z']],
 228:[634,
  ['leaves','M370 129L426 109 445 99 485 115 525 91 530 119 591 86 625 107 611 147 573 155 462 148 384 152Z M181 141L239 145 275 125 344 134 358 149 204 154Z'],
  ['river','M266 175L339 174 346 208 362 208 363 175 384 175 387 195 403 195 405 177 495 180 510 215 640 218 640 293 532 265 520 254 518 222 487 221 482 256 271 215Z M210 175L238 174 244 198 216 196Z']],
 230:[636,
  ['wet','M0 356L33 367 62 427 84 459 8 514 0 513Z M66 434L116 521 197 480 259 465 277 495 261 527 245 572 250 626 102 636Z M392 487L441 439 485 454 554 579 577 635 386 636Z'],
  ['glint','M138 438Q227 375 323 361L282 385 175 444Z M292 448Q322 363 431 356L438 363Q369 372 295 459Z M360 188L419 187 422 219 373 218Z M242 192H288L281 243 253 242Z']],
 231:[634,
  ['wet','M312 453L365 400 401 411 424 391 502 384 493 559 263 620 261 594 330 552Z M102 561L230 535 249 592 115 627Z'],
  ['glint','M145 427Q186 374 266 370L327 356 212 418Z M30 526L99 456 194 445 204 482 139 515 84 537Z M521 329Q555 376 640 374V396Q542 384 521 349Z']],
 232:[641,
  ['river','M0 371L286 372 315 381 640 385V641H0Z'],
  ['wake','M8 540Q160 472 307 511T639 483V640H0Z']],
 233:[618,
  ['river','M180 550L285 481 334 461 445 546 627 618H133Z M345 203L406 198 401 224 377 237 349 225Z M15 215L110 209 103 219 61 223Z'],
  ['wet','M64 442L126 447 179 425 119 601 8 605 5 470Z'],
  ['glint','M135 374L178 369 172 425 134 433 121 412Z']],
 234:[627,
  ['river','M0 355L116 366 130 381 158 382 166 373 177 393 290 399 297 385 386 391 467 394 472 403 640 406V627H0Z'],
  ['rig','M191 266L225 224 231 171 248 169 250 204 300 157 283 259 274 347 249 350 247 342 230 342 210 352 196 344Z'],
  ['hull','M169 351Q201 369 267 342L293 355 283 393 267 398 176 389Z']],
 235:[639,
  ['river','M0 371L143 381 149 394 216 411 368 446 509 479 640 509V639H0Z'],
  ['wake','M0 446Q159 456 188 534T417 639H0Z']],
 236:[636,
  ['river','M84 340L129 333 128 315 155 314 155 354 142 356 139 370 81 362Z M171 316L226 312 228 346 235 364 173 366Z'],
  ['leaves','M125 288L175 278 209 271 254 277 223 306 125 308Z'],
  ['wet','M0 483L137 469 201 579 174 626H0Z M560 486L614 495 580 590 554 624Z']],
 237:[640,
  ['river','M504 177L575 152 575 198 546 224 501 226Z'],
  ['wet','M21 396L133 375 148 408 60 422 6 412Z M193 329L266 325 270 359 334 365 191 406Z M487 361L550 341 500 405 467 370Z'],
  ['glint','M229 446Q304 381 415 401L413 421 353 412 249 454Z M290 466L477 462 549 495 468 481 342 482Z']],
 238:[626,
  ['river','M129 166L297 174 295 189 260 207 244 227 137 208Z M341 178L411 186 408 264 372 257 345 225Z M522 195L556 192 518 223Z'],
  ['leaves','M117 132L166 124 236 133 381 151 408 165 259 166 122 159Z'],
  ['wet','M6 480L173 429 247 469 355 469 398 543 70 576Z'],
  ['glint','M120 348L183 340 251 368 201 378 143 367Z M131 411L176 391 317 404 286 433Z']],
 239:[645,
  ['river','M390 581L468 556 524 550 580 461 640 446V645H301Z M173 265L239 256 239 278 199 286Z M349 260L423 259 411 291 352 283Z'],
  ['cloth','M5 357L137 344 155 389 169 454 13 478Z M339 299L394 312 430 322 462 339 465 416 394 407 364 370Z']]
}
// The texture is sampled from the active print. Rows store only the few spans
// that move, so no full-frame readback is needed on the animation path.
function createSurface(canvas,sceneMasks){
 const ctx=canvas.getContext('2d'),clamp=(v,l,h)=>Math.max(l,Math.min(v,h))
 const tau=Math.PI*2
 const wave=Float32Array.from({length:4096},(_,i)=>Math.sin(i*tau/4096))
 const sin=x=>wave[(x*651.899|0)&4095]
 // Soft edge, independent of Canvas filter support.
 function feather(mask){
  const a=new Uint8Array(width*height),b=new Uint8Array(a.length)
  for(let i=0;i<a.length;i++)a[i]=mask[4*i+3]
  for(let n=0;n<2;n++){
   for(let y=0;y<height;y++){
    const offset=y*width
    let s=0
    for(let x=0;x<width;x++){
     s+=a[offset+x]
     if(x>=5)s-=a[offset+x-5]
     if(x>=4)b[offset+x-2]=s*.2
    }
   }
   for(let i=2*width;i<a.length-2*width;i++)
    a[i]=(b[i-2*width]+b[i-width]+b[i]+b[i+width]+b[i+2*width])*.2
  }
  return a
 }
 const type=['river','wake','wet','leaves','cloth','rig','glint','hull','shade']
 let rows=[],width,height,output,base
 function prepare(n,im,k){
  const [h,...areas]=sceneMasks[n]
  width=canvas.width=Math.round(640*k);height=canvas.height=Math.round(h*k)
  const temp=typeof OffscreenCanvas==='function'?new OffscreenCanvas(width,height):document.createElement('canvas')
  temp.width=width;temp.height=height
  const c=temp.getContext('2d',{willReadFrequently:true})
  c.drawImage(im,0,0,width,height)
  base=c.getImageData(0,0,width,height).data
  output=ctx.createImageData(width,height)
  rows=[]
  for(const [name,d] of areas){
   c.clearRect(0,0,width,height)
   c.save();c.scale(k,k)
   c.fill(new Path2D(d));c.restore()
   const mask=feather(c.getImageData(0,0,width,height).data)
   const mode=type.indexOf(name)
   for(let y=2;y<height-2;y++){
    let start=-1
    for(let x=2;x<width-1;x++){
     const j=(y*width+x)*4+3
     if(mask[y*width+x]>3&&x<width-2){
      if(start<0)start=x
      output.data[j]=mask[y*width+x]
     }else if(start>=0){
      rows.push([start,x,y,mode]);start=-1
     }
    }
   }
  }
 }
 function draw(ms){
  const t=ms*.001,buf=output.data,k=width/640
  // Short wind waves plus a delayed, lower-frequency roll around the waterline.
  const roll=.015*sin(1.91*t-.58)+.007*sin(3.13*t-.97)
  const heave=.86*sin(2.03*t)+.45*sin(3.4*t-.3)
  const tilt=.016*sin(1.6*t)+.007*sin(3.6*t)
  for(let row=0;row<rows.length;row++){
   const [lo,hi,y,mode]=rows[row],v=y/k
   const depth=clamp((v-347)/290,.04,1),phase=460*Math.log(1+v/100)
   const along=sin(.07*v+t*1.74),gust=sin(t*1.6+v*.018)+.45*sin(t*3.7+v*.048)
   const wet=mode===2,foam=mode===1
   for(let x=lo;x<hi;x++){
    const u=x/k,j=(y*width+x)*4
    let dx=0,dy=0,light=0
    if(mode<=2){
     // Crossing wave trains, shorter wavelengths near the far bank.
     const patch=sin(.041*u+.077*v+t*.58)+sin(-.033*u+.038*v+.4*t)
     const a=sin(.105*u+phase*1.48+2.93*t+along+patch)
     const b=sin(-.092*u+phase*.92-2.31*t+.62*a-.84*patch)
     const c=sin(.23*u+phase*2.14+4.23*t+.56*b+.13*patch)
     const slope=.59*a+.61*b+.25*c
     const amp=wet ? .24 : foam ? 1.99 : .32+depth*1.33
     dx=amp*(.77*b+.18*c);dy=amp*slope
     const glint=Math.max(0,slope+.38*c-.64)
     light=((wet?2.4:4.1)*slope+(wet?8:19)*glint*glint)*(.72+.21*patch)
    }else if(mode===3){
     const bend=sin(.054*u+.16*v+4.4*t)+sin(.18*u-.04*v+2.7*t)
     dx=.69*gust+.42*bend;dy=.23*bend
     light=4*bend+.9*gust
    }else if(mode===4){
     const billow=sin(t*2.6-.093*u+.034*v+.2*gust)
     dx=billow*.67;dy=.27*gust
     light=4*billow+2*gust
    }else if(mode===5||mode===7){
     dx=roll*(v-388)
     dy=heave-roll*(u-231)
     if(mode===5){
      const bow=sin(t*2.6-.072*u+.034*v)
      dx+=bow*clamp((265-u)/50,0,1)
      light=bow*6+gust
     }
    }else if(mode===8){
     dx=(v-323)*tilt
     dy=(370-u)*tilt
     light=gust*2
    }else{
     const ray=Math.max(0,sin(.054*u+.022*v-2.8*t+.45*along))
     light=ray**6*25
    }
    const amount=buf[j+3]/255
    const xx=clamp(x+k*dx*amount,0,width-2),yy=clamp(y+k*dy*amount,0,height-2)
    const ix=xx|0,iy=yy|0,fx=xx-ix,fy=yy-iy,q=(iy*width+ix)*4,r=q+width*4
    for(let c=0;c<3;c++){
     const top=base[q+c]*(1-fx)+base[q+c+4]*fx
     const bottom=base[r+c]*(1-fx)+base[r+c+4]*fx
     buf[j+c]=top*(1-fy)+bottom*fy+light
    }
   }
  }
  ctx.putImageData(output,0,0)
 }
 return {prepare,draw}
}
// One frame in flight at a time. Discard work belonging to the previous
// photograph, even if the next photograph uses the same display size.
function workerMain(){
 const canvas=new OffscreenCanvas(1,1)
 let surface
 self.onmessage=({data})=>{
  const {bitmap,n,areas,k,ms,id}=data
  if(bitmap){
   surface=createSurface(canvas,{[n]:areas})
   surface.prepare(n,bitmap,k)
   bitmap.close()
  }
  surface.draw(ms)
  const frame=canvas.transferToImageBitmap()
  self.postMessage({id,frame},[frame])
 }
}
const effects=(()=>{
 const canvas=$('ripples'),ctx=canvas.getContext('2d')
 let worker=null,id=0,active='',last=-1,busy=false,local=null,alpha=0
 function clear(){
  id++;canvas.hidden=true;last=-1;active='';busy=false;local=null
 }
 function fallback(){
  worker?.terminate();worker=null;clear()
 }
 function show(){
  canvas.style.opacity=alpha;canvas.hidden=false
 }
 if(window.Worker&&window.OffscreenCanvas&&window.createImageBitmap&&
    OffscreenCanvas.prototype.transferToImageBitmap){
  let url
  try{
   const code=createSurface.toString()+'\n('+workerMain.toString()+')()'
   url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
   worker=new Worker(url)
   worker.onmessage=({data})=>{
    const {frame}=data
    if(id===data.id){
     if(canvas.width!==frame.width||canvas.height!==frame.height){
      canvas.width=frame.width;canvas.height=frame.height
     }
     ctx.clearRect(0,0,canvas.width,canvas.height)
     ctx.drawImage(frame,0,0)
     busy=false;show()
    }
    frame.close()
   }
   worker.onerror=fallback
  }catch{fallback()}
  finally{if(url)URL.revokeObjectURL(url)}
 }
 async function draw(n,ms,mix){
  const im=$('original')
  if(!ready||!im.complete||!im.naturalWidth||!sceneMasks[n]||!ctx)return
  alpha=mix
  if(busy||last>=0&&ms>=last&&ms-last<(worker?36:55))return
  last=ms
  const changed=im.currentSrc!==active
  const k=glass.clientWidth<450 ? .8 : 1
  if(worker){
   const request=id
   busy=true
   try{
    if(changed){
     const src=im.currentSrc
     const bitmap=await createImageBitmap(im)
     if(id!==request){bitmap.close();return}
     active=src
     worker.postMessage({bitmap,n,areas:sceneMasks[n],k,ms,id},[bitmap])
    }else worker.postMessage({ms,id})
   }catch{if(id===request)fallback()}
  }else{
   if(changed){
    local=createSurface(canvas,sceneMasks)
    local.prepare(n,im,.7)
    active=im.currentSrc
   }
   local.draw(ms);show()
  }
 }
 return {clear,draw}
})()
