// A resting camera gets a finer picture; a moving one keeps the former ratio.
//
//   moving -> settling -> still        still or settling -> moving on any change
//                           \-> barred  the finer picture slows the streets down or runs out of memory
//
// Animation frames are the only honest clock: render() returns before the GPU is
// done, but a busy GPU does delay the next frame of the repeating street life.
const BASE=1.6,FINE=2.5,PIXELS=5.2e6,TOUCH=2.6e6,WORTH=1.15
const PAUSE=250,NOMINAL=50,SLOWER=1.4
const median=a=>[...a].sort((a,b)=>a-b)[a.length>>1]
export const pose=v=>[v.x,v.z,v.angle,v.d,v.h,v.yaw,v.walk,v.map,v.rect?.x,v.rect?.y,v.rect?.w,v.rect?.h].join('|')
// About 80 bytes a pixel: colour and depth at 4 samples plus the resolved pair,
// both in the street cache and in the canvas. PIXELS therefore stops near 415 MB
// (1440x900 at 2). Phones and tablets kill a page for memory much earlier:
// TOUCH allows 2.5 on any phone (165-200 MB) and leaves tablets at the base.
export function ratios(dpr,w,h,touch=false){
 const base=Math.min(dpr,BASE),fine=Math.min(dpr,FINE,Math.sqrt((touch?TOUCH:PIXELS)/(w*h)))
 return [base,fine>base*WORTH?fine:base]
}
export function sharpness(apply){
 let state='moving',base=1,fine=1,key='',moved=0,last=0,looped=false,gaps=[],ignore=0,pace=NOMINAL
 // The first gaps after a change include the city redraw, not just the streets.
 function skip(){gaps=[];ignore=state==='still'?2:1;looped=false}
 function go(next){state=next;skip();apply(next==='still'?fine:base)}
 return {
  skip,
  get able(){return state!=='barred'&&fine>base},
  get state(){return state},
  fit(dpr,w,h,touch){[base,fine]=ratios(dpr,w,h,touch);go(state==='barred'?state:'moving')},
  // The phone ran out of memory in full view: never ask for the finer picture again.
  bar(){go('barred')},
  // Scenes and rides move all the time.
  hold(){if(this.able&&state!=='moving')go('moving')},
  // Call before each city frame. Returns the delay until the next one is needed
  // when nothing else repeats. `held` is a finger resting in the middle of a drag.
  step(t,{view,world,held,loop}){
   if(!this.able)return 0
   const now=pose(view)+'|'+world,change=now!==key||held&&state!=='still'
   if(looped&&loop&&!change){if(ignore)ignore--;else gaps.push(t-last)}
   key=now;last=t;looped=loop
   if(change){
    if(state!=='moving'){go('moving');looped=loop}
    moved=t
    return held?0:PAUSE
   }
   if(state==='moving'){go('settling');looped=loop}
   if(state==='settling'){
    if(t-moved<PAUSE||loop&&gaps.length<3)return Math.max(1,PAUSE-t+moved)
    if(gaps.length)pace=Math.max(NOMINAL,median(gaps))
    go('still');looped=loop
   }else if(gaps.length>11){
    if(median(gaps)>pace*SLOWER)go('barred')
    else gaps.shift()
   }
   return 0
  }
 }
}
