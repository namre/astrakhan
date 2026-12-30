// Fixed installations on the Volga. All local x axes point upstream,
// z increases towards the city. Distances and source limits in KOSA.md.
import {person, PI, hash, cos, sin} from './figures'

const oak=0x875531, dark=0x533728, pine=0xc89962, sail=0xffe6bc
const iron=0x32383a, white=0xf5ebd6, red=0xb73823, sea=0x276475, brass=0xc58542
const sides=[-1,1]
function citizen(k,y,id,x,h,z,a,pose=''){
 k.push(x,h,z,a,.94+.07*hash(id))
 person(k,id,y,.75,null,pose)
 k.pop()
}
function plank(k,x,z,w,d,y=.35,c=pine){
 k.box(x,y-.13,z,w,.22,d,dark)
 let n=Math.ceil(d/.33)
 for(let i=0;i<n;i++)k.box(x,y-.047,z+d*((i+.5)/n-.5),w,.094,d/n-.012,i%5?c:0xb38a5b)
 for(let s of sides)for(let i=-1;i<=1;i++)k.part('c',x+s*(w*.5-.19),.08,z+d*.44*i,.25,2*y+.12,.25,dark)
}
function cask(k,x,y,z){
 k.part('w',x,y+.2,z,.69,.4,.69,oak)
 k.part('t',x,y+.6,z,.69,.4,.69,oak)
 for(let s of sides)for(let h of [.26,.1]){let d=.716-h*.52;k.part('c',x,y+.4+s*h,z,d,.039,d,iron)}
 k.part('c',x,y+.8,z,.41,.018,.41,pine)
}
function fish(k,x,y,z,i){
 let c=i%2?0x7d9690:0xc2bdb0
 k.egg(x,y,z,.77,.15,.15,c)
 k.part('p',x-.39,y,z,.154,.21,.24,c,-PI/2)
 k.egg(x+.26,y+.051,z+.02,.036,.035,.038,iron)
}
function basket(k,x,y,z){
 k.box(x,y+.06,z,1.14,.12,.87,pine)
 for(let s of sides){
  k.box(x+.54*s,y+.22,z,.063,.43,.88,oak)
  for(let i=0;i<3;i++)k.box(x,y+.095+i*.146,z+.402*s,1.16,.114,.055,pine)
 }
 for(let i=0;i<4;i++)fish(k,x,y+.347,z-.26+i*.17,i)
}
// Curved sheer and narrowing strakes, with seats recessed inside the hull.
function boat(k,x,z,a,scale,year,rig=false){
 k.push(x,.055,z,a,scale)
 const half=u=>.83-.79*(u/4)**2
 for(let i=-4;i<4;i++){
  const m=i+.5,w=half(m)
  k.box(m,.065,0,1.02,.224,w*1.79,dark)
  for(let s of sides){
   for(let j=0;j<2;j++){
    const pt=t=>[t,.21+.17*j+.012*t*t,s*(half(t)+.05*j)]
    k.rod(pt(i),pt(i+1),.192,j?oak:dark,'b')
   }
   k.rod([i,.5+.012*i*i,s*(half(i)+.053)],[i+1,.5+.012*(i+1)**2,s*(half(i+1)+.053)],.062,pine,'b')
  }
 }
 for(let s of sides){
  k.rod([s*3.84,.01,0],[4.18*s,.87,0],.18,oak,'b')
  k.box(s*1.28,.39,0,.37,.075,1.46,pine)
  if(rig)continue
  k.rod([-.64,.51,.28*s],[1.73,.03,2.1*s],.059,pine)
  k.rod([1.13,.14,1.62*s],[1.84,.008,2.21*s],.124,oak,'b')
 }
 if(rig){
  k.part('t',.72,2.94,0,.14,5.67,.14,oak)
  for(let s of sides){
   k.rod([s*3.69,.67,0],[.72,5.58,0],.024,dark)
   k.rod([-.18,.51,s*.82],[.72,5.36,0],.022,dark)
  }
  k.rod([-2.81,1.42,0],[1.12,2.41,0],.091,pine)
  k.egg(-.91,2.063,0,3.98,.35,.34,sail,.247)
  for(let i=-2;i<=1;i++)k.part('c',i,2.28+.245*i,0,.383,.044,.381,oak,PI/2+.247)
  for(let i=-1;i<=1;i++)k.egg(i*.62-.41,.652,0,.77,.68,1.32,i%2?0xb49060:0xd9bf8d)
 }else citizen(k,year,9,-1.34,.39,0,0,'sit')
 k.pop()
}
function early(k,y){
 // In 1793 by the bank of the plan of 1786, see watersAt() in fortifications.js.
 if(y===1670)k.push(-152,.055,-96,.558);else k.push(-248,.055,-136,.94)
 if(y===1670){
  boat(k,0,0,.05,1.54,y)
  boat(k,9,-9,.55,1.12,y)
  boat(k,-14,-4,-.17,1.32,y)
 }else{
  // Pallas, vol. 1, p. 214. Rafts carrying fish.
  for(let i=-6;i<=6;i++)k.rod([-5,.11,i*.29],[4.8+.37*hash(i),.11,i*.29],.287,oak)
  for(let x of [-4,-1,2,4])k.box(x,.281,0,.16,.12,3.94,dark)
  for(let i=0;i<5;i++)basket(k,-2.61+i*1.39,.31,-.85)
  for(let x of [1.73,2.43,3.13])cask(k,x,.29,.88)
  citizen(k,y,17,-2.4,.28,.45,1.47,'work')
  citizen(k,y,3,-4.41,.28,1.11,.7,'trade')
  k.rod([-5,.01,3.1],[-3.72,2.63,-.18],.064,pine)
  boat(k,6.31,-5.7,.64,1,y)
  boat(k,-10.51,.7,-.46,.92,y)
 }
 k.pop()
}
function barrow(k,x,z,a){
 k.push(x,.35,z,a)
 k.part('ring',.71,.265,0,.51,.51,.13,iron)
 for(let i=0;i<4;i++)k.box(.71,.265,0,.46,.03,.045,dark,PI*i/4)
 k.box(.71,.265,0,.07,.07,.42,iron)
 k.box(0,.413,0,1.13,.082,.55,dark)
 for(let s of sides){
  for(let i=0;i<3;i++)k.box(0,.503+i*.13,s*(.259+i*.045),1.23+i*.077,.122,.069,pine)
  k.box(s*.637,.634,0,.085,.48,.647,oak,-s*.37)
  k.rod([.81,.239,s*.18],[-1.42,.755,s*.29],.064,dark,'b')
  k.rod([-.52,.4,s*.21],[-.65,.011,s*.24],.056,iron,'b')
 }
 k.pop()
}
function trade(k,y){
 const small=y===1858, depot=y===1925
 let w=small?9:19
 plank(k,0,-3,w,14)
 for(let i=0;i<3;i++){
  k.box(0,.27-.099*i,4.14+.27*i,w,.151,.277,oak)
  k.box(0,.337-.099*i,4.14+.27*i,w,.03,.279,pine)
 }
 for(let s of sides){
  k.rod([s*(w*.5-.48),.43,-8.71],[s*(w*.5+3),.87,-12.86],.046,dark)
  boat(k,s*(w*.5+3.01),-12.86,s*.05,small?1.39:1.69,y,true)
  for(let i=0;i<3;i++)cask(k,s*(w*.5-1.42)+i*.19,.35,-6.7+i*.82)
 }
 if(!small)boat(k,0,-12.47,.05,1.03,y)
 if(!depot){
  for(let s of sides){
   let x=s*(w*.5-1.75)
   for(let t of sides){
    for(let dz of [-1.57,1.57])k.box(x+t*1.38,1.63,.88+dz,.117,2.56,.117,dark)
    k.box(x+.86*t,2.96,.88,1.87,.093,3.94,y===1912?sea:sail,-t*.293)
   }
   k.box(x,1.05,.88,2.81,1.31,1.23,oak)
   k.box(x,1.69,.88,3.21,.124,1.44,pine)
   for(let i=-1;i<=1;i++)fish(k,x,1.83,.88+.29*i,i)
   citizen(k,y,s+4,x,.35,-.18,-1.54,'trade')
   citizen(k,y,s+9,x+.54,.35,2.39,1.91)
  }
 }else{
  barrow(k,-1.7,-2.38,.05)
  barrow(k,4,-4.38,1.91)
  citizen(k,y,6,-3.22,.35,-2.28,.14,'work')
  citizen(k,y,3,4.56,.35,-2.92,1.87,'trade')
  for(let i=0;i<4;i++)basket(k,-6.1,.35,i*1.03-1.14)
 }
 citizen(k,y,2,1.28,.35,-1.91,2.19,'carry')
 citizen(k,y,7,-.94,.35,-7.07,-.43)
 citizen(k,y,9,.54,.35,-6.7,2.71,'trade')
 if(!small){
  for(let s of sides){
   const x=s*8
   k.part('t',x,2.38,-8.92,.166,4.15,.166,iron)
   k.part('w',x,4.51,-8.92,.421,.29,.421,iron)
   k.egg(x,4.91,-8.92,.637,.649,.637,white)
  }
  for(let i=0;i<3;i++){
   basket(k,5,.35,-7+i*1.02)
   citizen(k,y,i+20,3.48,.35,-7.32+i*1.47,i===1?.4:1.55,i===1?'work':'')
  }
 }
 if(y===1912||y===1896){
  // Mooring posts, coils, trunks under canvas and waiting passengers.
  for(const s of sides){
   const x=s*5.82
   k.part('c',x,.772,-9.6,.41,.921,.41,dark)
   k.part('c',x,1.218,-9.6,.49,.136,.491,iron)
   for(let j=0;j<4;j++)k.part('ring',x-.77*s,.413+j*.041,-8.622,.772,.721,.615,pine,0,0,PI/2)
   k.rod([x,.92,-9.6],[s*7,.98,-12.24],.041,dark)
   for(let i=0;i<4;i++){
    const u=s*(5.2+.67*(i%2)),v=-2.5-1.6*Math.floor(i/2)
    k.box(u,.729,v,.644,.71,1.283,i%2?oak:dark)
    k.egg(u,1.118,v,.749,.397,1.315,i%3?sail:0xad8460)
    for(const b of sides)k.box(u,.827,v+.411*b,.676,.867,.054,iron)
   }
  }
  for(const [x,z,id,yaw] of [[-3.68,-3.2,45,1.2],[-2.8,-3.6,34,-1.78],[3.75,1.47,55,.96],[3.19,2.21,6,-.46],[-4.02,1.56,44,-.13]]){
   citizen(k,y,id,x,.35,z,yaw)
  }
  plank(k,37,-3,6,14)
  plank(k,37,-13,28,6)
  for(let i=0;i<9;i++){
   k.box(25+i*3,1.78,-15,.16,3.04,.16,oak)
   k.box(25+i*3,1.78,-11,.16,3.04,.16,oak)
   k.box(25+i*3,1.33,-12.93,2.89,2,3.1,i%3?pine:dark)
  }
  for(let s of sides)k.box(37,3.58,-13+s*1.44,27,.16,3.14,0x69716a,0,0,s*.26)
  boat(k,36,-18.48,0,1.93,y,true)
  boat(k,-29,-7.24,-.11,1.86,y,true)
  boat(k,-42,-6.12,.24,1.14,y)
 }
}

function rail(k,x,z,width,h,color=white){
 const n=Math.ceil(width/1.76)
 for(let i=0;i<=n;i++)k.box(x+width*(i/n-.5),h+.46,z,.054,.92,.054,color)
 for(let i of [.45,.93])k.box(x,h+i,z,width,.045,.047,color)
}
function gangway(k,x,w,start,end){
 const d=end-start
 k.box(x,.394,(start+end)/2,w,.15,d,0x927c5f)
 for(let s of sides){
  k.push(x+s*(w*.5-.024),.472,(start+end)/2,PI/2)
  rail(k,0,0,d,0,iron)
  k.pop()
 }
}
function bath(k){
 // Two connected open-water basins on a floating deck, with changing
 // cabins, a lifeguard's station and ranks of flat circular sunshades.
 k.push(74,0,-18)
 for(let s of sides){
  k.box(0,.177,7*s,35,.49,2.1,iron)
  k.box(0,.408,7*s,35,.12,2.1,0xd1b183)
  for(let i of [-1,1])rail(k,9.79*i,7.92*s,15.29,.47)
  k.push(s*17.34,0,0,PI/2)
  rail(k,0,0,15.79,.47)
  k.pop()
  for(let q of [-1,1])for(let i=0;i<3;i++){
   let x=q*(4.4+i*4.83),z=7*s
   k.part('c',x,1.51,z,.047,2.11,.047,white)
   k.part('t',x,2.61,z,1.91,.198,1.91,i%2?white:0xe9bb5b)
   k.egg(x,2.735,z,.17,.13,.17,iron)
   k.box(x,.795,z,1.39,.15,.391,white)
  }
  for(let i of [-1,1]){
   k.part('ring',s*16.5,1.03,i*7.92,.687,.687,.58,red)
   k.box(s*16.5,1.03+i*.297,i*7.92,.115,.074,.078,white)
  }
 }
 for(let x of [-16.5,0,16.5]){
  k.box(x,.17,0,1.97,.5,12.1,iron)
  k.box(x,.408,0,1.97,.12,12,0xd1b183)
  for(let s of sides)k.rod([x+s*.37,.59,5.63],[x+s*.37,1.42,5.51],.05,white)
 }
 for(let s of sides){
  k.box(4.62*s,.14,9.48,6.6,.46,3.04,iron)
  k.box(4.62*s,1.55,9.48,6.6,2.4,2.86,white)
  k.box(4.62*s,2.81,9.48,6.97,.12,3.2,0x89b6b5,0,0,.066)
  for(let i=-2;i<=2;i++){
   k.box(4.62*s+1.23*i,1.47,8.04,1.05,2.09,.12,i%2?0xaacac4:0x638d95)
   k.egg(4.62*s+1.23*i+.37,1.47,7.98,.095,.095,.09,brass)
  }
 }
 for(let s of sides)k.box(s*1.24,2.31,9.46,.21,3.9,3,white)
 k.box(0,4.24,9.45,3.35,.355,3.61,white)
 k.part('c',0,5.4,9.61,.062,2.21,.062,iron)
 k.box(.591,6.18,9.61,1.18,.53,.033,red)
 for(let i=0;i<6;i++){
  const x=(i%2?-1:1)*(3.1+3.46*(i%3)),z=-3.48+hash(i)*6.12
  k.egg(x,.177,z,.24,.31,.25,0xd69870)
  k.egg(x,.269,z,.27,.189,.268,i%2?white:0x374458)
  k.egg(x,.027,z,.55,.171,.23,0xcb8668)
  k.part('ring',x,.04,z,1.11,.78,.05,0xb0cbbe,0,0,PI/2)
 }
 gangway(k,0,2.39,7.92,20.56)
 citizen(k,1975,8,0,.467,9.43,-1.47)
 k.pop()
}
// The 1986 sign has thin freestanding metal letters on a horizontal beam.
function lettering(k){
 const strokes={Ж:'1099 9019 5059',И:'1019 9099 1990',В:'1019 1070 7092 9274 7414 7496 9698 9879 7919',А:'1950 5099 2676',
  Я:'9990 9030 3012 1235 3595 5519',Р:'1910 1070 7092 9275 7515',Ы:'1019 1444 4466 6649 4919 9099',Б:'9010 1019 1474 7496 9679 7919'}
 for(let [i,c] of [...'ЖИВАЯ РЫБА'].entries())for(let v of strokes[c]?.split(' ')||[]){
  let pt=j=>[(i-4.5)*.81+v[j]*.067-.34,5.048-v[j+1]*.086,4.3]
  k.rod(pt(0),pt(2),.066,0x65493b,'b')
 }
}
function floatingShop(k){
 k.push(74,0,-13)
 k.box(0,.13,0,28.27,.45,9.23,iron)
 k.box(0,1.975,0,28,3.19,9,white)
 k.box(0,3.62,0,28.14,.136,9.16,white)
 for(let s of sides){
  k.box(0,2.02,4.53*s,27.15,2.15,.082,iron)
  k.box(13.99*s,2.02,0,.12,2.14,6.66,iron)
  for(let i=-12;i<=12;i++)k.box(14.08*s,2.02,i*.26,.089,2.18,.122,white)
  for(let i=-48;i<=48;i++)if(Math.abs(i)>17)k.box(.277*i,2.02,4.616*s,.166,2.19,.114,white)
  k.box(0,3.97,4.26*s,27.6,.64,.19,0x9c9b8e)
  for(let i=-8;i<=8;i++)k.box(1.48*i,4,4.365*s,.51,.494,.04,0x525b5b)
  k.box(5.78*s,2.01,4.68,3.54,2.38,.14,white)
  k.part('c',6.26*s,2.14,4.78,1.58,.187,1.58,brass,0,0,PI/2)
  k.part('c',6.26*s,2.14,4.88,1.39,.1,1.39,sea,0,0,PI/2)
  k.egg(6.26*s,2.14,4.97,.94,.33,.15,brass,.23)
  k.part('p',6.26*s-.45,2.04,4.96,.483,.34,.12,brass,-1.31)
  k.rod([s*13.4,.74,4.6],[15.4*s,.27,12.8],.134,oak)
 }
 // Painted panels, by the far edge of each bank of louvers.
 for(const s of sides){
  k.push(s*12.23,2.02,4.72)
  k.box(0,0,0,2.87,2.13,.11,0x325779)
  for(let i=0;i<5;i++)k.box(0,-.92+i*.1,.081,2.78,.036,.027,0x9ec8c6)
  k.egg(.47,.383,.131,.494,.583,.104,0xb7804c)
  k.part('w',.488,-.241,.121,.821,.931,.148,0xd7b563)
  k.egg(-.123,-.286,.205,1.991,.337,.11,0x283336,-.527)
  k.egg(-.145,-.299,.26,1.748,.124,.046,white,-.53)
  k.part('p',.874,-.788,.211,.28,.451,.114,iron,1.129)
  for(let a of [-1,1])k.box(a*.22-.83,.791,.076,.481,.059,.067,white,a*.379)
  k.pop()
 }
 k.box(0,1.99,4.62,8.69,3.06,.144,0x514b3d)
 for(let i=-2;i<=2;i++)k.box(i*2.081,1.97,4.73,.11,3.13,.14,white)
 k.box(0,3.42,4.79,9.32,.19,1.41,white)
 lettering(k)
 gangway(k,0,3.27,4.52,15.56)
 citizen(k,1985,25,.66,.48,6.69,1.6)
 citizen(k,1985,27,-.53,.48,5.17,-1.5)
 k.pop()
}
function landing(k,year){
 k.push(-74,0,-10.51)
 k.box(0,.14,0,15,.53,5.24,iron)
 k.box(0,.413,0,15.21,.124,5.34,pine)
 for(let s of sides){
  k.box(s*5.77,1.69,0,2.73,2.42,3.56,0x447678)
  k.box(s*5.77,1.93,1.8,1.68,1.12,.1,white)
  k.box(s*5.77,1.93,1.87,1.54,.99,.1,0x314d51)
  k.box(s*5.77,1.93,1.94,.072,.99,.1,white)
  rail(k,s*4.28,2.5,6.24,.47,0xe5bd69)
 }
 for(let z of [-1.76,1.76])for(let i=-2;i<=2;i++)k.box(i*1.94,1.68,z,.06,2.58,.06,white)
 k.box(0,2.97,0,15.38,.174,4.74,0xac6036,0,0,.061)
 gangway(k,0,2.42,2.23,13.07)
 citizen(k,year,4,-3.22,.47,.77,PI)
 citizen(k,year,3,1.21,.47,.77,1.1,'wave')
 k.pop()
}

function bronze(k){
 // OSM 6497086786, composition on the promenade by Nikolskaya.
 k.push(-1.94,.127,5.42,-.57)
 const patina=0x5f6150,bronze=0x928063,rim=0xc39c60
 k.part('c',.19,.047,0,1.93,.085,1.21,patina)
 k.part('t',0,.604,0,.79,1.07,.72,bronze)
 for(let i=0;i<12;i++){
  const a=i*PI/6
  k.rod([cos(a)*.379,.102,sin(a)*.35],[cos(a)*.229,1.18,sin(a)*.206],.043,i%2?patina:bronze)
 }
 k.part('w',0,1.33,0,.399,.53,.467,bronze)
 k.part('c',0,1.138,0,.42,.071,.452,rim)
 k.part('c',0,1.605,0,.211,.12,.233,patina)
 k.egg(.019,1.79,0,.27,.325,.267,bronze)
 k.egg(-.05,1.846,0,.292,.286,.32,patina)
 k.egg(.159,1.787,0,.064,.073,.064,rim)
 for(let s of sides){
  k.egg(.139,1.819,.065*s,.026,.023,.023,patina)
  k.rod([0,1.495,s*.182],[.036,1.232,s*.281],.148,bronze,'t')
  k.rod([.036,1.232,s*.281],[.233,1.251,s*.151],.107,bronze)
  k.egg(.249,1.245,s*.152,.12,.126,.114,rim)
 }
 k.part('c',-.037,1.954,0,.65,.033,.739,rim,.37)
 k.part('t',-.105,2.018,0,.41,.162,.42,bronze,.37)
 k.rod([.241,1.31,.226],[.369,.196,.439],.033,rim)
 k.part('w',.31,.61,.364,.152,.59,.131,bronze,.11,0,-.19)
 k.part('ring',.23,1.345,.204,.149,.149,.12,rim)
 k.egg(.731,.284,-.206,.443,.30,.237,patina)
 k.egg(.891,.429,-.206,.271,.251,.22,bronze)
 k.egg(1.015,.399,-.206,.166,.11,.105,rim)
 k.part('ring',.551,.427,-.204,.21,.205,.41,bronze)
 for(let s of sides){
  k.part('p',.846,.556,-.206+s*.069,.104,.161,.093,rim,.27)
  for(let t of sides)k.rod([.731+t*.156,.297,-.206+s*.07],[.731+t*.162,.079,-.206+s*.084],.068,bronze)
 }
 k.pop()
}
function lamp(k,x,z,modern){
 k.push(x,.12,z)
 k.part('t',0,2.46,0,.167,4.92,.167,iron)
 for(let i of [.21,.5,4.66])k.part('c',0,i,0,i===.21?.39:.248,i===.21?.42:.14,i===.21?.39:.248,iron)
 for(let s of sides){
  k.rod([0,4.1,0],[s*.793,4.62,0],.076,iron)
  k.rod([0,4.62,0],[s*.793,4.62,0],.08,iron)
  if(modern){
   k.part('ring',s*.321,4.424,0,.26,.282,.31,iron)
   k.part('w',s*.78,4.27,0,.357,.536,.357,0xffdb94)
   k.part('p',s*.78,4.606,0,.493,.214,.493,iron)
   k.part('p',s*.78,4.004,0,.286,.16,.286,iron,PI)
   for(let j of sides)k.rod([s*.78+j*.127,4.06,0],[s*.78+j*.169,4.5,0],.034,iron)
  }else k.egg(.717*s,4.938,0,.664,.664,.664,white)
 }
 k.pop()
}
function garden(k,x,modern){
 k.push(x,.122,7.36)
 k.box(0,.098,0,12.76,.196,1.886,modern?0x9b7664:0xd9cdb7)
 k.box(0,.202,0,12.42,.112,1.636,0x697438)
 for(let i=0;i<24;i++){
  const h=hash(i+1)
  k.part('l',i*.5-5.73,.476,.32-h*.65,.84,.443+h*.363,.936,modern?0x779544:i%2?0xa73121:0xd95739)
 }
 if(modern){
  for(let s of sides){
   for(let i=0;i<5;i++)k.box(s*3,.471,-5.74+i*.116,2.69,.082,.103,oak)
   for(let h of [.681,.838,1.011])k.box(s*3,h,-5.39+.03*(h-.55),2.69,.109,.081,oak)
   for(let t of sides)k.box(s*3+t*1.126,.238,-5.5,.128,.479,.586,iron)
  }
 }
 k.pop()
}
function railing(k,x,z,modern){
 k.push(x,.12,z)
 const stone=modern?0xa16f60:0xb8a489
 k.box(-2,.58,0,.153,1.16,.162,iron)
 k.part('c',-2,1.175,0,.233,.071,.234,iron)
 k.box(0,.068,0,4,.136,.317,stone)
 for(let h of [.16,.32,.939,1.116])k.box(0,h,0,4,.047,.061,iron)
 if(modern){
  for(let i=-3;i<=3;i++){
   k.part('ring',i*.542,.625,0,.475,.835,.349,iron)
   k.box(i*.542-.266,.627,0,.041,.935,.041,iron)
  }
 }else{
  for(let i=-7;i<=7;i++)k.box(i*.25,.627,0,.044,.952,.045,iron)
  for(let i=-1;i<=1;i++)k.box(0,.633+.063*i,0,1.34,.038,.071,iron)
  k.egg(0,.633,0,.29,.45,.159,iron)
 }
 k.pop()
}
function promenade(k,y){
 const modern=y===2026
 // Deck sits just above the land plane. Keep the centre line of the
 // adjoining street clear even at the bend in the OSM embankment.
 for(let i=-26;i<26;i++){
  let x=4*i+2,edge=-Math.max(3,Math.abs(x)*.031)
  k.box(x,-.018,(9.57+edge)/2,4,.276,9.57-edge,modern?0xb49b87:0xc2aa8e)
  k.box(x,.035,edge,4,.293,.277,modern?0x946454:0x9b927f)
  if(modern){
   for(let h of [1.71,7.07])k.box(x,.123,h,4,.012,.27,0x89695b)
   k.box(x,.124,4.39,.175,.012,5.37,0x89695b)
  }
  if(!modern&&(Math.abs(x-74)<2||Math.abs(x+74)<2))continue
  if(modern&&Math.abs(x)<8)continue
  railing(k,x,modern?edge+.42:1.04,modern)
 }
 for(let x of [-89,-56,-25,24,55,89])lamp(k,x,modern?-.83:1.46,modern)
 for(let x of [-89,-56,-29,26,52,89])garden(k,x,modern)
 for(let x of [-62,-42,-23,-9,10,33,45,57,81]){
  let z=modern?-.45:1.94
  citizen(k,y,22+Math.abs(x),x,.122,z,1.7)
  if(Math.abs(x)<50)citizen(k,y,28+Math.abs(x),x+.945,.122,z+.69,2.29)
 }
 if(modern){
  for(let i=0;i<6;i++)k.box(0,.033+i*.008,-4.611+i*.289,16,.091,.288,0xa57968)
  for(let s of sides){
   for(let j=0;j<3;j++)k.box(8.13*s,.026+j*.11,-3.83,.38,.189,1.87,0x997564)
   k.part('c',8.51*s,.302,-4.26,.237,.701,.24,iron)
  }
  for(let s of sides)k.box(7.924*s,.389,-3.69,.427,.821,2.3,0x9b695b)
  bronze(k)
  citizen(k,y,31,-.5,.131,4.74,2.91)
 }else{
  for(let x of [-74,74]){
   let w=x>0&&y===1985?3.27:2.39
   for(let i=0;i<3;i++)k.box(x,.19+i*.111,3.257-.279*i,w,.151,.277,0x9e886f)
  }
  landing(k,y)
  if(y===1975)bath(k)
  else floatingShop(k)
 }
}

export function kosa(k,year,D){
 if(year===1670||year===1793){early(k,year);return}
 if(![1858,1896,1912,1925,1975,1985,2026].includes(year))return
 k.push(-150,0,-432,.698)
 if(year<1975)trade(k,year)
 else promenade(k,year)
 k.pop()
}
