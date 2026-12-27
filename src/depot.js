// Context studies. The fence and workshop are visible on PastVu 212934
// and 213007. Their dimensions and yard positions are approximate.
// The present depot access, adjacent street and office remain clear.
const steel=0x4c5654,glass=0x445c60,stone=0xb3a694,trim=0xe1d4b3
function wall(k,x,z,yaw,n){
 k.push(x,0,z,yaw)
 for(let i=0;i<n;i++){
  const a=i*3.5
  k.box(a,1.2,0,.265,2.4,.36,0x928674)
  if(i===0||i===1){
   k.box(a+1.75,1.05,0,3.44,1.99,.12,0x62736d)
   for(let y of [.12,1.96])k.box(a+1.75,y,0,3.46,.104,.19,steel)
   k.rod([a+.12,.16,0],[a+3.4,1.94,0],.068,steel)
  }else k.box(a+1.75,1.1,0,3.51,2.2,.18,i%3?stone:0xb9ad99)
 }
 k.box(1.75*n,2.218,0,3.5*n,.09,.266,0x7d7566)
 k.pop()
}
function workshop(k){
 k.push(2323,0,-311)
 k.box(0,3.57,0,52,7.14,19,0xa5765d)
 for(const s of [-1,1]){
  k.box(0,8.17,s*4.97,53,.31,10.34,steel,0,0,.213*s)
  for(let i=0;i<12;i++){
   const x=-23.65+i*4.3
   k.box(x,4.08,s*9.53,3.21,4.65,.11,glass)
   for(const y of [1.74,4.15,6.4])k.box(x,y,s*9.625,3.26,.122,.153,trim)
   k.box(x,4.08,s*9.66,.12,4.63,.14,trim)
   k.box(x-1.98,3.5,s*9.59,.45,7,.44,0x885941)
  }
  for(let i=0;i<5;i++)k.box(26*s,7.33+.403*i,0,.18,.409,17.09-3.8*i,0x936c54)
 }
 for(const z of [-6,0,6]){
  k.box(-26.11,2.96,z,.233,5.92,4.9,0x384843)
  k.box(-26.25,4.18,z,.06,1.05,4.54,0x79918a)
  k.box(-26.3,2.96,z,.12,5.92,.16,steel)
  k.box(-26.23,6,z,.56,.23,5.35,trim)
 }
 k.pop()
}
function bench(k,x,z,yaw){
 k.push(x,0,z,yaw)
 for(const a of [-.82,.82])k.box(a,.239,0,.14,.468,.48,steel)
 for(let i=-1;i<=1;i++)k.box(0,.49,.178*i,2.2,.088,.155,0xac6941)
 k.pop()
}
export function depot(k,year,tree){
 if(year<1965||year>2007)return
 // Open playground, early flats, small shelter at Tatishcheva:
 // PastVu 1425886, 1425879 and 671581.
 if(year<1975){
  k.push(1385,0,-1904)
  for(let i=0;i<6;i++)k.box(1.72*Math.sin(i*Math.PI/3),.18,1.72*Math.cos(i*Math.PI/3),2.04,.36,.16,0x8e5a3d,0,i*Math.PI/3)
  k.box(0,1.1,0,.18,2.2,.18,0x896340)
  for(let i=0;i<5;i++)k.box(0,2.18+.108*i,0,2.76-i*.55,.116,2.76-i*.55,0x638882)
  k.pop()
  bench(k,1381,-1904,1.57)
  k.push(1379,0,-1336,-.09)
  k.box(0,1.4,0,8.9,2.8,3.23,trim)
  k.box(0,2.868,0,9.66,.16,3.79,steel)
  k.box(2.7,1.061,1.62,1.1,2.12,.079,0x5e6956)
  k.box(-1.56,1.79,1.62,4.74,1.13,.091,glass)
  for(let i=0;i<5;i++)k.box(.54-i*1.08,1.79,1.68,.06,1.13,.046,trim)
  k.pop()
 }
 for(let i=0;i<8;i++)if(i!==6)tree(1384-i*.68,-1986+i*8.17,(year<1975?3.4:6.5)+Math.sin(i))
 if(year>=1970){
  wall(k,2045,-335.7,-.2965,27)
  wall(k,2137.05,-307.47,-.338,27)
  wall(k,2055,-350.6,-.2965,20)
  wall(k,2148,-322.9,-.338,28)
  workshop(k)
  for(let i=0;i<11;i++){
   const x=2155+7.8*i
   tree(x,-326+i*2.7,4.64+1.6*Math.sin(i*4))
  }
  for(let i=0;i<7;i++)tree(2067+7*i,-352+i*2.25,6.64+1.52*Math.cos(i))
 }
 // Leafy background behind the boarding platform, PastVu 213052.
 if(year>=1991){
  for(const [x,z] of [[1365,-1340],[1374,-1340],[1380,-1340],[1395,-1340],[1404,-1339],[1431,-1335],[1443,-1336],[1455,-1334],[1465,-1333]])tree(x,z,6.5+Math.sin(x))
  for(let i=0;i<11;i++){
   const z=-508+7.5*i
   tree(2056+Math.sin(i*2)*2,z,7.8+2.17*Math.cos(i))
  }
 }
}
