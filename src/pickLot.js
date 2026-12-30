import {houseUnder} from './pick'
import {Raycaster,Vector3} from 'three'

export function inside(a,x,z){
 let hit=false
 for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
  if((a[i+1]>z)!==(a[j+1]>z)&&x<a[i]+(a[j]-a[i])*(z-a[i+1])/(a[j+1]-a[i+1]))hit=!hit
 }
 return hit
}

// Use the plan's paint order, including anonymous buildings that obscure a lot.
export function pickPlan(lots,x,z,yards,visible){
 for(let i=lots.length-1;i>=0;i--){
  const lot=lots[i]
  if(visible(lot.a)&&inside(lot.a,x,z)&&!yards(lot.key).some(a=>inside(a,x,z)))
   return lot.key>=0?lot:null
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
  selected=tile.ends?tile.arr[tile.ends.findIndex(end=>hit.faceIndex<end)][0]:tile.lot
 }
 return selected?.key>=0?selected:null
}
