// The house under a tap: the first upright prism on the way of the ray.
// ray: {o:[x,y,z], d:[x,y,z]} with d of length 1. Answers [house, distance] or null.
const holds=(a,x,z)=>{
 let inside=false
 for(let i=0,j=a.length-2;i<a.length;j=i,i+=2)if(a[i+1]>z!==a[j+1]>z&&x<(a[j]-a[i])*(z-a[i+1])/(a[j+1]-a[i+1])+a[i])inside=!inside
 return inside
}
export function houseUnder({o:[x,y,z],d:[u,v,w]},lots){
 let best=null,near=Infinity
 if(v<0)near=-y/v
 for(const b of lots){
  const {a,h}=b
  if(v<0&&y>h){
   const t=(h-y)/v
   if(t<near&&holds(a,x+u*t,z+w*t)){near=t;best=b;continue}
  }
  for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
   const ex=a[i]-a[j],ez=a[i+1]-a[j+1],k=u*ez-w*ex
   if(!k)continue
   const px=a[j]-x,pz=a[j+1]-z,t=(px*ez-pz*ex)/k,s=(px*w-pz*u)/k
   if(t>0&&t<near&&s>=0&&s<=1&&y+v*t>=0&&y+v*t<=h){near=t;best=b}
  }
 }
 return best&&[best,near]
}
