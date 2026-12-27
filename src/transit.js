import {kinds,carShell,contact,typeAt,stencil} from './rolling'
import {suspension} from './wire'
export {contact}
// Rail gauge is in metres. The plane of contact must be shared by the shoe and wire.
import {PI,sin,cos,person,wheel} from './figures'
const sides=[-1,1],steel=0x31383c,cream=0xffebc3,gold=0xc8964d,glass=0x30515c,iron=0x26272d
export const gauge=(y,key=typeAt(y))=>kinds[key][2]
export function tram(k,year,dist,detail=false,key=typeAt(year),c={}){
 if(!['early','graz'].includes(key)){
  const meta=year===2007&&key==='605a'?{paint:0x4286b3,number:'136',route:'3',...c}:c
  carShell(k,key,dist,detail,meta)
  if(kinds[key][4]&&!c.trailer&&!c.separate){
   k.push(-kinds[key][4],0,0)
   carShell(k,key,dist,detail,{...meta,trailer:true})
   k.pop()
  }
  return
 }
 const early=key==='early'
 if(early)k.push(0,0,0,0,1)

 const lacquer=early?0x70412f:0x8c3b26,teak=0x76432b,paint=0xf4d9a3,top=0x4b4a40
 // Two axles. Open end platforms with folding lattice gates. The central saloon
 // has six bays and a raised clerestory. Paint colours are illustrative.
 k.shade(0,0,8.11,2.46)
 k.box(0,.633,0,7.72,.18,1.956,iron)
 k.box(0,1.252,0,5.112,1.081,2.019,lacquer)
 k.box(0,2.336,0,5.126,1.143,2,glass)
 k.part('r',0,3.003,0,early?8.822:8.131,.19,2.228,top)
 k.box(0,3.173,0,early?7.334:5.969,.239,1.244,glass)
 k.box(0,3.323,0,early?7.701:6.306,.092,1.474,top)
 for(let i=-6;i<=6;i++)k.box(i*.481,3.178,0,.077,.281,1.291,teak)
 for(let s of sides){
  for(let y of [.846,1.677,1.773,2.884])k.box(0,y,s*1.017,5.176,.063,.049,y===1.677?gold:paint)
  const n=early?5:6,step=5.061/n
  for(let i=0;i<=n;i++)k.box((i-n/2)*step,2.331,s*1.019,.091,1.178,.073,paint)
  for(let i=0;i<n;i++){
   const x=(i-(n-1)*.5)*step
   if(early){
    k.box(x,2.834,s*1.038,step,.126,.069,paint)
    for(const dir of sides)k.box(x+dir*(step/2-.133),2.72,s*1.036,.319,.126,.07,paint,dir*.744)
    k.box(x,1.252,s*1.037,step,.692,.053,0x56352a)
    k.box(x,1.599,s*1.075,step-.015,.042,.053,gold)
   }else{
    k.box(x,1.264,s*1.019,.768,.644,.034,teak)
    k.box(x,1.264,s*1.042,.677,.561,.026,lacquer)
   }
   if(detail&&i%3!==0){
    k.egg(x,2.086,s*1.062,.223,.276,.104,0xaf7351)
    k.egg(x,2.196,s*1.071,.269,.125,.107,iron)
    k.box(x,1.878,s*1.073,.334,.165,.074,i%2?teak:steel)
   }
  }
  if(detail){
   stencil(k,c.number,0,1.253,s*1.086,s>0?0:PI,.245,paint)
   stencil(k,c.number,s*(early?4.278:3.895),1.527,.0,s*PI/2,.196,paint)
  }
  if(early){
   k.box(3.424*s,.661,0,1.662,.185,1.95,iron)
   for(let a of sides){
    k.box(s*3.854,1.148,a*.872,.741,.985,.083,teak)
    k.box(s*3.827,2.261,a*.876,.123,1.28,.092,paint)
    k.box(s*3.246,.846,a*1.052,1.38,.21,.067,paint)
   }
  }
  k.box(2.581*s,1.849,0,.073,2.228,2.066,teak)
  k.box(2.633*s,2.073,0,.039,1.562,.762,glass)
  k.part('r',(early?4.174:3.791)*s,1.211,0,.167,.973,1.884,lacquer)
  k.box((early?4.174:3.791)*s,1.702,0,.161,.079,1.936,gold)
  k.part('c',s*(early?4.271:3.899),1.227,0,.318,.176,.318,iron,PI/2)
  k.part('lit',s*(early?4.351:4.006),1.227,0,.07,.221,.221,0xffe6ab)
  k.box(s*(early?4.224:3.822),.462,0,.27,.15,1.97,steel)
  k.rod([-.52,3.342,s*.36],[-2.631,contact-.183,s*.659],.051,iron)
  k.rod([-2.631,contact-.183,s*.659],[-2.72,contact-.022,s*.486],.051,iron)
  for(let a of sides){
   wheel(k,a*(early?1.54:1.421),.37,s*.5,.74/2,dist/.37)
   k.box(0,.423,s*.691,4.37,.194,.112,steel)
   k.box(a*(early?1.54:1.421),.403,s*.79,.351,.274,.126,iron)
   k.box(a*3.172,.39,s*1.052,1.118,.092,.348,teak)
   k.box(a*3.748,2.291,s*.878,.057,1.31,.064,teak)
   k.box(a*3.144,1.666,s*.942,1.169,.059,.068,teak)
   for(let b of sides)k.rod([a*2.595,1.186+b*.434,s*.946],[a*3.697,1.186-b*.434,s*.946],.036,iron)
  }
 }
 k.box(-2.72,contact-.022,0,.067,.044,.983,iron)
 if(detail){
  k.push(3.173,.718,0,0,.91);person(k,8,year,0,null,'trade');k.pop()
  k.push(-3.188,.718,.419,PI/2,.929);person(k,3,year,0,null,'');k.pop()
 }
 if(early)k.pop()
}
export const support=(k,y,pole,span,light,twin=false)=>suspension(k,y===1900?'earlyArm':y>=2005?'concreteSpan':'streetSpan',{left:pole?span:0,right:pole?span:0,lamps:light,twin})
