// Rail gauge is in metres. The plane of contact must be shared by the shoe and wire.
import {PI,sin,cos,person,wheel} from './figures'
const sides=[-1,1],steel=0x31383c,cream=0xffebc3,gold=0xc8964d,glass=0x30515c,iron=0x26272d
export const contact=5.22
export const gauge=y=>y<1952?1:1.524
export function tram(k,year,dist,detail=false){
 if(year>=1975)return ktm(k,year,dist,detail)
 const lacquer=year===1925?0x735745:0x8c3b26,teak=0x76432b,paint=0xf4d9a3,top=0x4b4a40
 // Two axles. Open end platforms with folding lattice gates. The central saloon
 // has six bays and a raised clerestory. Paint colours are illustrative.
 k.shade(0,0,8.11,2.46)
 k.box(0,.633,0,7.72,.18,1.956,iron)
 k.box(0,1.252,0,5.112,1.081,2.019,lacquer)
 k.box(0,2.336,0,5.126,1.143,2,glass)
 k.part('r',0,3.003,0,8.131,.19,2.228,top)
 k.box(0,3.173,0,5.969,.239,1.244,glass)
 k.box(0,3.323,0,6.306,.092,1.474,top)
 for(let i=-6;i<=6;i++)k.box(i*.481,3.178,0,.077,.281,1.291,teak)
 for(let s of sides){
  for(let y of [.846,1.677,1.773,2.884])k.box(0,y,s*1.017,5.176,.063,.049,y===1.677?gold:paint)
  for(let i=-3;i<=3;i++)k.box(i*.843,2.331,s*1.019,.091,1.178,.073,paint)
  for(let i=0;i<6;i++){
   const x=(i-2.5)*.843
   k.box(x,1.264,s*1.019,.768,.644,.034,teak)
   k.box(x,1.264,s*1.042,.677,.561,.026,lacquer)
   if(detail&&i%3!==0){
    k.egg(x,2.086,s*1.062,.223,.276,.104,0xaf7351)
    k.egg(x,2.196,s*1.071,.269,.125,.107,iron)
    k.box(x,1.878,s*1.073,.334,.165,.074,i%2?teak:steel)
   }
  }
  k.box(2.581*s,1.849,0,.073,2.228,2.066,teak)
  k.box(2.633*s,2.073,0,.039,1.562,.762,glass)
  k.part('r',3.791*s,1.211,0,.167,.973,1.884,lacquer)
  k.box(3.791*s,1.702,0,.161,.079,1.936,gold)
  k.part('c',s*3.899,1.227,0,.318,.176,.318,iron,PI/2)
  k.part('lit',s*4.006,1.227,0,.07,.221,.221,0xffe6ab)
  k.box(s*3.822,.462,0,.27,.15,1.97,steel)
  k.rod([-.52,3.342,s*.36],[-2.631,contact-.183,s*.659],.051,iron)
  k.rod([-2.631,contact-.183,s*.659],[-2.72,contact-.022,s*.486],.051,iron)
  for(let a of sides){
   wheel(k,a*1.421,.37,s*.5,.74/2,dist/.37)
   k.box(0,.423,s*.691,4.37,.194,.112,steel)
   k.box(a*1.421,.403,s*.79,.351,.274,.126,iron)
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
}
function ktm(k,y,dist,detail){
 const body=y>=2005?0x4286b3:0xb33829,light=0xf4eacc,grey=0x9b9b90
 k.shade(0,0,15.1,2.72)
 k.box(0,.701,0,14.663,.438,2.34,steel)
 k.part('r',0,1.397,0,14.972,1.442,2.55,body)
 k.box(0,2.412,0,14.836,1.238,2.467,light)
 k.part('r',0,3.028,0,14.998,.214,2.52,grey)
 k.box(.27,3.194,0,8.242,.203,1.574,grey)
 for(let s of sides){
  for(let a of sides){
   const x=3.75*a
   for(let d of sides)wheel(k,x+d*.97,.355,s*.762,.355,dist/.355)
   k.box(x,.439,s*.941,2.714,.234,.092,steel)
   k.box(x,.492,s,1.016,.314,.065,iron)
  }
  k.box(0,1.802,s*1.276,14.865,.155,.035,light)
  k.box(0,.758,s*1.254,14.929,.095,.085,grey)
  for(let j=0;j<7;j++)k.box(0,.91+j*.116,s*1.285,14.816,.031,.029,body)
  for(let j=-5;j<=5;j++){
   let x=j*1.325
   k.part('r',x,2.364,s*1.233,1.207,1.055,.061,iron)
   k.box(x,2.362,s*1.271,1.11,.96,.029,glass)
   k.box(x,2.605,s*1.289,1.106,.042,.026,iron)
   if(detail&&j%2===1){
    k.egg(x-.204,2.216,s*1.321,.201,.256,.086,0xbc9275)
    k.egg(x-.21,2.324,s*1.329,.204,.104,.098,steel)
   }
  }
  k.box(7.476*s,2.331,0,.092,1.184,2.224,iron,0)
  for(let a of sides){
   k.box(7.529*s,2.309,a*.551,.025,1.072,1.036,glass)
   if(s>0)k.rod([7.55,1.814,a*.78],[7.55,2.367,a*.296],.035,iron)
   k.part('c',s*7.5,1.357,.817*a,.269,.137,.269,iron,PI/2)
   k.part('lit',s*7.571,1.357,.817*a,.036,.186,.186,s>0?0xffefb2:0xb12521)
  }
  k.box(s*7.534,2.753,0,.067,.282,.611,light)
  k.box(s*7.531,.813,0,.19,.148,2.394,grey)
  k.box(s*7.688,.47,0,.362,.176,.251,steel)
  // A four-link pantograph with paired strips.
  for(let d of sides){
   k.rod([4.407,3.214,s*.48],[4.407+d*1.195,4.15,s*.407],.06,0x703121)
   k.rod([4.407+d*1.195,4.15,s*.407],[4.407,contact-.121,s*.424],.047,iron)
  }
  k.rod([4.407,contact-.112,s*.42],[4.407,contact-.026,s*.703],.049,iron)
  k.rod([4.407,contact-.026,s*.703],[4.407,contact-.173,s*.949],.049,iron)
 }
 k.box(4.407,contact-.026,0,.142,.052,1.423,iron)
 // Three sliding doors on the right only.
 for(let x of [5.301,.0,-6.624]){
  k.box(x,1.749,1.316,1.276,2.469,.082,iron)
  k.box(x,1.75,1.372,1.187,2.38,.04,body)
  k.box(x,2.308,1.409,.95,1.124,.037,glass)
  k.box(x,.493,1.327,1.26,.065,.268,steel)
 }
}
export function support(k,y,pole=true,span=4.42,light=false,twin=false){
 const old=y<1952,paint=old?0xb9ad92:0x837b71
 for(let s of sides){
  if(old&&s>0)continue
  if(pole){
   k.part('t',0,3.408,s*span,old?.182:.313,6.817,old?.182:.313,paint)
   if(old){
    for(let h of [.482,5.921,6.327])k.part('c',0,h,s*span,.193,.094,.193,steel)
    k.part('p',0,6.943,s*span,.162,.26,.162,steel)
   }else if(light&&s===-1){
    let prev=[0,6.61,s*span]
    for(let j=1;j<=6;j++){
     const a=j*PI/12,next=[0,6.61+1.38*sin(a),s*(span-1.846*(1-cos(a)))]
     k.rod(prev,next,.091,steel);prev=next
    }
    k.egg(0,7.921,s*(span-2.039),.49,.247,.926,steel)
    k.part('lit',0,7.849,s*(span-2.076),.378,.112,.719,0xffe0ad)
   }
  }
  if(old){
   let prev=[0,4.573,-span]
   for(let j=1;j<=10;j++){
    const f=j/10,next=[0,4.573+1.073*f+.362*sin(f*PI),-span+f*(span+.56)]
    k.rod(prev,next,.067,steel);prev=next
   }
   k.rod([0,5.87,-span],[0,5.635,-.296],.02,steel)
   k.rod([0,5.611,0],[0,5.28,0],.076,steel)
   continue
  }
  k.rod([0,5.344,0],[0,5.924,s*span],.023,steel)
  k.rod([0,5.77,s*span*.734],[0,5.805,s*span*.797],.084,iron)
 }
 if(twin)for(let s of sides)k.box(0,5.388,s*1.564,.083,.281,.092,steel)
 else k.box(0,5.297,0,.095,.134,.098,steel)
}
