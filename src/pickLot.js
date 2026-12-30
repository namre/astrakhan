import {houseUnder} from './pick'
import {Raycaster,Vector3} from 'three'

export function inside(a,x,z){
 let hit=false
 for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
  if((a[i+1]>z)!==(a[j+1]>z)&&x<a[i]+(a[j]-a[i])*(z-a[i+1])/(a[j+1]-a[i+1]))hit=!hit
 }
 return hit
}

// Porches, eaves and domes of a lost church reach a little over its outline.
const beside=(a,x,z)=>inside(a,x,z)||a.some((u,i)=>{
 if(i%2)return false
 const v=a[i+1],j=(i+2)%a.length,U=a[j],V=a[j+1],t=Math.max(0,Math.min(1,((x-u)*(U-u)+(z-v)*(V-v))/((U-u)**2+(V-v)**2||1)))
 return Math.hypot(u+(U-u)*t-x,v+(V-v)*t-z)<2.5
})
// A lost church has no contour of today, its `site` names the card instead.
// Use the plan's paint order, including anonymous buildings that obscure a lot.
export function pickPlan(lots,x,z,yards,visible){
 for(let i=lots.length-1;i>=0;i--){
  const lot=lots[i]
  if(visible(lot.a)&&inside(lot.a,x,z)&&!yards(lot.key).some(a=>inside(a,x,z)))
   return lot.key>=0||lot.site?lot:null
 }
 return null
}

// NDC uses the full canvas. The camera's projection already includes the
// offset of the visible rectangle when the side panel or mobile sheet is open.
export function pickCity(grid,extras,camera,nx,ny){
 const start=new Vector3(nx,ny,-1).unproject(camera)
 const delta=new Vector3(nx,ny,1).unproject(camera).sub(start)
 const far=delta.length(),caster=new Raycaster(start,delta.normalize(),0,far)
 if(delta.y<0)caster.far=Math.min(far,-start.y/delta.y)
 let selected=null
 // The old station and construction sites have no pickable facade tiles.
 const hit=extras.length&&houseUnder({o:start.toArray(),d:caster.ray.direction.toArray()},extras)
 if(hit&&hit[1]<caster.far){caster.far=hit[1];selected=hit[0]}
 // Only intersect visible tiles. Three rejects the ray against tile bounds
 // before testing the actual roof, courtyard and facade triangles.
 for(const tile of grid){
  if(!tile.m?.visible)continue
  const hit=caster.intersectObject(tile.m,false)[0]
  if(!hit||hit.distance>=caster.far)continue
  caster.far=hit.distance
  selected=tile.ends?tile.arr[tile.ends.findIndex(end=>hit.faceIndex<end)][0]:tile.sites?.find(b=>beside(b.a,hit.point.x,hit.point.z))||tile.lot
 }
 return selected?.key>=0||selected?.site?selected:null
}
