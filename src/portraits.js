// Fixed points on the city model, distinct from the area framed by the overview.
// The paintings often postdate the narrated incident. Dates belong to the image.
export const portraits={
 kustodiev:{year:1896,x:721,z:-124,yaw:-.29,role:'Художник',file:'Kustodiev_self_portrait.jpg',credit:'Борис Кустодиев. Автопортрет, 1912. Галерея Уффици, Флоренция.',focus:'56% 26%'},
 dogadin:{year:1918,x:1140,z:-341.5,yaw:-.3,role:'Коллекционер',file:'Dogadin_PV.jpg',credit:'Павел Догадин. Фотография до 1919 года. Автор неизвестен.',focus:'50% 24%'},
 pallas:{year:1793,x:678,z:10,yaw:1.31,role:'Натуралист',file:'Peter_Simon_Pallas._Stipple_engraving_by_A._Tardieu_after_hi_Wellcome_V0004437.jpg',credit:'Амбруаз Тардьё. Пётр Симон Паллас. Пунктирная гравюра. Wellcome Collection, V0004437.',license:true,focus:'50% 36%'},
 dumas:{year:1858,x:407,z:58,yaw:-1.72,role:'Писатель',file:'CFP_Dumas,_Alexandre_(père)_(2)_(cropped).jpg',credit:'Александр Дюма-отец. Фрагмент коллекционной карточки Félix Potin. Издание около 1898 года.',focus:'50% 6%'},
 varvatsi:{year:1810,x:103.370,z:596.925,y:.26,yaw:1.55,role:'Купец и меценат',file:'Ioannis_varvakis.jpg',credit:'Портрет Ивана Варваци. Приписывается Владимиру Боровиковскому.',focus:'53% 19%'},
 // Main deck of the Friedrich. Local (3.7, 2.58, -1.6) at yaw .596.
 olearius:{year:1636,x:-362.836,z:-142.4,y:2.67,yaw:.596,role:'Секретарь посольства',file:'Adam-Olearius.jpg',credit:'Юрген Овенс. Портрет Адама Олеария, придворного библиотекаря в Готторпе. Частное собрание.',focus:'50% 20%'}
}
export const atYear=Object.fromEntries(Object.entries(portraits).map(([id,p])=>[p.year,{id,...p}]))
const ivory=0xfff0d7,ink=0x291e21,brass=0xc79045,leather=0x743923
// A static miniature in the period mesh. Local +X is the face, +Z the right hand.
export function historicFigure(k,year){
 const p=atYear[year]
 if(!p)return
 const {id}=p,artist=id==='kustodiev',owner=id==='dogadin',traveller=id==='olearius',
  merchant=id==='varvatsi',writer=id==='dumas',scholar=id==='pallas'
 const coat=artist?0x303f54:writer?0x392c37:owner?0x2a3743:scholar?0x304c47:merchant?0x173446:0x322930
 const trim=artist?0x1e2b39:owner?0x161e2e:merchant?0x9c3622:scholar?0x243330:0x211d26
 const hair=artist?0x99572c:writer?0xb39c89:scholar?0xb4a394:traveller?0x77523c:0x372525
 const skin=writer?0xbd7853:merchant?0xc68859:0xe9a46e
 const stout=writer||merchant,S=stout?1.19:1,w=.207*S
 const sides=[-1,1]
 k.push(p.x,p.y??.028,p.z,p.yaw-Math.PI/2-.35,writer?1.08:artist?.985:1)
 k.shade(-.06,0,.76,.62,.016)
 for(const s of sides){
  const z=s*.115*S,x=s*.064
  k.rod([0,.9,z*.8],[x,.115,z],.153*S,artist?0x283244:trim)
  k.part('r',x+.046,.063,z,.294,.124,.129,ink,0,-s*.13)
  k.part('c',x,.175,z,.145,.226,.143,ink)
  if(traveller){
   k.egg(0,.667,z,.25,.51,.224,coat)
   k.part('w',x,.332,z,.177,.14,.18,0x56352c)
  }
 }
 const hem=artist?.59:traveller?.75:owner?.69:.47
 k.part('t',-.024,(hem+1.02)/2,0,.376*S,1.02-hem,.517*S,coat)
 k.part('w',0,1.18,0,.35*S,.554,.508*S,coat)
 k.egg(.048,1.114,0,.277*S,.562,.338*S,scholar?0xab7143:merchant?0x912f1f:artist?coat:owner?0x1e2732:writer?0x765540:coat)
 k.part('w',.042,1.352,0,.313*S,.213,.326*S,artist?coat:ivory)
 k.part('c',0,1.49,0,.159,.18,.166,skin)
 k.part('w',.005,1.478,0,.216,.083,.236,artist?trim:ivory)
 for(const s of sides){
  if(!artist){
   k.rod([.147*S,1.451,s*.145*S],[.181*S,1.031,s*.054*S],.067,trim)
   k.rod([.148*S,1.419,s*.137*S],[.152*S,1.36,s*.17*S],.082,trim)
  }
  if(traveller)k.egg(.166,1.386,.055*s,.106,.216,.129,ivory,.27,0,s*.16)
  if(writer||owner)k.egg(.184*S,1.413,.054*s,.062,.083,.131,ink,0,0,s*.28)
  if(merchant)k.rod([.161,1.454,.139*s],[.211,1.26,s*.052],.017,brass)
 }
 if(writer||owner)k.egg(.205*S,1.411,0,.053,.058,.056,ink)
 for(let i=0;i<5;i++)k.egg((.18+Math.sin(i*.68)*.012)*S,1.297-.082*i,0,.022,.023,.023,owner?0xb5a795:brass)
 if(merchant||scholar)k.egg(.222*S,1.251,-.093,.031,.067,.067,brass)
 if(artist)k.box(.132,1.472,0,.032,.048,.12,0xeee9d3)
 // Face, hairline and profile
 k.push(.016,1.632,0,.19,1,artist?.04:-.024)
 k.egg(-.014,.016,0,.307,.341,.282*S,skin)
 k.egg(.059,-.048,0,.183,.209,.226*S,skin)
 k.egg(.14,-.018,0,.073,.092,.057,skin,.17)
 k.egg(.147,-.079,0,.017,.013,.075,0x893f34)
 k.egg(-.073,.055,0,.242,.303,.306*S,hair)
 if(!scholar&&!merchant)k.egg(-.004,.145,0,.279,.129,.288*S,hair)
 for(const s of sides){
  k.egg(-.014,-.025,s*.142*S,.059,.089,.036,skin)
  k.egg(.128,.009,s*.054*S,.026,.021,.019,ink)
  k.egg(.124,.041,s*.058*S,.023,.018,.069,artist?leather:ink,0,s*.26,-.11*s)
  k.egg(.015,.057,s*.127*S,.112,.129,.052,hair)
  if(!artist&&!merchant)k.egg(.144,-.061,s*.041,.031,.034,.099,scholar?0x544536:writer?0x49332b:hair,0,s*.19,s*.25)
  if(scholar||traveller)for(let j=0;j<4;j++)k.egg(-.095-.016*j,.031-j*.056,s*(.13+.009*j),.212,.127,.106,hair,.2)
  if(merchant)k.egg(.013,-.009,s*.133*S,.062,.143,.032,hair)
 }
 if(traveller)k.part('t',.103,-.136,0,.096,.116,.088,0x553623)
 if(writer){
  for(let n=0;n<16;n++){
   const a=n*Math.PI/8
   k.egg(-.043+.119*Math.cos(a),.141+.023*Math.sin(5*a),.151*Math.sin(a),.117,.151,.126,n%3?hair:0xcebcab)
  }
  k.egg(.119,-.134,0,.069,.061,.079,0x49332b)
 }
 if(artist||owner)for(let i=0;i<4;i++)k.egg(.094,.117+i*.015,-.069+i*.039,.107,.079,.153,hair,.1,0,-.34)
 k.pop()
 // Individual props and fixed poses.
 const hands=artist?[[.147,.817,-.292],[.307,1.099,.185]]:
  writer?[[.222,1.116,-.207],[.324,1.297,.325]]:
  merchant?[[.18,.812,-.236],[.321,1.015,.255]]:
  owner?[[.232,.979,-.19],[.226,.954,.133]]:
  [[.307,1.13,-.171],[.318,1.217,.134]]
 for(const s of sides){
  const shoulder=[0,1.379,s*w],elbow=[.031,1.094,s*(w+.067)],hand=hands[s===1?1:0]
  k.egg(...shoulder,.163,.167,.168,coat)
  k.rod(shoulder,elbow,.161,coat)
  k.egg(...elbow,.143,.149,.153,coat)
  k.rod(elbow,hand,.131,coat)
  k.rod(hand.map((v,i)=>.86*v+.14*elbow[i]),hand,.125,ivory)
  k.egg(...hand,.113,.11,.094,skin)
 }
 if(artist){
  k.part('r',.06,.806,-.291,.529,.383,.062,leather,-.11)
  k.box(.068,.822,-.327,.461,.325,.01,0xd1a369,-.11)
  k.box(.067,.81,-.339,.054,.394,.012,0x50302c,-.11)
  k.rod([.251,1.025,.211],[.397,1.27,.155],.014,0x813223)
 }else if(merchant){
  k.rod([.34,1.022,.259],[.417,.007,.255],.029,leather)
  k.egg(.341,1.056,.251,.079,.055,.064,brass)
 }else if(owner){
  k.box(.224,.905,-.02,.054,.355,.49,leather,-.19)
  k.box(.257,.899,-.02,.018,.316,.452,brass,-.19)
  k.box(.27,.892,-.02,.018,.269,.405,0x406367,-.19)
  k.egg(.281,.9,-.02,.012,.08,.08,brass)
 }else{
  k.push(writer?.26:.319,writer?1.14:1.175,writer?-.189:-.041,writer?.52:0,1,writer?-.35:-.72)
  const width=traveller?.44:.301
  if(scholar)k.box(.009,0,0,.041,.272,width+.027,leather)
  k.box(0,0,0,.021,.246,width,ivory)
  if(traveller){
   for(const s of sides)k.part('c',0,0,s*.215,.058,.267,.058,ivory)
   for(let j=0;j<7;j++)k.box(.014,.047*Math.sin(j),-.14+j*.047,.003,.009,.071,0x537a83,0,0,-.81*Math.cos(j))
  }else for(let j=0;j<5;j++)k.box(.033,.073-j*.023,0,.004,.006,width*.64,0x8e724a)
  k.pop()
  if(scholar||writer){
   const [x,y,z]=hands[1]
   k.rod([x-.02,y-.046,z],[x+.062,y+.166,z+.04],.012,leather)
   k.egg(x+.059,y+.15,z+.036,.05,.148,.023,ivory,-.39)
  }
 }
 k.pop()
}
