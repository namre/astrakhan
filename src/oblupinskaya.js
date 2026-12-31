// Oblupinskaya square, since 30 December 1920 the square of 9 January 1905. It lay between
// today's Volodarskogo and Kommunisticheskaya streets, on the north side of Lenina.
// Block 129 of the plan of 1901, o129 in whitetown.json. What the sheets show:
// 1884        open ground
// 1896-1905   a garden over the whole block, green on 1901 and 1905
// 1925        an empty square with its name, though the sheet colours other gardens
// 1942        a fenced ground with two clumps of trees in the west, two trees in the east
//             and buildings between them
// A state serves until the next sheet, as in whitetown.js. The winter circus of Zlobin
// (1909-1918) stood somewhere here, its place is not known and it is not shown.
// The surface of the square and the place of every tree inside the green are assumed.
const {hypot,sin}=Math
const ground=[664,163,694,165,848,181,850,234,755,248,661,259]
const garden=[670.5,189.5,842,197.5,840,229,667.5,250]
const clumps=[[674,206,691,207,690,238,673,240]]
// The house of the register, 1936 there. The sheet of 1942 has a building 15 m to the
// north-east of it, close to the error of the sheet.
export const HOUSE=1808
export const squareHouse=year=>year>=1936&&year<1958?[HOUSE]:[]
const noise=n=>{const s=sin(n*127.1)*43758.5453;return s-Math.floor(s)}
const full=(()=>{
 const out=[]
 for(let i=0;i<13;i++)for(let j=0;j<4;j++){
  const u=(i+.5)/13,v=(j+.5)/4,n=i*4+j+1
  const x=670+u*170+noise(n)*4-2,top=193+u*8,low=246-u*20.5,z=top+(low-top)*v+noise(n+.5)*3-1.5
  if(j<3||u<.62)out.push([x,z,5+noise(n+.25)*3.5])
 }
 return out
})()
const few=[[677.5,210],[686,214],[678.5,221.5],[686.5,226],[677.5,234],[791.5,226.5],[812.5,224.5]].map(([x,z],i)=>[x,z,6+noise(i+90)*2.5])
const states=[[1871,{ground,beds:[],trees:[]}],[1896,{ground,beds:[garden],trees:full,lawn:garden}],[1914,{ground,beds:[],trees:[]}],[1926,{ground,beds:clumps,trees:few}],[1961,null]]
export const squareAt=year=>states.findLast(([from])=>year>=from)?.[1]||null
