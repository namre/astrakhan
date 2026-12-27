// North is -Z. Kremlin and adjoining posad share the eastern Kremlin wall.
// Leontyev, 1873, pp. 26–27 and the 1744 plan. Gate locations are schematic.
export const core=[[-335,209],[-258,95],[4,-63],[222,-136],[200,36],[182,195],[-70,208],[-335,209]]
export const belt=[[222,-136],[386,-216],[537,-220,1],[677,-210],[812,-179,1],[960,-122],[1136,-58],[1110,55,1],[1084,189],[920,230,1],[748,255],[593,279,1],[441,291,1],[306,299,1],[219,281],[182,195]]
export const fortified=y=>y>=1636&&y<1793
export const banks=[[-1350,-260,-280,-980,390,-1030,210,-375,50,-182,-207,-22,-480,170,-900,370],
 [227,514,281,443,368,389,459,391,505,426,505,566,449,627,371,655,275,620],
 [492,463,509,399,622,342,726,357,782,414,790,484,716,531,598,554,501,532]]
// Streets aligned with the two axes of the old trade quarter.
export function lanes(y,D){
 if(y>=1817)return D.r
 let roads=[[4,false,[-151,152,-8,140,60,121,121,68,200,36]],[4,false,[77,-15,94,76,93,125,108,193]]]
 if(y>=1582)roads.push([10,false,[225,41,435,62,549,75,672,84,846,102,1110,55]],[8,false,[244,-112,225,41,212,162,306,299]])
 if(y>=1636)roads.push([8,false,[246,-60,450,-69,715,-58,942,-30,1110,55]],[8,false,[255,165,475,185,701,171,905,142,1090,118]],[7,false,[537,-220,519,-67,503,68,441,291]],[7,false,[812,-179,800,97,920,230]],[7,false,[655,-199,640,80,593,279]],[6,false,[306,299,350,55,368,-184]])
 return roads
}
export function lineDistance(x,z,points){
 let r=Infinity
 for(let j=1;j<points.length;j++){
  const [u,v]=points[j-1],dx=points[j][0]-u,dz=points[j][1]-v
  const p=Math.min(1,Math.max(0,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz)))
  r=Math.min(r,(x-u-p*dx)**2+(z-v-p*dz)**2)
 }
 return Math.sqrt(r)
}
export function inside(x,z,path){
 let result=false
 for(let i=0,j=path.length-1;i<path.length;j=i++){
  let [a,b]=path[i],[c,d]=path[j]
  if((b>z)!=(d>z)&&x<a+(z-b)*(c-a)/(d-b))result=!result
 }
 return result
}
export function oldLots(y,roads){
 const paths=roads.map(([,,p])=>p.flatMap((x,i)=>i%2?[]:[[x,p[i+1]]]))
 const lots=[]
 for(let j=0;j<20;j++)for(let i=0;i<48;i++){
  const n=i*263+j*317,x=258+i*18+3*Math.sin(n),z=-196+j*25+Math.cos(n*25)*4
  if(!inside(x,z,belt)||lineDistance(x,z,belt)<20||paths.some(a=>lineDistance(x,z,a)<14))continue
  if(y===1582&&(x>505||z< -70||z>183)||y<1582||Math.sin(n*.059)>(y<1670?.65:.94))continue
  lots.push([x,z,n])
 }
 return lots
}
export function isWater(year,canal,rings){
 if(canal&&year<1817)return false
 const [x,z]=rings[0]
 if(year<1975&&x>-415&&x<195&&z>220&&z<319&&rings[0].length<40)return false
 return true
}
