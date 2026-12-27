export function flatScene(c,D){
 let g=c.getContext('2d'),v,ratio=1,current,night=false
 function resize(){c.width=innerWidth;c.height=innerHeight}
 resize()
 function pos(x,z){return [innerWidth/2+(x-v.x)*ratio,innerHeight/2+(z-v.z)*ratio]}
 function path(a,close=true){
  for(let i=0;i<a.length;i+=2){if(i)g.lineTo(a[i],a[i+1]);else g.moveTo(a[i],a[i+1])}
  if(close)g.closePath()
 }
 function paint(a,fill){g.fillStyle=fill;g.beginPath();path(a);g.fill()}
 function render(o){
  v=o;ratio=c.height/v.d;g.setTransform(1,0,0,1,0,0);g.fillStyle=night?'#354657':'#e5d7b4';g.fillRect(0,0,c.width,c.height)
  g.translate(c.width/2,c.height/2);g.scale(ratio,ratio);g.translate(-v.x,-v.z)
  for(const a of D.g)paint(a,night?'#204342':'#aaba88')
  for(const [w,a] of D.w)if(!w||current>=1817){g.fillStyle=night?'#143144':'#5e999f';g.beginPath();a.forEach(k=>path(k));g.fill('evenodd')}
  for(const [w,b,a] of D.r){g.beginPath();path(a,false);g.lineWidth=w;g.strokeStyle=night?'#5c6872':'#fff7dd';g.stroke()}
  let R=current>=2000?9600:current<1700?900:current<1820?1800:current<1900?2400:4400
  for(const [,y,a] of D.b)if(current>=1636&&y<=current&&Math.hypot(a[0],a[1])<R&&Math.abs(v.x-a[0])<c.width/ratio+100&&Math.abs(v.z-a[1])<v.d+100)paint(a,night?'#ae9283':'#b8825c')
  paint([-335,209,-258,95,5,-61,222,-136,182,195,-70,208],night?'#437663':'#a4b671')
  g.lineWidth=7;g.strokeStyle=current===1558?'#68422d':'#fffbe8';g.stroke()
  paint([130,50,175,50,175,86,130,86],'#2a756b')
 }
 return {resize,render,pos,setYear:y=>current=y,light:x=>night=x}
}
