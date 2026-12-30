// The register pin is in the auditorium. The entrance at the corner of
// Volodarskogo belongs to the same cinema. See SOVIET.md for dating and limits.
export const cinemaKey=1818
export const cinemaFrom=1909
export const cinemaForm=y=>y<cinemaFrom?null:y<1955?'modern':y<1973?'portico':'garden'
const parts=new Set([1816,1817,1823,1826,-204,-215,-200746])
// Union of the street wings and the registered hall, in the city's metre grid.
// Keep the cadastral polygons (including the two overlapping ones) in the
// register. Share a single selection and collision boundary on the two maps.
const outline=[688,-35,728,-33,745,-31,744,-23,799,-19,796,14,742,10,724,9,687,4,686,-9]
export function cinemaBlock(lots,year){
 if(year<cinemaFrom||!lots.some(b=>b.key===cinemaKey))return lots
 const block=[]
 for(const b of lots){
  if(parts.has(b.key))continue
  block.push(b.key===cinemaKey?{...b,a:outline,style:'cinema'}:b)
 }
 return block
}
