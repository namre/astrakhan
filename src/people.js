import {PI,TAU,sin,cos,cream,gold,black,leather,boots,sides,hash,mod} from './kit'
// What the street wore, by era. Hats, cuts and heads are [name,weight] pairs.
// Sources: Hommaire de Hell about 1840, Shtylko 1896, Nansen's photographs 1925.
// They name garments, not dyes or shares: all colours and weights are условно.
// skirt: share of women in skirts, and skirt length from the waist in metres.
// blouses: women's cuts. hose: stockings, else dark wool. full: long beards.
// old: hem braid, coloured hats and guards in caftans. sash: cloth belts.
// high: share of men in high boots. short: share of bare forearms.
const white=0xf1e8d6,wool=0x4a4038
const wardrobe={
 // Before 1700. Long caftans; Russian headgear is условно.
 0:{blouses:['shirt'],full:1,old:true,sash:true,
  men:[0xa65a34,0x7c6a4a,0x3f6266,0xb58a4c,0x8a3b30,0x5c6246,0xcbb994],women:[0xe6d9bd,0xa4482f,0x4c6a62,0xb98a45,0x7d3f3a],
  skirts:[0x7a3b32,0x8c6a3c,0x44585a,0xd9c9a6],legs:[0x5a4a3a,0x463d38],shoes:[boots,0x5b3b28],high:.8,beard:.8,short:0,
  hats:[['fur',.45],['kolpak',.4],['',.15]],cuts:[['caftan',.8],['shirt',.2]],heads:[['scarf',1]],scarves:[white,white,0xe0c79a],skirt:[1,.78]},
 // 1700s. No description of Astrakhan street dress found: all условно.
 1700:{blouses:['shirt'],full:1,old:true,
  men:[0x6d6350,0x4f5b66,0x8a5a3a,0x5d6a4c,0x9c8a68,0x75403a],women:[0xd9cbb0,0x8f4a3c,0x5a6f78,0xa98a56],
  skirts:[0x5d4444,0x7b5a3a,0x3f5560,0x8c7a5a],legs:[0x4a4038,0x6a5c48],shoes:[boots,0x4a3024],high:.65,beard:.55,short:0,
  hats:[['fur',.25],['kolpak',.2],['slouch',.3],['',.25]],cuts:[['caftan',.6],['shirt',.4]],heads:[['scarf',.95],['bun',.05]],scarves:[white,0xd8b98a],skirt:[1,.77]},
 // White felt with a pointed crown, peaked caps, tall lambskin. Townsmen's top hats stay rare.
 1800:{blouses:['shirt'],full:1,
  men:[0x3f4a58,0x6b5a44,0x8c8068,0x4d5a48,0x7a4636,0xd8cbb0,0x57525a],women:[0xd6c4a4,0x7c4450,0x4b6b74,0xa8764c,0x6c6a4c],
  skirts:[0x5a3a48,0x3f4f60,0x7a5640,0x5c6048],legs:[0x48403a,0x5e5444,0x3a3c44],shoes:[boots,0x4a3024],high:.55,beard:.5,short:0,
  hats:[['felt',.3],['cap',.34],['lamb',.14],['top',.04],['',.18]],cuts:[['shirt',.35],['coat',.4],['jacket',.25]],heads:[['scarf',.92],['bun',.08]],scarves:[white,white,0xc9a07a],skirt:[1,.77]},
 // Nikolskaya, 1896: dark peaked caps, jackets, a white headscarf.
 1860:{blouses:['shirt'],
  men:[0x33363e,0x4a4038,0x2f3d4a,0xddd2bc,0x5a4a3e,0x3b3a36,0x6f3b34,0x55584e],women:[0xe2d5bc,0x8a4a4c,0x4d6478,0x9a7a52,0x60705c,0x7a5870,0xb98a64,0xc45c37],
  skirts:[0x693849,0x3c4654,0x6a5240,0x4c5648],legs:[0x34343a,0x443a34,0x2e3138],shoes:[boots,black],high:.45,beard:.42,short:0,
  hats:[['cap',.66],['flat',.12],['lamb',.05],['slouch',.05],['top',.03],['',.09]],cuts:[['jacket',.5],['shirt',.32],['coat',.18]],heads:[['scarf',.85],['bun',.15]],scarves:[white,white,white,0xb98c78],skirt:[1,.76]},
 // Nansen, 1925: flat caps, a hat with a drooping brim, loose shirts, high boots.
 1918:{blouses:['shirt'],
  men:[0xe3dac6,0x6b6a58,0x4a4a48,0x8a8066,0x3f4a56,0xc9bda2,0x5e4638],women:[0xe8dcc6,0x9c4a40,0x5d7484,0xb59a6e,0x76805e],
  skirts:[0x4a4650,0x6a4a3e,0x55604e,0x3e4c5a],legs:[0x4c463c,0x3a3c40,0x5c5444],shoes:[boots,black],high:.65,beard:.2,short:.12,
  hats:[['flat',.5],['slouch',.16],['cap',.12],['',.22]],cuts:[['shirt',.65],['jacket',.35]],heads:[['scarf',.7],['bun',.12],['bob',.18]],scarves:[white,white,0xb5483a,0xcdb489],skirt:[1,.64]},
 // No street sources from here on: условно.
 1930:{blouses:['tee','tucked'],hose:0xb98d6c,
  men:[0xe9e3d4,0x5b6470,0x6e6654,0x3f4650,0xc4b99c,0x4e5a4c],women:[0xe9dcc8,0x7c93a6,0xb0604e,0x8a9a72,0xc8a068,0x59657c],
  skirts:[0x3f4656,0x5c4a44,0x6b7262,0x33424c],legs:[0x4a4a4c,0x5c5648,0x343a46],shoes:[black,0x4a3024],high:.22,beard:.05,short:.25,
  hats:[['flat',.42],['slouch',.13],['',.45]],cuts:[['tucked',.4],['shirt',.2],['jacket',.4]],heads:[['scarf',.4],['bob',.4],['bun',.2]],scarves:[white,0xb5574a,0x8fa3b0],skirt:[1,.6],dress:.5},
 // Pressed trousers, light collared shirts, plain knee-length dresses.
 1960:{blouses:['tee','tucked'],hose:0xb98d6c,
  men:[0xf0ece0,0xbcd0dc,0x6a7078,0xd9c79c,0x5a4a42,0xa9b89a,0x3f4c60],women:[0xe2784f,0xf0dfb8,0x5a8fae,0xd9a13c,0xc65a72,0x6fa088,0xf2efe6],
  skirts:[0x4a5468,0x7a4a42,0x5c6a58,0xb8a27a],legs:[0x6a625a,0x4e5058,0x7a6c54,0x3a4250],shoes:[black,0x5a3a28],high:0,beard:.04,short:.55,
  hats:[['flat',.12],['slouch',.04],['',.84]],cuts:[['tucked',.68],['jacket',.32]],heads:[['bob',.6],['bun',.24],['scarf',.16]],scarves:[0xd9886a,0xe8dcc0,0x8fb0c0],skirt:[.92,.5],dress:.65},
 1992:{blouses:['tee'],hose:0xb98d6c,
  men:[0x2f3036,0x6a3f5c,0x3f6a6a,0x8a8d90,0x34507a,0xa33f3a],women:[0x7a4a78,0x2f3036,0xd8d2c8,0xb8404a,0x4a7a8c],
  skirts:[0x2c2c34,0x4a3f4a,0x6a5a4a],legs:[0x4c6a90,0x2c2e36,0x39527a,0x5a5a5c],shoes:[black,0xe4e2dc],high:0,beard:.06,short:.35,
  hats:[['ball',.12],['flat',.06],['',.82]],cuts:[['tee',.42],['jacket',.43],['tucked',.15]],heads:[['long',.45],['bob',.4],['bun',.1],['scarf',.05]],scarves:[0xb0a090],skirt:[.42,.4],dress:.2},
 // T-shirts worn loose, slim jeans, shorts, trainers, backpacks.
 2010:{blouses:['tee'],hose:0xb98d6c,
  men:[0x24262c,0xf4f4f2,0x8d959c,0x2f4a6a,0x5f7058,0xd8d4c8,0xc23b34,0x46505a],women:[0xf4f4f2,0x24262c,0xe3a7ae,0x9fb8a4,0xc9b8dc,0xd9c7a8,0x3f7f8c],
  skirts:[0x24262c,0xb9a58a,0x8a9a86],legs:[0x23252b,0x35506f,0x6f8fae,0x4a4e54,0xb3a588],shoes:[0xf6f6f4,0xf6f6f4,0x2a2b30],high:0,beard:.3,short:.75,
  hats:[['ball',.2],['',.8]],cuts:[['tee',.8],['tucked',.1],['jacket',.1]],heads:[['long',.55],['tail',.3],['bob',.15]],scarves:[white],skirt:[.25,.42],dress:.6,shorts:.24,pack:.26}
}
// API. person(k,id,year,t,steps=null,pose='',detail=true,coatColor=null,role=null)
// role: a key of `roles`, or null for a passer-by of the year. Any other name throws.
//  cabman carter porter persian tatar tatarwoman kazakh kalmyk cherepakha fisherman watercarrier
//  A role fixes the sex and always dresses for 1860-1917; id varies colours, hat, beard and face.
// pose: 'load' a sack on the back, walks with steps, stands with null. 'stand' at ease,
//  'talk' one hand slowly moving: both with steps null. The other poses work with roles too.
// cart(k,id,y,t,path,cargo,harness,{animal,driver,load}) in animals.js:
//  animal 'horse' 'camel' 'bull'; driver is a role; load 'sacks' 'barrel' 'carriage' 'droshky' 'bales' 'melons'.
//
// Fields override the wardrobe of 1860. looks: whole outfits, one picked by id.
// men: null is a bare chest. belt, band: sash and hat band. dye: beard colour.
// dark: hat colours. caps: cloth of the hat. stripes, bands: pattern colours.
// Facts are quoted in research.md. All shades, shares and anything marked are условно.
export const roles={
 // Summer uniform as described: white overall, yellow belt and hat band. The red or
 // blue kaftan belongs to the colder months, and the city is always in summer.
 cabman:{men:[0xf0e9d9,0xe6dcc6],belt:[0xdca62f],band:0xdca62f,hats:[['cylinder',1]],cuts:[['kaftan',1]],beard:.75,full:1,high:1,dark:[black,0x3a322e]},
 // Most were Tatars, hence the skullcaps.
 carter:{men:[0x6b5d4a,0x4b4a48,0x8b7d62,0x59493c,0xb9aa8a],hats:[['cap',.45],['skullcap',.55]],cuts:[['shirt',.7],['jacket',.3]],
  caps:[0x2f3438,0x4a2f33,0x33443c],legs:[0x4a4038,0x3a3a40,0x6a5c48],high:.6,beard:.5},
 // Barefoot, almost unclothed in summer. Drawers, sash and felt cap are условно.
 porter:{men:null,barefoot:true,shorts:1,high:0,short:1,hats:[['skullcap',.75],['',.25]],cuts:[['none',1]],
  caps:[0x8a7458,0x5a4a3c,0xb8a684],legs:[0x5d6a78,0xcdbf9f,0x6d5a48,0x8a8272],belt:[0x7d3f36,0x3f5560,0xb79a62],beard:.6},
 // Dyed beard as described in 1902. Robe and hat shape are условно.
 persian:{men:[0x4a5340,0x6a4a34,0x37465a,0x7a6a50,0x54404a],hats:[['tall',1]],cuts:[['robe',1]],dark:[black,0x2e2622],
  belt:[0xd8cbb0,0x8a4a3a,0x5d7464],dye:[0x6e2436,0x5f2140,0x7d2c30],beard:1,full:1,high:0,shoes:[0x5a3626,black]},
 tatar:{men:[0x7a4038,0x3f5a58,0x6a5a3c,0x4a4a66],stripes:[0xd8bd84,0xcfc4a8,0xc08a4a],hats:[['lamb',1]],cuts:[['robe',1]],
  dark:[black,0x2e2a2c],belt:[0x8a4a3a,0x3f4a52,0xc0a060],beard:.7,high:.5},
 // After one portrait: karakul hat, white veil, patterned dress. Townswomen without the hat are условно.
 tatarwoman:{woman:true,women:[0x8c3f4e,0x3f6a68,0xa5703a,0x5a4a72],heads:[['karakul',.35],['veil',.65]],scarves:[0xf3ecdf],
  dress:1,bands:[0xe3c07a,0xd9d0b8,0xc4574a],dark:[black]},
 // Steppe people in town. Garments and hats are условно; only "richly dressed" is on record.
 kazakh:{men:[0x5a4a3a,0x3f4c5a,0x7a6848,0x6a3a34],hats:[['fur',.5],['kalpak',.5]],cuts:[['robe',1]],caps:[0x7a3a34,0x3f5560,0x6a5c40],
  dark:[0x4a382c,0x2e2622],belt:[leather],beard:.4,high:1},
 kalmyk:{men:[0x34506a,0x7a3a30,0x5a5a44,0x6a5238],hats:[['tassel',1]],cuts:[['robe',1]],caps:[0xc79a3c,0xb5823a],
  dark:[0x2e2622,black],belt:[0xa8503c,0xc79a3c,0x3a4650],beard:.12,high:1},
 // Brightly dressed. The dyes are условно.
 cherepakha:{woman:true,women:[0xc8402f,0xd98a2c,0x2f7f7a,0xb63a68],skirts:[0x2f5f8a,0xb8462f,0x3f7a4a,0x8a3a6a],heads:[['scarf',1]],
  scarves:[0xe8b23a,0xd8483a,0xf0e2c0,0x3f8f8a],dress:0,bands:[0xf0cf6a,0xf0e6d0]},
 fisherman:{men:[0xd9ceb4,0xa8916a,0x7a6a58,0x8a4238,0x5a6a70],hats:[['cap',.7],['flat',.3]],cuts:[['shirt',1]],high:1,beard:.5},
 watercarrier:{men:[0x8a7f6a,0xc9bd9f,0x5c6468,0x6e5a46],hats:[['cap',.7],['slouch',.3]],cuts:[['shirt',.75],['jacket',.25]],high:.8,beard:.6}
}
const outfits={}
function outfit(role,r){
 const list=outfits[role]??=(()=>{
  const own=roles[role];if(!own)throw Error('no role '+role)
  return (own.looks||[{}]).map(look=>({...wardrobe[1860],...own,...look}))
 })()
 return one(list,r)
}
const starts=Object.keys(wardrobe).map(Number).reverse()
export function eraOf(year){return starts.find(from=>year>=from)??0}
// Length below the waist, belt, front (o: open over a shirt, b: braid), collar.
const cuts={robe:[.7,1,'o',1],kaftan:[.67,1,'',1],none:[0,1,'',0],caftan:[.48,1,'b',1],coat:[.5,0,'o',1],shirt:[.25,1,'',1],jacket:[.24,0,'o',1],tucked:[0,1,'',1],tee:[.17,0,'',0]}
const faces=[0xe8a475,0xbc7751,0xeabc8c,0xcc8b63,0x9b6244,0xe6a376]
const hairs=[0x34231e,0x533023,0xa86f38,0x2a2022,0x70462f,0x8d8378]
const one=(list,r)=>list[Math.floor(r*list.length)]
function pick(list,r){for(const [name,w] of list)if((r-=w)<0)return name;return list[0][0]}
// The same few hundred people are drawn over and over: keep their throws of the dice.
const dice=new Map()
function chance(id,n){
 let a=dice.get(id)
 if(!a){if(dice.size>5000)dice.clear();dice.set(id,a=Float64Array.from({length:23},(_,n)=>hash(id*1.37+n*7.1)))}
 return a[n]
}
const ankle=.092,toe=.17
// Cadence and arm swing differ by person. The pace always matches the distance.
function gait(id,steps,t){
 const walk=steps!==null,len=(id%3===1?1.08:1.16)+.1*chance(id,12)
 const p=walk?mod(steps/len+id*.274,1):0,f=t*1.6+id*5.6
 return {walk,len,p,f,swing:.19+.09*chance(id,13),hip:walk?.916-.026*cos(2*TAU*p):.89+.007*sin(f),lean:walk?-.045:.014*cos(f)}
}
// In the frame of the leaning chest, whose origin is the hip.
function loose(g,s){
 const a=g.walk?-s*cos(TAU*g.p)*g.swing:0
 return [g.walk?a+.03:.05,-.058+Math.abs(a)*.4,.262*s]
}
// handOf(id,steps,side,t=0): the free hand [x,y,z] in person()'s own frame, pose ''.
// side is -1 or 1, as in sides. t moves it only when steps is null. The year has no effect.
export function handOf(id,steps,side,t=0){
 const g=gait(id,steps,t),[x,y,z]=loose(g,side)
 return [x*cos(g.lean)-y*sin(g.lean),g.hip+x*sin(g.lean)+y*cos(g.lean),z]
}
// One leg at cycle position p. Stance is flat on the ground and moves back as
// fast as the body moves on; the heel then rises over a fixed toe; the rest is swing.
function stride(p,len){
 if(p<.5)return [len*(.25-p),ankle,0]
 const roll=Math.min(p,.6),a=.58*((roll-.5)/.1)**1.5
 const x=len*(.25-roll)+toe*(1-cos(a))+ankle*sin(a),y=ankle*cos(a)+toe*sin(a)
 if(p<=.6)return [x,y,-a]
 const v=(p-.6)/.4,w=1-v,e=v*v*(3-2*v)
 return [x+(len*.25-x)*e+.4*len*v*v*w,ankle+(y-ankle)*w*w+.05*sin(PI*v)*w+.036*sin(PI*v),-a*w*w*w+.22*sin(PI*v)*v]
}
function hat(k,kind,cloth,dark,band){
 if(kind==='fur'||kind==='kolpak'){
  if(kind==='fur')k.egg(-.02,.18,0,.268,.2,.262,cloth)
  else k.part('p',-.03,.265,0,.27,.27,.262,cloth,.09)
  k.part('c',-.02,.128,0,.306,.07,.296,dark)
 }else if(kind==='felt'){
  k.part('t',-.015,.132,0,.52,.035,.5,white);k.part('p',-.015,.255,0,.3,.24,.285,white)
 }else if(kind==='slouch'){
  k.part('t',-.01,.128,0,.47,.055,.43,dark);k.part('t',-.02,.19,0,.32,.13,.3,dark)
 }else if(kind==='cylinder'){
  // Low felt crown on a wide brim.
  k.part('c',-.02,.2,0,.285,.14,.275,dark);k.part('c',-.015,.127,0,.42,.024,.38,dark)
  k.part('c',-.02,.156,0,.297,.036,.287,band??0x6a5a48)
 }else if(kind==='tall')k.part('t',-.025,.23,0,.325,.26,.31,dark,.04)
 else if(kind==='kalpak'){k.part('t',-.02,.215,0,.31,.17,.3,white);k.part('c',-.02,.14,0,.33,.055,.32,dark)}
 else if(kind==='skullcap')k.part('c',-.03,.172,0,.262,.085,.25,cloth)
 else if(kind==='tassel'){
  k.part('c',-.02,.143,0,.295,.075,.285,dark);k.part('t',-.02,.215,0,.32,.09,.31,cloth);k.part('l',-.02,.275,0,.07,.05,.07,0xb8322c)
 }else if(kind==='lamb')k.part('c',-.02,.205,0,.284,.2,.274,dark)
 else if(kind==='top'){k.part('c',-.02,.185,0,.262,.12,.25,black);k.part('c',-.015,.124,0,.4,.02,.37,black)}
 else{
  if(kind==='ball')k.egg(-.022,.105,0,.284,.2,.272,cloth)
  else if(kind==='flat')k.part('t',-.005,.162,0,.342,.085,.324,cloth,-.1)
  else{k.part('c',-.02,.138,0,.28,.055,.27,black);k.part('t',-.012,.187,0,.35,.05,.33,cloth,0,0,PI)}
  k.box(.142,.118,0,kind==='ball'?.13:.085,.014,.18,kind==='cap'?black:cloth,-.2)
 }
}
function headdress(k,kind,hair,color,dark){
 if(kind==='veil'||kind==='karakul'){
  // Falls behind the shoulders; the face stays open.
  if(kind==='veil')k.egg(-.045,.08,0,.31,.28,.3,color)
  else k.part('c',-.015,.18,0,.29,.15,.28,dark)
  k.part('t',-.125,kind==='veil'?-.2:-.12,0,.32,kind==='veil'?.5:.66,.42,color,-.1)
 }else if(kind==='scarf'){
  k.egg(-.055,.076,0,.3,.272,.29,color);k.part('t',-.085,-.09,0,.25,.29,.31,color,-.16)
 }else if(kind==='long')k.egg(-.098,-.05,0,.15,.36,.226,hair)
 else if(kind==='bob')k.egg(-.066,.025,0,.23,.27,.286,hair)
 else if(kind==='tail'){k.part('l',-.15,.09,0,.08,.08,.08,hair);k.part('p',-.185,-.03,0,.085,.27,.1,hair,PI-.22)}
 else k.part('l',-.165,.09,0,.12,.13,.14,hair)
}
// A cone from the waist to the hem, wide enough for both legs and leaning after them.
// Its tip is hidden in the chest; a bent back needs it cut off at the waist.
function drape(k,legs,hip,l,cloth,trim,bent,stripes,bands,boot=.066){
 const waist=hip+.1,hem=waist-l,long=l>.55,up=long?.4:.28
 let f=long?.26:l>.3?.17:.12,b=-f
 // The farthest leg surface at height y, carried down the cone to the hem.
 const fit=(x,y,r)=>{const m=(waist-y+up)/(l+up);f=Math.max(f,(x+r)/m);b=Math.min(b,(x-r)/m)}
 for(const [knee,foot] of legs){
  if(knee[1]>hem)fit(knee[0],knee[1],.078)
  const [a,z,r]=knee[1]>hem?[knee,foot,long?boot:.1]:[[0,hip],knee,.08]
  if(z[1]<hem)fit(z[0]+(a[0]-z[0])*(hem-z[1])/(a[1]-z[1]),hem,r)
 }
 const c=(f+b)/2,R=(f-b)*(long?.615:.62),q=Math.min(.75,.128/R),len=Math.hypot(c,l),tall=bent?len:len/(1-q),rz=Math.atan2(c,l)
 const depth=long?Math.max(boot>.07?.56:.5,Math.min(.62,R*1.65)):R*2.24
 k.part(bent?'t':'p',c-sin(rz)*tall/2,hem+cos(rz)*tall/2,0,2*R,tall,depth,cloth,rz)
 const at=(a,v)=>{
  const x=c+R*cos(a)*cos(rz),y=hem+R*cos(a)*sin(rz)
  return [x+(c-sin(rz)*tall-x)*v,y+(hem+cos(rz)*tall-y)*v,depth/2*sin(a)*(1-v)]
 }
 if(stripes!=null)for(let i=0;i<8;i++)k.rod(at((i+.5)*PI/4,.012),at((i+.5)*PI/4,.68),.026,stripes,'b')
 if(bands!=null)for(const v of [.03,.16]){
  const m=[c-sin(rz)*tall*v,hem+cos(rz)*tall*v]
  k.part('c',...m,0,2.09*R*(1-v),.034,1.045*depth*(1-v),bands,rz)
 }
 if(trim!=null)k.part('c',c,hem+.012,0,2*R+.01,.028,depth+.01,trim,rz)
}
// Under this many pixels in a metre a person is shorter than a letter of the text:
// no neck, belt or hands, and an arm or a leg is one straight piece.
const FAR=14
export function person(k,id,year,t,steps=null,pose='',detail=true,coatColor=null,role=null){
 const far=!!k.eye&&k.scale(0,1,0)<FAR*FAR
 if(far)detail=false
 const r=n=>chance(id,n),era=role?outfit(role,r(20)):wardrobe[eraOf(year)]
 const woman=role?!!era.woman:id%3===1&&pose!=='guard'&&pose!=='climb'&&pose!=='work'
 const climbing=pose==='climb',sit=pose==='sit',load=pose==='load',ease=pose==='stand'||pose==='talk',g=gait(id,steps,t),{f,p}=g,walk=g.walk&&!climbing
 const skirt=woman&&r(1)<era.skirt[0],dress=skirt&&r(2)<(era.dress??.3)
 const cut=woman?one(era.blouses,r(3)):pose==='guard'&&era.old?'caftan':pick(era.cuts,r(3))
 let [tail,belt,front,collar]=cuts[cut]
 if(skirt)tail=era.skirt[1]
 const skin=one(faces,r(4)),hair=one(hairs,r(5))
 const palette=woman?era.women:era.men||[skin]
 const fabric=coatColor??(pose==='guard'?0x9f3531:pose==='film'?0x3b5961:pose==='work'?0xeac895:palette[mod(id,palette.length)])
 const kind=woman?pick(era.heads,r(6)):pick(era.hats,r(6)),dark=one(era.dark||[wool,black,0x6a5240],r(7))
 const legs=skirt?(!era.hose?wool:r(8)<.6?skin:era.hose):one(era.legs,r(8)),shoe=era.barefoot?skin:one(era.shoes,r(9))
 const high=!woman&&r(10)<era.high,bare=!woman&&r(10)>1-(era.shorts||0)&&pose!=='guard'
 // The resting leg and the free hand of 'stand' and 'talk'.
 const free=r(19)<.5?-1:1,sway=ease?-.022*free:0
 const sleeve=!front&&r(11)<era.short?skin:fabric
 const hip=sit?.52+.007*sin(f):climbing?.89:load?g.hip-.05:g.hip,long=tail>.55,joints=[]
 if(!sit&&!climbing)k.shade(0,0,.8,.42)
 for(let s of sides){
  const u=TAU*p+(s>0?0:PI),z=skirt||long?.078:.094
  const [x,y,tilt]=sit?[.43,.1,0]:climbing?[.22,.28+.24*sin(u),0]:walk?stride(mod(p+(s>0?0:.5),1),g.len):ease?[s===free?.08:-.015,ankle,0]:[s*.041,ankle,0]
  const drop=hip-y,d=Math.hypot(x,drop),bend=walk||climbing||sit?Math.sqrt(Math.max(.0004,.431**2-d*d/4)):.02
  const knee=[x*.5+bend*drop/d,(hip+y)*.5+bend*x/d,s*(z+.004)],foot=[x,y,s*z]
  joints.push([knee,foot])
  // A long skirt hides the thighs.
  const top=long?null:[0,hip,s*(tail?.065:.082)+sway*.5]
  if(far&&top&&!sit&&!high&&!bare)k.rod(top,foot,.155,legs,'t')
  else{
   if(top)k.rod(top,knee,tail?.145:.172,legs,'t')
   k.rod(knee,foot,high?.158:.14,high?shoe:bare?skin:legs,'t')
  }
  k.part('r',x+.05*cos(tilt)+.042*sin(tilt),y-.042*cos(tilt)+.05*sin(tilt),s*z,.244,.1,.118,shoe,tilt)
 }
 const lean=pose==='work'?-.32-.22*cos(4*t):pose==='bow'?-.23+.2*cos(2*t):climbing?-.055:load?-.62+.012*cos(TAU*2*p):g.lean
 const stripe=era.stripes?one(era.stripes,r(16)):null
 const bent=pose==='work'||pose==='bow'||load,lower=skirt&&!dress?one(era.skirts,r(14)):fabric
 if(sit){
  if(tail>.3)k.part('r',.2,hip+.005,0,.6,.21,.4,lower)
  if(long)k.part('r',.425,.335,0,.235,.41,.4,lower)
 }else if(tail&&!climbing){
  k.push(0,0,long?0:sway*.5);drape(k,joints,hip,tail,lower,detail&&era.old?skirt?0x8a3b30:dark:null,bent,detail?stripe:null,detail&&era.bands?one(era.bands,r(7)):null,high?.079:.066);k.pop()
 }
 k.push(0,hip,sway,0,1,lean,sway*1.6)
 const wide=woman?.9:1
 k.part('w',0,.308,0,.31,.476,.45*wide,fabric)
 k.part('t',0,.555,0,.29,.118,.426*wide,fabric)
 if(!far&&(!tail||belt||skirt))k.part('c',0,.085,0,.305,skirt?.05:.066,.368*wide,skirt?lower:era.sash?one(era.skirts,r(9)):era.belt?one(era.belt,r(9)):leather)
 if(!tail||climbing||bent||sit&&tail<.3)k.part('w',0,-.005,0,.27,.13,.36*wide,tail?fabric:legs)
 if(detail&&stripe!=null)for(let a of [.45,2.4,3.88,5.83])k.rod([.108*cos(a),.09,.153*wide*sin(a)],[.158*cos(a),.53,.228*wide*sin(a)],.026,stripe,'b')
 if(!far)k.part('c',.015,.626,0,.128,.118,.134,skin)
 if(era.pack&&!pose&&r(15)<era.pack)k.box(-.19,.36,0,.14,.38,.27,one(era.men,r(16)))
 k.push(load?.05:.02,load?.73:.74,0,(pose==='talk'?.1:.18)*sin(f*.67),1,(load?.5:0)+sin(f)*.038)
 k.egg(0,.01,0,.255,.313,.232,skin)
 k.egg(-.028,.084,0,.267,.217,.254,hair)
 if(detail){
  k.part('l',.122,-.004,0,.062,.066,.05,skin)
  for(let s of sides)k.part('l',.106,.036,s*.05,.018,.022,.02,black)
 }
 if(woman)headdress(k,kind,hair,one(era.scarves,r(7)),dark)
 else{
  if(r(17)<era.beard){
   const full=r(18)*(era.full||.6)
   k.egg(.036,-.1-.03*full,0,.18,.17+.09*full,.194,era.dye?one(era.dye,r(9)):hair)
  }
  const cover=kind||pose==='guard'&&era.hats[0][0]
  if(cover)hat(k,cover,era.caps?one(era.caps,r(16)):cover==='ball'?one(era.men,r(16)):era.old?one(era.skirts,r(16)):dark,dark,era.band)
 }
 k.pop()
 if(detail){
  if(front==='b')k.rod([.13,.53,-.01],[.125,.2,0],.022,gold,'b')
  if(front==='o')k.part('p',.134,.44,0,.052,.22,.13,white,PI)
  if(collar)k.part('c',.004,.592,0,.2,.045,.225,front==='o'?white:era.old?dark:fabric)
 }
 for(let s of sides){
  let hand=loose(g,s)
  let elbow=[-.07+hand[0]*.47,.262+hand[1]*.5,s*.26]
  if(climbing){hand=[.35,.67-.25*s*cos(TAU*p),.24*s];elbow=[.17,.57-.14*s*cos(TAU*p),.33*s]}
  if(pose==='wave'&&s>0){hand=[.28,.97,s*(.36+.19*sin(4*t))];elbow=[.16,.64,s*.42]}
  if(pose==='trade'||pose==='film'||pose==='work'||pose==='bow'||pose==='row'||sit||pose==='guard'&&s===1){
   hand=[.43+.06*sin(f),pose==='film'?.56:pose==='work'?.32+.27*cos(t*4):.33+.045*sin(f),s*.137]
   elbow=[.134,.221,s*.304]
  }
  // Hands at the shoulders pull the strap that holds the sack.
  if(load){hand=[.225,.415,s*.15];elbow=[.2,.2,s*.29]}
  if(ease){
   hand=[.025+.008*sin(f+s),-.075,s*.245];elbow=[-.055,.235,s*.27]
   if(pose==='talk'&&s===free){hand=[.33+.05*sin(f*.9),.3+.07*sin(f*1.3),s*(.2+.05*sin(f*.7))];elbow=[.07,.215,s*.285]}
  }
  if(pose==='carry'){hand=[.405,.22,s*.196];elbow=[.103,.183,s*.29]}
  const shoulder=[0,.508,.175*s*wide]
  if(far&&!pose&&sleeve!==skin){k.rod(shoulder,hand,.12,fabric,'t');continue}
  k.rod(shoulder,elbow,.132,fabric,'t');k.rod(elbow,hand,sleeve===skin?.092:.106,sleeve,'t')
  if(far)continue
  if(detail)k.egg(...hand,.103,.119,.09,skin);else k.part('l',...hand,.096,.11,.085,skin)
 }
 if(pose==='guard'){k.rod([.43,-.875,.145],[.43,1.48,.145],.037,leather);k.part('p',.43,1.586,.145,.089,.29,.09,0xbec9c2)}
 if(load){
  const cloth=one([0xc9ad7c,0xb89666,0xd6c29a],r(21))
  if(r(22)<.65){k.part('t',-.34,.37,0,.52,.74,.72,cloth);k.part('l',-.34,.77,0,.2,.14,.24,cloth)}
  else{k.box(-.33,.4,0,.36,.7,.6,cloth);for(let y of [.2,.6])k.box(-.33,y,0,.372,.035,.612,0x5b4630)}
  if(detail)for(let s of sides)k.rod([.225,.415,s*.15],[-.2,.72,s*.2],.035,leather,'b')
 }
 if(pose==='carry'){k.box(.388,.362,0,.38,.32,.5,0xaa6233);k.box(.388,.366,0,.4,.06,.52,0x6a3921)}
 k.pop()
}
