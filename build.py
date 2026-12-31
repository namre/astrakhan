"""Build the portable library and static GitHub Pages directory."""
from pathlib import Path
import base64,gzip,subprocess,re,os,json,shutil,hashlib
os.chdir(Path(__file__).parent)
s=Path('src');dst=Path(os.environ.get('OUTPUT','docs'))
dst.mkdir(exist_ok=True)
fonts=''
for f in sorted((s/'fonts').glob('*.woff2')):
 name,kind,weight,_=f.stem.split('-')
 fonts+='@font-face{font-display:swap;font-family:'+name.title()+';font-weight:'+('200 800' if weight=='wght' else weight)+';src:url(data:font/woff2;base64,'+base64.b64encode(f.read_bytes()).decode()+') format("woff2");'+('unicode-range:U+0400-052F,U+2116;' if kind=='cyrillic' else 'unicode-range:U+0000-03FF,U+1E00-20FF,U+2117-FFFF;')+'}\n'
def parse(s):
 return json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {stories} from './src/stories.js';console.log(JSON.stringify(stories))"]))
stories=parse(s)
links={}
for st in stories:
 for r in st['refs']:links.setdefault(r,st['id'])
def template(t,local=False,full=True):
 return (s/t).read_text().replace('@FONTS@',fonts).replace('@LOCAL@',str(local).lower()).replace('@LINKED@',json.dumps(links)).replace('@DATA@',(s/'library.b64').read_text() if full and 'archive' in t else '').replace('@STYLE@',(s/'style.css').read_text()).replace('@START@',(s/'start.js').read_text())
def store(data,name):
 data=gzip.compress(json.dumps(data,ensure_ascii=False,separators=(',',':')).encode(),compresslevel=7,mtime=0)
 ns=[]
 for i in range(0,len(data),524288):
  path='data/'+name+str(i//524288)+'.bin'
  (dst/path).write_bytes(data[i:i+524288]);ns.append(path)
 return json.dumps(ns)
if __name__=='__main__':
 (dst/'data').mkdir(exist_ok=True)
 subprocess.run(['node','register/register.mjs',str(dst)],check=True)
 (dst/'img').mkdir(exist_ok=True)
 def data_files(name):
  return sorted((dst/'data').glob(name+'*.bin'),key=lambda f:int(f.stem[len(name):]))
 original=(s/'library.b64').exists()
 if original:
  library=json.loads(gzip.decompress(base64.b64decode((s/'library.b64').read_text())))
 else:
  library={'rows':json.loads(Path('catalog.json').read_text()),'photos':{p.stem:'img/'+p.name for p in (dst/'img').glob('*.webp')}}

 library.update(rows=json.loads(Path('catalog.json').read_text()))
 for key,photo in library['photos'].items():
  if not original:continue
  name='img/'+key+'.webp';(dst/name).write_bytes(base64.b64decode(photo.split(',')[1]));library['photos'][key]=name
 for img in (dst/'img').glob('*.webp'):
  library['photos'][img.stem]='img/'+img.name
 library['photos']=dict(sorted(library['photos'].items()))
 rows={r['id']:r for r in library['rows']}
 assert not set(links)-set(rows),set(links)-set(rows)
 walk_ids=set(json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {trail,nikRoute} from './src/volgaWalk.js';console.log(JSON.stringify([...trail,...nikRoute].flatMap(t=>t.scenes.flatMap(s=>[s.pic,...s.refs]))))"])))
 walk_ids.add('8a7a16f467') # Kustodiev's seminary, from placeHistory.js
 assert not walk_ids-set(rows),walk_ids-set(rows)
 mini={k:[r['title'],r['author'],r['page'],library['photos'].get(k,''),r['date'],r['url']] for k,r in rows.items() if k in walk_ids or k in links or k in {t.get('pic') for t in stories}}
 (s/'small.json').write_text(json.dumps(mini,ensure_ascii=False))
 loader="""async function unpack(parts){
 let data=await Promise.all(parts.map(async url=>{let r=await fetch(url);if(!r.ok)throw Error(url);return r.arrayBuffer()}))
 return new Response(new Blob(data).stream().pipeThrough(new DecompressionStream('gzip'))).json()
}"""
 books=store(library.pop('books'),'text') if original else json.dumps(['data/'+p.name for p in data_files('text')])
 assert json.loads(Path('catalog.json').read_text())==library['rows']
 arc=template('archive.html',full=False)
 arc=arc[:arc.index('let data=Uint8Array.from')]+'let library='+json.dumps(library,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+';'+arc[arc.index('records=library.rows;'):]
 arc=arc.replace('const local=',loader+'\nfunction loadBooks(){return unpack('+books+')}\nconst local=')
 (dst/'archive.html').write_text(arc)
 geo=store(json.loads((s/'geo.json').read_text()),'geo') if (s/'geo.json').exists() else json.dumps(['data/'+p.name for p in data_files('geo')])
 bootstrap="""<script>"""+loader+"""
 // Fetch the code next to the map data. One address for both, or it downloads twice.
 const app='app.js',early=document.createElement('link')
 early.rel='preload';early.as='script';early.href=app;document.head.append(early)
 unpack("""+geo+""").then(async d=>{
  window.cityData=d;await openCity.seen;openCity.stage('building')
  let s=document.createElement('script');s.src=app;s.onerror=()=>openCity.stage('failed');document.body.appendChild(s)
 }).catch(()=>openCity.stage('failed'))
 </script>"""
 (dst/'index.html').write_text(template('index.html').replace('<script src="app.js"></script>',bootstrap))
 modules=Path('node_modules')
 if not (modules/'.bin'/'esbuild').exists():
  modules=next((Path(d) for d in os.environ.get('NODE_PATH','').split(os.pathsep) if (Path(d)/'.bin'/'esbuild').exists()),modules)
 # Each game is a file of its own, fetched when the visitor starts it.
 games=sorted(f.stem for f in (s/'games').glob('*.js') if f.stem not in ('shell','stage'))
 shutil.rmtree(dst/'games',ignore_errors=True)
 subprocess.run([str((modules/'.bin'/'esbuild').resolve()),*['games/'+g+'.js' for g in games],'--bundle','--minify','--format=esm','--outdir='+str((dst/'games').resolve())],check=True,cwd=s)
 stamp=hashlib.sha256(b''.join((dst/'games'/(g+'.js')).read_bytes() for g in games)).hexdigest()[:12]
 subprocess.run([str((modules/'.bin'/'esbuild').resolve()),'app.js','--bundle','--minify','--define:GAMES_BUILD="'+stamp+'"','--outfile='+str((dst/'app.js').resolve())],check=True,cwd=s,env={**os.environ,'NODE_PATH':str(modules.resolve())})
 revision=hashlib.sha256((dst/'app.js').read_bytes()).hexdigest()[:12]
 index=dst/'index.html'
 index.write_text(index.read_text().replace("const app='app.js'","const app='app.js?v="+revision+"'"))
 (dst/'.nojekyll').write_text('')
 (dst/'licenses.txt').write_text('\n\n'.join(f.read_text() for f in sorted((s/'fonts').glob('*.txt'))))
 for f in (dst/'data').glob('*.bin'):
  if f.name not in ('houses.bin','monuments.bin') and 'data/'+f.name not in geo+books:f.unlink()
 print(len(stories),'stories,',len(rows),'archive records,',len(library['photos']),'images')
 subprocess.run(['node','locales/build.mjs',str(dst)],check=True)
 subprocess.run(['python3','src/nansen/build.py',str(dst)],check=True)
 (dst/'speed').mkdir(exist_ok=True)
 shutil.copy(s/'speed.html',dst/'speed'/'index.html')
 # The visit counter comes last and waits for nothing. /speed/ and /stats/ are not counted.
 (dst/'stats').mkdir(exist_ok=True)
 for f in ('index.html','count.js'):shutil.copy(s/'stats'/f,dst/'stats'/f)
 subprocess.run(['node',str(s/'stats'/'names.mjs'),str(dst)],check=True)
 subprocess.run([str((modules/'.bin'/'esbuild').resolve()),str(s/'visit.js'),'--minify','--outfile='+str(dst/'visit.js')],check=True)
 stamp=hashlib.sha256((dst/'visit.js').read_bytes()).hexdigest()[:12]
 for f in ('index.html','archive.html','nansen/index.html','promo/index.html'):
  for page in (dst/f,dst/'en'/f):
   head,end,tail=page.read_text().rpartition('</body>')
   assert end,page
   page.write_text(head+'<script async fetchpriority="low" src="/visit.js?v='+stamp+'"></script>'+end+tail)
