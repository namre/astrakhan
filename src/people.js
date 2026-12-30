import {PI,TAU,sin,cos,cream,gold,black,leather,boots,sides} from './kit'
const dyes=[0xa63427,0xd18c2d,0x265b64,0x476992,0xfdedcc,0x64465c,0x4c6446,0xc45c37,0x967446,0x436d75,0x87283f]
const city=[0x206076,0xce5433,0xecc563,0x3e668e,0xe4e4cc,0xb33c52,0x38765f,0x283949]
const faces=[0xe8a475,0xbc7751,0xeabc8c,0xcc8b63,0x9b6244,0xe6a376]
export function person(k,id,year,t,steps=null,pose='',detail=true,coatColor=null){
 const vintage=year<1930,ancient=year<1800,soviet=year>=1930&&year<1992
 const woman=id%3===1&&pose!=='guard'&&pose!=='climb'&&pose!=='work'
 const skirt=woman&&(vintage||soviet||id%2===1),coat=ancient||vintage&&id%2===0
 const skin=faces[(id*7+1)%faces.length],hair=[0x34231e,0x533023,0xb77337,0x2a2022,0x70462f][id%5]
 const fabric=coatColor??(pose==='guard'?0x9f3531:pose==='film'?0x3b5961:pose==='work'?0xeac895:(vintage?dyes:city)[id%(vintage?dyes:city).length])
 const legs=vintage?0x423633:id%2?0x303647:0x445f77,band=id%2?gold:0x872827
 const phase=steps===null?0:steps*TAU/1.38+id*1.72,climbing=pose==='climb',sit=pose==='sit'
 const f=t*1.6+id*5.6,hip=(sit?.52:.89)+(steps===null?.007*sin(f):-.023*cos(2*phase))
 const move=steps!==null||climbing
 if(!sit&&!climbing)k.shade(0,0,.8,.42)
 for(let s of sides){
  const u=phase+(s>0?0:PI),lift=Math.max(0,sin(u))
  let foot=[sit?.43:climbing?.22:move?-.302*cos(u):s*.041,sit?.1:climbing?.28+.24*sin(u):.092+.125*lift*lift,s*.099]
  let delta=foot[0],drop=hip-foot[1]
  let bend=Math.sqrt(Math.max(.001,.431**2-(drop*drop+delta*delta)/4))
  const knee=[foot[0]*.5+bend,(hip+foot[1])*.5+bend*delta/.82,s*.104]
  k.rod([0,hip,s*.087],knee,.17,legs,'t');k.rod(knee,foot,.14,vintage?boots:legs,'t')
  k.part('r',foot[0]+.052,foot[1]-.035,foot[2],.247,.111,.145,boots,(move?-.2*lift:0))
 }
 const lean=pose==='work'?-.32-.22*cos(4*t):pose==='bow'?-.23+.2*cos(2*t):move?-.055:.014*cos(f)
 k.push(0,hip,0,0,1,lean)
 if(skirt||coat){
  let l=skirt?(vintage?.76:.44):.37
  k.part('t',0,.12-l*.5,0,skirt?.61:.46,l,.52,skirt&&id%2===0?0x693849:fabric)
  if(detail)k.part('c',0,.15-l,0,skirt?.61:.46,.03,.515,band)
 }
 k.part('w',0,.286,0,.31,.52,.45,fabric)
 k.part('t',0,.555,0,.29,.118,.426,fabric)
 k.part('c',0,.096,0,.31,.077,.374,ancient?band:leather)
 k.part('c',.015,.626,0,.139,.118,.148,skin)
 k.push(.02,.74,0,.18*sin(f*.67),1,sin(f)*.038)
 k.egg(0,.01,0,.255,.313,.232,skin)
 k.egg(-.028,.084,0,.267,.217,.254,hair)
 if(detail){
  k.egg(.116,-.001,0,.068,.071,.058,skin)
  for(let s of sides)k.egg(.104,.033,s*.056,.021,.022,.021,black)
  if(!woman&&vintage&&id%4!==1)k.part('w',.077,-.085,0,.135,.178,.208,hair)
 }
 if(woman){
  k.egg(-.117,.02,0,.145,.164,.174,hair)
  if(vintage){k.egg(-.042,.117,0,.294,.2,.29,cream);k.part('t',-.135,-.028,0,.18,.311,.257,cream,-.28)}
 }else if(vintage||id%4===0){
  if(ancient){
   k.egg(0,.172,0,.268,.209,.266,band);k.part('c',0,.124,0,.297,.078,.297,id%3?boots:cream)
  }else{
   k.part('c',0,.175,0,.274,vintage?.15:.086,.253,vintage?boots:fabric)
   k.part('c',vintage?0:.064,.113,0,vintage?.419:.317,.028,vintage?.42:.253,boots)
  }
 }
 k.pop()
 if(detail){k.rod([.13,.53,-.01],[.142,.3,0],.022,vintage?gold:cream);k.part('c',.006,.595,0,.211,.052,.25,id%2?cream:band)}
 for(let s of sides){
  let a=s*cos(phase)*.31,hand=[move?a:.062,-.058+Math.abs(a)*.4,.267*s]
  let elbow=[-.075+hand[0]*.47,.233+Math.abs(a)*.2,s*.268]
  if(climbing){hand=[.35,.67+.25*s*cos(phase),.24*s];elbow=[.17,.57+.14*s*cos(phase),.33*s]}
  if(pose==='wave'&&s>0){hand=[.28,.97,s*(.36+.19*sin(4*t))];elbow=[.16,.64,s*.42]}
  if(pose==='trade'||pose==='film'||pose==='work'||pose==='bow'||pose==='row'||sit||pose==='guard'&&s===1){
   hand=[.43+.06*sin(f),pose==='film'?.56:pose==='work'?.32+.27*cos(t*4):.33+.045*sin(f),s*.137]
   elbow=[.134,.221,s*.304]
  }
  if(pose==='carry'){hand=[.405,.22,s*.196];elbow=[.103,.183,s*.29]}
  k.rod([0,.508,.175*s],elbow,.132,fabric,'t');k.rod(elbow,hand,.106,fabric,'t');k.egg(...hand,.103,.119,.099,skin)
 }
 if(pose==='guard'){k.rod([.43,-.875,.145],[.43,1.48,.145],.037,leather);k.part('p',.43,1.586,.145,.089,.29,.09,0xbec9c2)}
 if(pose==='carry'){k.box(.388,.362,0,.38,.32,.5,0xaa6233);k.box(.388,.366,0,.4,.06,.52,0x6a3921)}
 k.pop()
}
