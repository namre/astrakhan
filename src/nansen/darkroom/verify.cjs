// Read both exported PNGs back, including the single-channel black-and-white print.
const sharp=require('sharp')
const {resolve}=require('node:path')
const assert=require('node:assert/strict')
const dst=resolve(__dirname,'../../../docs/nansen')
const out=resolve(process.env.OUT||'prints')
const guide=require('../guide.json')
async function verify(n){
 const {width,height}=await sharp(dst+'/scans/'+n+'.jpg').metadata()
 const pixels=width*height
 const name=out+'/full/'+n+'-'
 const a=await sharp(name+'color.png').raw().toBuffer({resolveWithObject:true})
 const b=await sharp(name+'mono.png').raw().toBuffer({resolveWithObject:true})
 const web=await sharp(dst+'/colour/'+n+'.webp').metadata()
 for(const data of [a.info,b.info,web])assert.deepEqual([data.width,data.height],[width,height])
 assert.equal((await sharp(dst+'/small/'+n+'.webp').metadata()).width,1520)
 const rgb=a.data,bw=b.data
 for(let j=0,i=0;j<pixels;j++,i+=3){
   if(bw[i]!==bw[i+1]||bw[i]!==bw[i+2]||
      Math.round(.2126*rgb[i]+.7152*rgb[i+1]+.0722*rgb[i+2])!==bw[i]){
     throw Error('Mismatched luminance at '+n+' pixel '+j)
   }
 }
 console.log(n,width,height,pixels)
 return pixels
}
;(async()=>{
 let total=0
 for(const {n} of guide)total+=await verify(n)
 console.log('Matched pixels',total)
})()
