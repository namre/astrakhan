// Local station coordinates on Nikolskaya. Props shared by free walking and
// the comparison cameras. People are street types and have no assigned identity.
import {person,animal,wheel,hash,cos,sin,PI} from './figures'
import {words} from './architecture'
const tar=0x33272a,ink=0x183633,iron=0x3b4146,wood=0x734831,gilt=0xc39c59,paper=0xffefcd,china=0xe6e1d6
const sides=[-1,1]
function sign(k,text,x,y,z,w,h,fg,bg){
 if(typeof document==='undefined'||!k.root)return
 const obj=words(k.root,text,x,y,z,w,h,fg,bg)
 obj.applyMatrix4(k.stack[k.depth])
 obj.geometry.addEventListener('dispose',()=>{obj.material.map.dispose();obj.material.dispose()})
}
// The little pavilion and the separate roofed board appear together on pp.
// 54 and the advertisement at the beginning of Shtylko. The roof edges rise
// at the corners. The lower band is an openwork lattice.
function pavilion(k){
 k.push(204.58,0,5.79,.753)
 k.shade(0,0,4.78,4.72)
 k.box(0,1.52,0,2.25,2.94,2.25,ink)
 k.box(0,.098,0,2.54,.192,2.54,wood)
 k.box(0,3.015,0,2.77,.135,2.77,tar)
 for(let j=0;j<4;j++){
  k.push(0,0,0,j*PI/2)
  k.box(0,1.798,1.134,2.25,2.092,.1,0x854537)
  k.box(0,.539,1.136,2.185,.84,.033,0x453636)
  for(const s of sides){
   for(let p=-10;p<=10;p++){
    let a=Math.max(-1.04,p*.17-.329),b=Math.min(1.04,p*.17+.329)
    if(a<b)k.rod([a,.54+(a-p*.17)*s,1.177],[b,.54+(b-p*.17)*s,1.177],.027,0xbb9969,'b')
   }
   const x=s*.511
   k.box(x,1.827,1.197,.933,1.262,.072,paper)
   for(let t of sides)for(let r of sides){
    k.rod([x+t*.356,1.823,1.245],[x,1.823+r*.53,1.245],.056,ink,'b')
    k.rod([x+t*.12,1.823,1.245],[x,1.823+r*.21,1.245],.048,wood,'b')
   }
   k.box(s*1.117,1.523,1.121,.193,3.041,.194,ink)
   for(let y of [.23,.902,1.09,2.55,2.884])k.box(s*1.119,y,1.126,.238,.077,.247,gilt)
   k.rod([s*1.055,2.49,1.14],[s*1.366,2.966,1.446],.119,ink,'b')
  }
  k.box(0,1.831,1.219,.071,1.535,.079,wood)
  for(let h of [.202,.901,1.053,1.134,2.54,2.861])k.box(0,h,1.183,2.505,.082,.141,h===1.134?gilt:ink)
  for(let i=0;i<11;i++)k.box((i-5)*.178,2.698,1.201,.117,.127,.067,china,PI/4)
  for(let i=0;i<17;i++){
   const x=(i-8)*.184,h=.16*Math.cos(x*3.06)+.071
   k.box(x,2.989+h*.54,1.459,.205,.168,.267,ink,-.22*sin(x*3.06))
   k.box(x,3.097+h*.55,1.469,.21,.057,.283,gilt,-.19*sin(x*3.06))
  }
  k.pop()
 }
 k.part('p',0,3.207,0,3.74,.412,3.74,0x738378,0,PI/4)
 k.pop()
 k.push(206.31,0,-1.89,.59)
 k.part('c',0,1.41,0,.131,2.82,.131,tar)
 k.box(0,1.91,0,.96,1.74,.673,wood)
 k.box(0,1.91,.355,.847,1.56,.055,0xefe1c0)
 for(let i=0;i<4;i++){
  const y=2.42-i*.34
  k.box(0,y,.392,.614,.029,.012,ink)
  for(let j=0;j<3;j++)k.box(0,y-.06-j*.04,.392,.47+.19*hash(i*3+j),.016,.013,wood)
 }
 for(let s of sides)k.box(s*.323,2.91,0,.854,.098,1.09,iron,-s*.589)
 k.pop()
}
// Stand with an advertising card, a staging of the period advertisement.
// The printed tariff is taken from the advertisement, not read on a wall.
function broadsheet(k){
 k.push(136.44,0,8.35,PI)
 for(let s of sides)k.box(s*.702,1.04,0,.092,2.08,.117,wood)
 k.box(0,1.314,0,1.514,1.41,.108,ink)
 k.box(0,1.31,.062,1.384,1.254,.041,paper)
 sign(k,'НОМЕРА СМИРНОВА',0,1.721,.087,1.272,.271,'#952b21','#fff0d3')
 sign(k,'отъ 75 коп.',0,1.43,.09,1,.21,'#3b2724','#fff0d3')
 sign(k,'РЕСТОРАНЪ',0,.913,.087,1.181,.244,'#952b21','#fff0d3')
 for(let j=0;j<4;j++)k.box(0,1.287-j*.046,.099,.89+.274*hash(j),.014,.016,wood)
 k.pop()
}
function parasol(k,stripe){
 k.rod([.08,1.02,-.26],[.037,2.155,-.221],.024,wood)
 k.push(.037,2.02,-.221,0,1,.21,.18)
 for(let j=0;j<12;j++){
  k.push(0,0,0,j*PI/6)
  const tint=stripe&&j%2?0xdfba89:0x28272f
  k.box(0,.009,.221,.245,.04,.48,tint,0,0,.288)
  k.box(0,-.116,.485,.297,.035,.267,tint,0,0,.696)
  k.rod([0,.076,0],[.147,-.207,.539],.016,wood)
  k.pop()
 }
 k.egg(0,.109,0,.061,.084,.061,iron)
 k.pop()
}
function citizen(k,y,u,v,a,id,action='',scale=1){
 k.push(u,.033,v,a,scale)
 const lady=id%3===1
 const cloth=[0x414552,0x5c3943,0x554d42,0xebe0cb,0x393435,0x324245,0x744c32,0x533c3e]
 person(k,id,y,0,null,action==='read'?'trade':action,true,cloth[id%8])
 if(action==='shade'||action==='stripe')parasol(k,action==='stripe')
 if(action==='read'){
  k.push(.435,1.326,0,PI/2,1,0,.397)
  for(let s of sides){
   k.box(s*.129,0,0,.258,.346,.009,paper,0,s*.14)
   for(let j=0;j<8;j++)k.box(s*.129,.073-j*.024,-.014,.194,.009,.007,wood)
  }
  k.box(0,.119,.021,.41,.026,.008,tar);k.pop()
 }
 if(!lady){
  for(let y of [1.12,1.22,1.32])k.egg(.169,y,.026,.026,.026,.026,gilt)
  if(id%5===0)k.rod([.056,.983,.256],[.214,.02,.332],.029,wood)
 }
 k.pop()
}
// Hired open carriages, spoked wheels, leaf springs, folded hood and harness.
function droshky(k,y,u,v,angle,id){
 k.push(u,.01,v,angle,.914)
 k.shade(0,0,3.8,1.59)
 k.box(-.19,.753,0,2.41,.172,1.038,tar)
 k.box(-.733,.907,0,1.346,.301,1.029,wood)
 k.part('r',-.78,1.147,0,1.047,.195,1.109,0x684039)
 for(const s of sides){
  for(let x of [-1.056,.654]){
   const r=x<0?.542:.424
   wheel(k,x,r,.69*s,r,0,true)
   k.rod([x-.473,.728,.44*s],[x,.537,.451*s],.065,iron)
   k.rod([x+.473,.728,.44*s],[x,.537,.451*s],.065,iron)
  }
  for(let j=0;j<5;j++){
   let x=-1.396-.042*j,z=.577*s
   k.rod([-.421,.877,z],[x,1.292+.093*j,z],.049,iron)
   k.part('r',x,1.297+.093*j,0,.169,.154,1.201,tar)
  }
  k.box(-.716,1.046,s*.556,1.524,.285,.081,tar)
  k.box(-.716,1.197,s*.556,1.527,.036,.094,gilt)
  k.rod([.632,.796,s*.531],[3.261,1.022,s*.488],.076,wood)
  k.rod([1.028,1.723,s*.116],[3.933,1.696,s*.111],.023,tar)
  k.rod([3.051,1.036,s*.468],[3.077,1.741,s*.275],.098,tar)
  k.rod([3.065,1.71,s*.291],[3.171,1.887,0],.066,tar)
 }
 k.box(.447,1.015,0,.632,.459,.872,tar)
 k.push(.446,1.213,0,0,.922);person(k,id*3,y,0,null,'sit');k.pop()
 k.push(2.571,0,0);animal(k,id,'horse',0,null);k.pop()
 k.pop()
}
function telegraph(k,u,v,top,rows,turn=0,cross=false){
 k.push(u,0,v,turn)
 k.part('t',0,top/2,0,.261,top,.261,wood)
 k.part('c',0,.812,0,.298,1.624,.298,tar)
 for(let i=0;i<rows;i++){
  const y=top-.224-.338*i
  k.push(0,y,0,cross&&i<6?PI/2:0)
  k.box(0,0,0,.111,.094,cross?2.894:2.131,iron)
  for(const s of sides)for(const d of cross?[.426,.883,1.298]:[.5,.919]){
   k.part('c',0,.068,d*s,.046,.183,.046,iron)
   k.part('c',0,.166,d*s,.119,.119,.119,china)
   k.part('w',0,.117,d*s,.138,.049,.138,china)
  }
  k.pop()
 }
 k.pop()
}
function wires(k,from,to,offset){
 for(let side of [-.88,.88])for(let dy of [0,-.672]){
  const p=t=>[from[0]+(to[0]-from[0])*t+side*offset[0],from[2]+(to[2]-from[2])*t+dy-3.38*t*(1-t),from[1]+(to[1]-from[1])*t+side*offset[1]]
  for(let i=0;i<10;i++)k.rod(p(i/10),p((i+1)/10),.022,iron,'b')
 }
}
function lines(k){
 // Two banks of insulators meeting at right angles on the near corner.
 telegraph(k,-4.65,-7,17.15,16,PI/2,true)
 telegraph(k,59,-5.24,14.61,11)
 telegraph(k,122,-5.92,13.908,10)
 telegraph(k,206.1,-7.62,14.26,11)
 telegraph(k,-6.14,-57,13.34,9,PI/2)
 wires(k,[-4.65,-7,17.08],[59,-5.24,14.54],[0,1])
 wires(k,[59,-5.24,14.54],[122,-5.92,13.84],[0,1])
 wires(k,[122,-5.92,13.84],[167.3,-6.73,13.10],[0,1])
 telegraph(k,167.3,-6.73,13.17,11)
 wires(k,[167.3,-6.73,13.10],[206.1,-7.62,14.19],[0,1])
 wires(k,[-4.65,-7,15.052],[-6.14,-57,13.27],[1,0])
 // Plain upright alongside the far kerb on the bank view.
 k.part('t',7.44,6.03,-4.82,.264,12.06,.264,0x796354)
 for(let y of [11.208,11.701])for(let s of sides){
  k.rod([7.44,y,-4.82],[7.44+s*.238,y+.036,-4.82],.06,iron)
  k.part('c',7.44+s*.238,y+.12,-4.82,.123,.163,.123,china)
 }
 k.rod([-4.65,11.413,-7],[7.44,11.836,-4.82],.027,iron)
}
export function streetPlate(k,y){
 if(y===1896){
  for(const [u,v,a,id,act] of [[205,6.4,1.4,20],[201,5.6,-1.6,35,'read'],[208,4.1,.12,22],[215,7.8,1.9,14],[217,6.9,-1.1,19],[210,-2.3,-1.3,21],[199,-3.4,.74,12],[184,-4.7,.32,16],[209,-6.8,-1.1,11],[212,-2.9,.51,33]])citizen(k,y,u,v,a,id,act)
  broadsheet(k)
  k.push(44.96,0,.42)
  pavilion(k)
  // At the left edge of the print only the low roof and boards are visible.
  k.push(204.12,0,11.63,.32)
  for(let i=0;i<9;i++)k.box(0,.154+i*.268,.13,4.212,.254,.166,i%2?0x936543:0x815b42)
  for(let i=0;i<9;i++)k.box(2.06,.154+i*.268,-.82,.166,.251,2.1,i%2?0x936543:0x815b42)
  for(const s of sides){
   k.box(s*2.013,1.209,.21,.157,2.511,.219,wood)
   k.box(s*1.037,2.686,-.72,2.431,.137,2.415,iron,-s*.354)
  }
  k.pop()
  k.box(205.56,.248,-1.053,.481,.467,.481,wood)
  citizen(k,y,205.56,-1.053,1.19,42,'sit')
  for(const [u,v,a,id] of [[207.6,2.2,-1.69,33],[207.9,1.14,1.65,14],[206.1,.37,-1.61,21],[204,-.91,2.37,45],[201.8,-1.85,.57,15],[194,-2.16,-.51,13],[186,-3.22,.84,30],[189,-4.14,1.4,6],[183,1.1,.04,42],[186,.94,-.39,43]])citizen(k,y,u,v,a,id)
  for(const [u,v,a,id,act] of [[206,3.767,1.62,14],[206,2.63,-1.355,6],[207,1.37,.017,13],[205,1.17,.77,11],[203.2,-.291,.716,8],[206.3,-3.27,-1.29,30,'read'],[208,-4.634,.637,4,'shade'],[209,-5.97,.11,7,'stripe'],[204,-5.359,.66,31],[195,-.139,1.18,12],[196,-.868,-1.31,10],[191,2.31,.16,39],[172,8.07,1.68,16],[183,-9.58,3.2,23],[157,15.9,-1.46,32],[158,21.21,.2,38],[166,-19,0,5],[160,14,.67,45]])citizen(k,y,u,v,a,id,act)
  k.pop()
  for(let [i,[u,v,a]] of [[210,11.32,1.427],[221.18,3.92,-.073],[226.92,-8.84,-1.669],[208,-14,-1.655],[162,3.67,-.23]].entries())droshky(k,y,u,v,a,3+i)
 }else if(y===1912){
  lines(k)
  // Isolated pale pole on the near side of the turn, beside the car.
  k.part('t',199.7,3.586,-3.1,.342,7.172,.342,0xd1bb93)
  k.part('c',199.7,.613,-3.1,.38,1.226,.38,0x645346)
  for(let h of [6.82,7.16])k.box(199.7,h,-3.1,.088,.071,.68,iron)
  k.rod([199.7,6.83,-3.1],[206.1,7.15,-7.62],.026,iron)
  for(const [u,v,a,id] of [[178,3.64,1.3,45],[179,1.12,-.2,49],[180.2,.26,2.9,44],[179.2,-1,2.04,65],[178.9,-6.8,1.33,26],[178.26,-8.55,-1.4,16],[180,-17.8,.51,18],[168.7,-10.88,-1.1,19],[203,12.43,1.1,27],[193.7,8.22,-2.5,26],[203.1,11.02,-.08,22],[-.39,3.05,2.4,33],[7.53,3.74,-1.09,21]])citizen(k,y,u,v,a,id)
  for(const [u,v,a,id,act] of [[171,5.63,.65,6],[169,5.02,1.967,12],[166,7.88,.17,4],[181,2.1,2.67,1],[168,-6.534,2.14,8],[180,-19.35,.09,14],[165,-4.34,1.24,18],[168.5,-19.02,.16,13],[202,14.67,-.18,21],[171,-18.52,-2.14,42],[3.64,4.78,1.3,1],[6.88,2.78,1.92,22],[6.21,3.16,2.4,39],[-7.24,-7.44,1.37,11],[-10.37,-7.04,2.36,5],[-5.7,-9.6,1.51,30],[-5.31,-11.27,2.72,35,'read'],[4.13,-13.7,2.64,6]])citizen(k,y,u,v,a,id,act)
  for(let [i,[u,v,a]] of [[169.9,-12.93,1.423],[201.87,-5.15,-1.13],[217.69,-8.54,.255],[208.3,-5.79,-1.43],[168.9,-21.04,1.6],[200.6,18.22,1.55],[3.33,-7.48,1.76]].entries())droshky(k,y,u,v,a,4+i)
 }
}
