// The part before "~" is always a normal city route (including stop and year).
// Store the camera in city coordinates, never the device-dependent panel or
// screen rectangle. Example: nik-1912-seven~f,110,-209,4.6,0.82,-0.01,42
const routeKey=/^[A-Za-z0-9][A-Za-z0-9_,.\-]{0,127}$/
const plateKey=/^\d{4}-[a-z]{1,24}$/
const decimal=/^-?\d{1,5}(?:\.\d{1,6})?$/
const plain=id=>({id,view:null,walkAngle:0,locked:false,lens:null})
function valid({x,z,h,yaw,angle,d,map,walk}){
 return [x,z,h,yaw,angle,d].every(Number.isFinite)&&
  Math.abs(x)<=7800&&Math.abs(z)<=7800&&h>=0&&h<=250&&
  Math.abs(yaw)<=3.141593&&angle>=-1.15&&angle<=1.570796&&
  (walk?!map&&d===0:d>=1&&d<=12000)
}

export function viewHash(id,view,{walkAngle=0,locked=false,lens=null}={}){
 if(typeof id!=='string'||!routeKey.test(id))return ''
 if(!view||!Number.isFinite(view.yaw))return id
 // Continuous rotation in the viewer can accumulate many full turns.
 const yaw=Math.abs(view.yaw)<=3.141593?view.yaw:Math.atan2(Math.sin(view.yaw),Math.cos(view.yaw))
 if(!valid({...view,yaw}))return id
 const {x,z,h,angle,d,walk,map}=view
 const values=[x,z,h,yaw,angle,d].map((n,i)=>+n.toFixed(i===3||i===4?6:3))
 const plate=typeof lens==='string'?lens:lens?.key
 const flags=(walkAngle===1?1:0)+(locked?2:0)
 const parts=[map?'m':walk?'w':'f',...values]
 if(flags||plate)parts.push(flags)
 if(plateKey.test(plate))parts.push(plate)
 return id+'~'+parts.join(',')
}

export function readViewHash(hash){
 if(typeof hash!=='string'||hash.length>768)return plain('')
 let text
 try{text=decodeURIComponent(hash.replace(/^#/,''))}catch{return plain('')}
 const [id,data,...extra]=text.split('~')
 if(!routeKey.test(id))return plain('')
 // An obsolete or malformed camera never prevents opening a known address.
 if(!data||extra.length)return plain(id)
 const [mode,...values]=data.split(',')
 if(!['m','w','f'].includes(mode)||values.length<6||values.length>8||
  !values.slice(0,6).every(s=>decimal.test(s)))return plain(id)
 const [flags='0',lens=null]=values.slice(6)
 if(!/^[0-3]$/.test(flags)||lens!==null&&!plateKey.test(lens))return plain(id)
 const [x,z,h,yaw,angle,d]=values.slice(0,6).map(Number)
 const view={x,z,h,yaw,angle,d,map:mode==='m',walk:mode==='w'}
 return valid(view)?{id,view,walkAngle:+flags&1,locked:+flags>=2,lens}:plain(id)
}
