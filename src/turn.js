// The tram that stopped on the bend from Tatishcheva to Barbyusa, https://pastvu.com/p/671581.
// The picture is dated 1965-1975. It was taken from the house Barbyusa 30: with an eye 14 m
// above the street the people and the cars of the picture fall on the map within some metres,
// and the rails go up Tatishcheva where it runs today. The white building behind is of 1970
// by the register, so the scene stands from 1970. Colours are a guess.
import {person} from './figures'
const {PI,hypot}=Math
export const turn={x:1441,z:-1310,from:1970,to:1976}
export const turnAt=year=>year>=turn.from&&year<turn.to
// Down Tatishcheva, round the corner, along Barbyusa to the station. The street and the
// station end follow the line of route «А» of 2003, the bend is by the picture.
const corner=[1414.4,-1307.1],north=[1422,-1394],east=[1468.88,-1301.93],R=33
const cut=([x,z])=>{const l=hypot(x-corner[0],z-corner[1]);return [corner[0]+(x-corner[0])*R/l,corner[1]+(z-corner[1])*R/l]}
const p=cut(north),q=cut(east),arc=Array.from({length:17},(_,i)=>{const t=i/16,k=1-t;return [k*k*p[0]+2*k*t*corner[0]+t*t*q[0],k*k*p[1]+2*k*t*corner[1]+t*t*q[1]]})
export const turnPath=[...north,...arc.flat(),...east,1649.19,-1274.05,1662.43,-1271.61,1745.74,-1253.58,1751.63,-1252.55,1760.59,-1252.64,1778.48,-1254.12,1782.94,-1253.85,1787.19,-1252.45,1790.94,-1250,1793.94,-1246.68,1795.98,-1242.7,1796.93,-1238.33,1796.74,-1233.85,1796.06,-1226.42,1797.45,-1148.67].map(n=>Math.round(n*100)/100)
// Frames of the wire beyond the last masts of Tatishcheva: [metres along the line, reach to the left, to the right], in tenths.
export const turnAnchors=Array.from({length:15},(_,i)=>62+i*29).flatMap(d=>[d*10,48,48])
// Two trains stand one behind the other on the outer track: metres along the line of the
// middle of every car, the coupled ones 10.42 apart. The third car behind is a trailer too.
export const standing=[{at:110,pale:true},{at:99.58,pale:true,trailer:true},{at:88},{at:77.58,trailer:true},{at:67.16,trailer:true}]

// Two lorries stand on the road, [x, z, turn]. The traffic keeps clear of them.
export const lorries=[[1412,-1303.6,-.06],[1455,-1293,.08]]
export const inTheRoad=(year,x,z,vehicle)=>turnAt(year)&&lorries.some(([u,v])=>Math.abs(x-u)<(vehicle?6.6:3.6)&&Math.abs(z-v)<(vehicle?2.6:1.5))
// The people of the picture: a crowd on the free track by the first car, some behind it on
// the road, a man bent at its bumper. [along the line, across it (- is inside the bend), yaw, id]
const crowd=[[105,-2.3,2.6],[106.5,-1.5,-2],[107.5,-3,1],[108.4,-2,0.4],[109.3,-3.4,-1],[110.2,-1.4,2.2],[111,-2.7,-2.6],[112,-3.8,0.9],[112.6,-1.7,3],[113.8,-3,-0.7],[115,-2.2,1.7],[116.4,-4.4,2.5],[117,-3.7,-1],[118.5,-1.2,3],[100,-5.5,0.6],[94,-7,-2],[93,-7.8,1.2],[62,-6,-1.4],[60.8,-6.4,-1.2],[108,4.2,1.9],[110.6,4.6,-2.4],[113,4.1,-1.6],[100,8.5,0.4],[98.6,8.8,-2.7],[92,9.5,1.2]]
export const crowdAt=along=>crowd.map(([d,o,yaw],i)=>({...along(d,o),yaw,id:130+i*7}))
export function meeting(k,year,line,stand){
 if(!line)return
 for(const c of standing)stand(k,line,c.at,{trailer:!!c.trailer,...c.pale&&{paint:0xe6dfcc}})
 for(const {x,z,yaw,id} of crowdAt(line.along)){k.push(x,.02,z,yaw);person(k,id,year,id*.7,null,'stand',true);k.pop()}
 // The man at the bumper: the figure has no pose for this, he is only shorter.
 const {x,z,a}=line.along(standing[0].at+5.8,2.4);k.push(x,.02,z,a+PI,.7);person(k,177,year,1,null,'stand',true);k.pop()
}