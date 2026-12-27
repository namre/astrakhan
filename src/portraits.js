import catalog from './encounters.json'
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
// A likeness, a scene and a known address are independent pieces of evidence.
export const likenesses={...portraits}
for(const r of catalog.people){
 const {id,year,role,pose,image}=r
 if(image)likenesses[id]=image
 if(!pose)continue
 const [x,z,yaw,y]=pose
 portraits[id]={...image,x,z,yaw,y,year,role}
}
export const atYear={}
for(const [id,p] of Object.entries(portraits))(atYear[p.year]??=[]).push({id,...p})
const ivory=0xfff0d7,ink=0x291e21,brass=0xc79045,leather=0x743923
// A static miniature in the period mesh. Local +X is the face, +Z the right hand.
export function historicFigure(k,year){
 for(const p of atYear[year]||[])miniature(k,p)
}
function miniature(k,p){
 if(suits[p.id])return guest(k,p)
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

// Stationary street miniatures, with scale, palette, silhouette and attributes per sitter.
const suits={
 fleming:[0x512d35,0x542a1b,.98,'quill','locks'],
 myakishev:[0x95523d,0x5d3925,1.02,'rule','beard'],
 sampson:[0x2d2330,0x9c9382,1.04,'cross','robe'],
 chernetsov:[0x20404b,0x794329,.99,'sketch','sideburns'],
 shevchenko:[0x49453f,0x50342b,1,'sketch','cap'],
 palmov:[0x292a2c,0x593321,1.02,'cross','robe'],
 tetyushinov:[0x303936,0x867869,1.04,'watch','beard'],
 shalyapin:[0x252731,0x9a6037,1.1,'hat','wave'],
 velimir:[0x59644d,0x755537,1.02,'page','student'],
 vera:[0x3b6874,0x70442f,.96,'palette','bun'],
 vladimir:[0x6a4834,0x868481,1,'field','silver'],
 nansen:[0x544d46,0xb7ac94,1.04,'camera','silver'],
 menshov:[0x585167,0x49301d,1,'script','wave'],
 gaidai:[0x705038,0x343032,1.05,'script','glasses']
}
function guest(k,p){
 const [coat,hair,size,prop,style]=suits[p.id],skin=0xe5a476,dark=0x33262a
 const woman=style==='bun',priest=style==='robe',early=p.year<1800
 const robe=woman||priest||early&&style!=='locks',S=woman?.91:prop==='watch'?1.13:1
 const collar=early?0xdec29c:woman?0xe7d6a9:ivory
 k.push(p.x,p.y??.028,p.z,p.yaw-Math.PI/2-.23,size)
 k.shade(-.06,0,.78,.62,.016)
 for(const s of [-1,1]){
  const x=.047*s,z=.112*s
  k.part('r',x+.047,.058,z,.288,.11,.134,ink,0,-s*.12)
  k.rod([0,.92,z*.8],[x,.104,z],.157,style==='student'?coat:ink)
  if(early||style==='student')k.part('c',x,.265,z,.175,.397,.17,dark)
 }
 if(robe){
  const cloth=woman?0x263e50:coat
  k.part('t',-.031,.582,0,.618,.856,.737,cloth)
  k.part('t',-.031,.179,0,.623,.054,.744,woman?0x132937:priest?ink:leather)
  for(const z of [-.172,0,.172]){
   const x=z?.197:.255
   k.rod([x,.189,z],[x*.65,.949,z*.66],.028,cloth)
  }
 }else k.part('t',-.015,.822,0,.368,.406,.51*S,coat)
 k.part('w',0,1.17,0,.364,.572,.505*S,coat)
 k.egg(.051,1.205,0,.251,.477,.383*S,coat)
 k.part('c',.014,1.495,0,.169,.195,.16,skin)
 k.part('c',.02,1.456,0,style==='locks'?.465:.284,.083,style==='locks'?.54:.279,collar)
 for(const s of [-1,1]){
  k.rod([.14,1.446,s*.136],[.19,1.121,s*.025],woman?.052:.067,priest?brass:early?0xc99758:dark)
  k.egg(.14,1.419,s*.074,.132,.096,.137,collar)
 }
 k.part('c',0,1.003,0,.39,.066,.512*S,priest?coat:woman?0x9d522a:leather)
 for(let j=0;j<5;j++)k.egg(.184,1.325-j*.073,0,.023,.023,.023,brass)
 if(prop==='hat'||prop==='sketch'||prop==='script')k.egg(.198,1.393,0,.043,.125,.061,prop==='hat'?0x832930:0x193443)
 k.push(.019,1.638,0,.144)
 k.egg(-.013,.018,0,.293,.344,.284,skin)
 k.egg(.055,-.036,0,.191,.221,.229,skin)
 k.egg(.149,-.017,0,.062,.088,.054,skin,.17)
 k.egg(.144,-.083,0,.019,.016,.072,0x943f38)
 k.egg(-.068,.056,0,.226,.301,.304,hair)
 if(style!=='silver')k.egg(.009,.141,0,.292,.122,.289,hair)
 if(woman)k.egg(-.171,.087,0,.148,.154,.174,hair)
 const beard=priest||style==='beard'||p.id==='vladimir'
 if(beard)k.part('t',.075,-.164,0,.178,priest?.264:.167,.202,hair,.22)
 for(const s of [-1,1]){
  k.egg(-.001,-.017,s*.143,.055,.091,.032,skin)
  k.egg(.128,.009,s*.054,.026,.021,.019,ink)
  k.egg(.124,.044,s*.053,.023,.016,.066,style==='silver'?dark:hair,0,s*.28,-.087*s)
  k.egg(.015,.071,s*.127,.112,.12,.052,hair)
  if(beard||style==='cap'||p.id==='nansen'||style==='locks')k.egg(.147,-.058,s*.041,.037,.039,.103,hair,0,s*.21,s*.34)
  if(style==='locks'||style==='sideburns'||beard||woman)for(let j=0;j<3;j++)
   k.egg(-.067+.036*j,.037-.047*j,s*.131,style==='locks'?.201:.109,style==='locks'?.253:.121,.076,hair,.35)
  if(woman||style==='wave'||style==='student')for(let j=0;j<3;j++)k.egg(.078,.149-j*.012,s*(.033+.038*j),.137,.113,.115,hair)
  if(style==='glasses'||p.id==='vladimir'){
   k.part('r',.139,.008,s*.065,.029,.084,.114,ink)
   k.part('r',.154,.008,s*.065,.012,.061,.092,0x718283)
   k.rod([.14,.033,s*.126],[-.008,.041,s*.151],.012,ink)
  }
 }
 if(style==='student'||style==='cap'||priest){
  const high=priest?.266:style==='cap'?.187:.089
  k.part('c',0,.159+high*.46,0,.35,high,.332,style==='cap'?dark:priest?ink:coat)
  k.part('c',0,.162,0,.354,.028,.339,priest?brass:ink)
  if(style==='student')k.egg(.134,.147,0,.205,.034,.261,ink)
 }
 k.pop()
 const camera=prop==='camera'||prop==='field'
 const low=prop==='hat'||prop==='palette'||prop==='watch'
 const hands=[[.28,low?.915:1.078,-.193],[.31,low?1.082:1.166,.152]]
 for(const s of [-1,1]){
  const elbow=[.041,1.079,s*.283*S],shoulder=[0,1.375,.207*s*S],hand=hands[s===1?1:0]
  k.egg(...shoulder,.166,.167,.171,coat)
  k.rod(shoulder,elbow,.158,coat)
  k.egg(...elbow,.146,.147,.147,coat)
  k.rod(elbow,hand,.137,coat)
  k.rod(hand.map((v,i)=>.85*v+.15*elbow[i]),hand,.123,collar)
  k.egg(...hand,.108,.103,.096,skin)
 }
 if(camera){
  for(const s of [-1,1])k.rod([0,1.48,s*.121],[.314,1.12,s*.121],.019,leather)
  k.part('r',.315,1.125,-.018,.157,.189,.3,dark)
  for(const s of prop==='field'?[-.094,.064]:[-.018]){
   k.part('c',.43,1.133,s,.119,.133,.119,ink,Math.PI/2)
   k.egg(.499,1.133,s,.021,.096,.096,0x527080)
  }
 }else if(prop==='palette'){
  k.egg(.323,.937,-.201,.296,.033,.41,0xb87e44)
  ;[0xb91d29,0xf4c654,0x296a7b,ivory].forEach((c,j)=>k.egg(.4,.96,-.308+.066*j,.05,.024,.054,c))
  k.rod([.29,.96,.177],[.36,1.38,.074],.014,leather)
  k.egg(.36,1.38,.074,.027,.077,.028,0xa02531)
 }else if(prop==='hat'){
  k.part('c',.314,.87,-.223,.43,.031,.351,ink)
  k.part('c',.314,.778,-.223,.272,.174,.26,ink)
 }else if(prop==='watch'){
  k.rod([.177,1.27,.099],[.208,1.13,.028],.014,brass)
  k.rod([.208,1.13,.028],[.327,1.087,.152],.014,brass)
  k.egg(.35,1.126,.149,.046,.109,.111,brass)
  k.egg(.372,1.126,.149,.015,.082,.084,ivory)
  k.rod([.224,.022,-.23],[.28,.97,-.196],.031,leather)
  k.egg(.28,.976,-.196,.061,.057,.091,brass)
 }else if(prop==='cross'){
  k.rod([.174,1.394,0],[.202,1.197,0],.014,brass)
  k.rod([.202,1.196,0],[.211,1.064,0],.027,brass)
  k.rod([.21,1.157,-.049],[.21,1.157,.049],.024,brass)
  k.box(.302,1.086,-.091,.084,.284,.22,leather)
  k.box(.35,1.086,-.091,.014,.242,.185,0x854020)
  k.rod([.362,1.163,-.09],[.362,1.009,-.09],.019,brass)
  k.rod([.362,1.115,-.146],[.362,1.115,-.034],.019,brass)
 }else{
  k.push(.307,1.128,-.048,0,1,-.44)
  k.box(0,0,0,.039,.317,.377,prop==='script'?0x7d3439:leather)
  k.box(.022,0,0,.011,.281,.34,ivory)
  for(let j=0;j<5;j++)k.box(.031,.085-j*.037,-.015,.009,.009,.243,0x946549)
  k.pop()
  k.rod([.274,1.065,.104],[.392,1.335,.207],.016,leather)
  if(prop==='quill')k.egg(.397,1.382,.224,.042,.174,.071,ivory,-.45)
  if(prop==='rule')k.rod([.281,1.019,-.204],[.344,1.263,.328],.046,0xcb9849)
 }
 k.pop()
}
