const sharp=require('sharp')
const {resolve}=require('node:path')
const dst=resolve(__dirname,'../../../docs/nansen')
const guide=require('../guide.json')
;(async()=>{
 const dim=144
 const thumbs=await Promise.all(guide.map(async({n},i)=>({
  input:await sharp(dst+'/small/'+n+'.webp').resize(dim,dim).png().toBuffer(),
  left:i%5*dim,top:Math.floor(i/5)*dim
 })))
 await sharp({create:{width:dim*5,height:dim*3,channels:3,background:'#10262a'}})
   .composite(thumbs).webp({quality:88}).toFile(dst+'/roll-colour.webp')
})()
