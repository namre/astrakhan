"""Offline publication of camera matches. Requires Chromium, Python Playwright, Pillow and ffmpeg.
Run from the checkout with python src/nansen/render.py 224 225, or --movie 226 234.
"""
from pathlib import Path
import tempfile,subprocess,sys,os,base64,time
from playwright.sync_api import sync_playwright
from PIL import Image
root=Path(__file__).resolve().parents[2]
os.chdir(root)
dest=root/'docs/nansen'
dest.mkdir(exist_ok=True,parents=True)
movie='--movie' in sys.argv
height=int(os.getenv("SIZE","800" if movie else "1940"))
fps=int(os.getenv("FPS","24"))
with tempfile.TemporaryDirectory() as folder,sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 for name,ids in [('city',list(range(224,229))),('fish',[230,231,232]),('boat',list(range(233,240)))]:
  ns=[n for n in ids if str(n) in sys.argv or (len(sys.argv)==1 and not movie)]
  if not ns:continue
  code=f"""import * as T from 'three';import {{{name}Shot as shot}} from './src/nansen/{name+('s' if name=='boat' else '')}.js';
  const r=new T.WebGLRenderer({{antialias:true,preserveDrawingBuffer:true}});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  let a
  window.setup=(n,h,video)=>{{
   a=shot(n);const w=Math.round(h*a.camera.aspect/2)*2;r.setSize(w,h)
   if(video&&n===226)r.shadowMap.autoUpdate=false
   r.shadowMap.needsUpdate=true
  }}
  window.draw=t=>{{a.update?.(Math.max(0,t));r.render(a.scene,a.camera);return r.domElement.toDataURL(t<0?'image/png':'image/jpeg',.965).split(',')[1]}}"""
  f=Path(folder)/'r.js'
  subprocess.run(['node_modules/.bin/esbuild','--bundle','--log-level=error','--outfile='+str(f)],input=code.encode(),check=True)
  for n in ns:
   if movie:assert n in (226,234)
   p=b.new_page()
   p.on('console',lambda msg:print(msg.text[:240]) if msg.type=='error' else None)
   p.on('pageerror',lambda e: print(e))
   p.add_script_tag(path=str(f))
   t=time.time()
   p.evaluate('([n,h,v])=>window.setup(n,h,v)',[n,height,movie])
   for i in range(fps*6 if movie else 1):
    png=p.evaluate('t=>window.draw(t)',i/fps if movie else -1)
    target=Path(folder)/('f%04d.jpg'%i if movie else 'render.png')
    target.write_bytes(base64.b64decode(png))
    if i%20==0:print(n,i,round(time.time()-t,2),flush=True)
   if movie:
    subprocess.run(['ffmpeg','-loglevel','error','-y','-threads','2','-framerate',str(fps),'-i',str(Path(folder)/'f%04d.jpg'),'-frames:v',str(fps*6),'-c:v','libx264','-threads','2','-crf','17','-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart',str(dest/f'{n}.mp4')],check=True)
   else:
    im=Image.open(target).convert('RGB');im.thumbnail((1500,1440),Image.Resampling.LANCZOS)
    im.save(dest/f'{n}.webp',quality=90,method=5)
   p.close()
 b.close()
