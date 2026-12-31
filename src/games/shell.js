// The window every game opens in: score, hint, result. A game has one state:
//   playing -> paused    the tab is hidden
//   paused  -> playing   the visitor returns
//   playing -> over      the game calls finish()
//   over    -> playing   "once more"
//   any     -> closed    the cross, Escape or the Back button. Final.
import {makeStage} from './stage'
const after={playing:['paused','over','closed'],paused:['playing','closed'],over:['playing','closed'],closed:[]}
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
const best={
 get(id){try{return +localStorage.getItem('game-'+id)||0}catch{return 0}},
 set(id,n){try{localStorage.setItem('game-'+id,n)}catch{}}
}
export function openGame(play,{id,title,year,hint,about,icon,onclose}){
 const dialog=document.createElement('dialog');dialog.className='game';dialog.setAttribute('aria-label',title)
 dialog.innerHTML='<canvas tabindex="0"></canvas><header><div><small></small><strong></strong></div><button data-close>'+icon('X',21)+'</button></header>'+
  '<div class="count" role="status"></div><p class="tip"></p><section hidden><h2></h2><p class="score"></p><p class="about"></p><div><button data-again>'+icon('RotateCcw',16)+'<span></span></button><button data-done></button></div></section>'
 const q=s=>dialog.querySelector(s),canvas=q('canvas'),tip=q('.tip'),end=q('section')
 q('small').textContent=year;q('strong').textContent=title
 q('[data-close]').setAttribute('aria-label','Закрыть игру');canvas.setAttribute('aria-label',hint)
 q('[data-again] span').textContent='Ещё раз';q('[data-done]').textContent='Вернуться в город';q('.about').textContent=about
 document.body.append(dialog);dialog.showModal()
 const stage=makeStage(canvas);let state='playing',frame=0,last=0,finger=null,game
 function go(next){
  if(!after[state].includes(next))return false
  state=next;dialog.dataset.state=next
  if(next==='playing'){last=0;wake()}
  return true
 }
 function wake(){if(!frame&&state!=='closed')frame=requestAnimationFrame(tick)}
 function tick(t){
  frame=0
  const dt=last?Math.min(.05,(t-last)/1000):0;last=t
  if(state==='playing')game.step(dt)
  game.draw(t/1000)
  if(state==='playing')wake()
 }
 const ui={
  stage,calm,
  count(text){if(q('.count').textContent!==text)q('.count').textContent=text},
  tip(text){tip.textContent=text||'';tip.hidden=!text},
  buzz(ms){if(!calm)try{navigator.vibrate?.(ms)}catch{}},
  // A race is measured in tenths of a second, and there the smaller result is the better one.
  finish(points,of,line,time=0){
   if(!go('over'))return
   const was=best.get(id),now=time||points,top=time?Math.min(was||now,now):Math.max(was,now)
   if((time||of)&&top!==was)best.set(id,top)
   q('h2').textContent=line
   const sec=t=>(t/10).toFixed(1)
   q('.score').textContent=time?'Время: '+sec(time)+' с'+(was?' · Лучшее: '+sec(top)+' с':''):of?points+' из '+of+(was?' · Лучший результат: '+top:''):''
   q('.score').hidden=!q('.score').textContent
   ui.tip('');end.hidden=false;q('[data-again]').focus({preventScroll:true})
  }
 }
 function restart(){end.hidden=true;ui.tip(hint);game.start();go('playing');canvas.focus({preventScroll:true})}
 function fit(){stage.resize();game.resize();wake()}
 game=play(ui)
 const watch=new ResizeObserver(fit),hidden=()=>go(document.hidden?'paused':'playing')
 const spot=e=>{const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
 // Two thumbs may tap in turn, the second before the first is up.
 canvas.onpointerdown=e=>{if(game.taps&&state==='playing'){game.down(...spot(e));return}if(finger!==null||state!=='playing')return;finger=e.pointerId;canvas.setPointerCapture(finger);game.down(...spot(e))}
 canvas.onpointermove=e=>{if(e.pointerId===finger)game.move(...spot(e))}
 canvas.onpointerup=e=>{if(e.pointerId!==finger)return;finger=null;game.up(...spot(e))}
 canvas.onpointercancel=e=>{if(e.pointerId!==finger)return;finger=null;game.cancel()}
 dialog.addEventListener('keydown',e=>{if(e.target===canvas&&state==='playing'&&game.key?.(e.key))e.preventDefault()})
 dialog.addEventListener('contextmenu',e=>e.preventDefault())
 q('[data-close]').onclick=q('[data-done]').onclick=()=>dialog.close()
 q('[data-again]').onclick=restart
 dialog.onclose=()=>{
  go('closed');cancelAnimationFrame(frame);watch.disconnect()
  document.removeEventListener('visibilitychange',hidden);dialog.remove();onclose()
 }
 document.addEventListener('visibilitychange',hidden)
 stage.resize();game.resize();game.start();ui.tip(hint);dialog.dataset.state=state
 watch.observe(canvas);wake();canvas.focus({preventScroll:true})
 return {close:()=>dialog.open&&dialog.close()}
}
