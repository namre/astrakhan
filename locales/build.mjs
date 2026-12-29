// Generate a second, static site. Only translate authored display strings.
// Never run translation against user input, source URLs, OCR, IDs or 3D geometry.
import { readFileSync as read, writeFileSync as write, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { tokenizer } from 'acorn'
import { build } from 'esbuild'
const root=process.argv[2]||'docs'
const en=join(root,'en')
mkdirSync(en,{recursive:true})
const words=JSON.parse(read('locales/en.json','utf8'))
// The same words can have different meanings in a title, an address or a caption.
// Keep the full record and the smaller city bibliography in sync by source ID.
const catalogue=JSON.parse(read('locales/catalog.en.json','utf8'))
const displayFields=new Set(['title','author','note','place','date','rights','origin'])
function entry(id){
  if(!Object.hasOwn(catalogue,id))throw Error('Missing English catalogue entry: '+id)
  const copy=catalogue[id]
  if(!copy.title || !copy.author)throw Error('Incomplete catalogue entry: '+id)
  for(const [key,value] of Object.entries(copy)){
    if(!displayFields.has(key) || typeof value!=='string' || !value.trim())throw Error('Invalid catalogue field: '+id+'/'+key)
  }
  return copy
}
const misses=new Set()
const tr=value=>{
  if(!/[а-яё]/i.test(value)||/^(?:https?:|\/\/)/.test(value)||/\.(?:png|webp|pdf|jpe?g|tif)$/i.test(value))return value
  const key=value.trim()
  if(key.includes('"'))return markup(value)
  if(!Object.hasOwn(words,key)){misses.add(key);return value}
  return value.replace(key,()=>words[key])
}
// The views contain markup split between quoted fragments. Keep every tag,
// URL and attribute boundary intact, including partially concatenated tags.
function markup(text){
  return text.replace(/[^<>"]+/g,part=>tr(part))
}
function literals(js){
  let out='',pos=0
  for(const t of tokenizer(js,{ecmaVersion:'latest',sourceType:'module'})){
    if(t.type.label!=='string'||!/[а-яё]/i.test(t.value))continue
    out+=js.slice(pos,t.start)+JSON.stringify(markup(t.value)).replaceAll('</script','<\\/script')
    pos=t.end
  }
  return out+js.slice(pos)
}
function localise(v){
  if(typeof v==='string')return tr(v)
  if(Array.isArray(v))return v.map(localise)
  if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,localise(x)]))
  return v
}
const modules='app|stories|cityLife|wallHistory|volgaWalk|theatre|journey|mobility|dig|plateViews|platforms|portraits|raf|river'
const lang=read('locales/language.js','utf8')
function language(page,english,file){
  const ru='https://astrakhan.namre.app/'+file
  const alt='<link rel="alternate" hreflang="ru" href="'+ru+'?lang=ru"><link rel="alternate" hreflang="en" href="'+ru.replace('.app/','.app/en/')+'">'
  const button=english?'<button id="language" type="button" class="glass" lang="ru" aria-label="На русском" title="На русском">RU</button>':'<button id="language" type="button" class="glass" lang="en" aria-label="Switch to English" title="English">EN</button>'
  page=page.replace(/<meta charset="utf-8">/i,m=>m+'<script>'+lang+'</script>'+alt)
  if(!file)return page.replace('</section>\n</header>',button+'</section>\n</header>')
  if(file==='archive.html')return page.replace('<body><header>','<body><header>'+button).replace('</style>','#language{float:right;border:1px solid #fff6;color:#ffdc94;background:#16333a;padding:8px 13px;border-radius:22px;font:bold 13px Manrope;cursor:pointer;margin:0 0 6px 12px}</style>')
  return page.replace('<div class="actions">','<div class="actions">'+button)
}
await build({
  entryPoints:['src/app.js'],bundle:true,minify:true,outfile:join(en,'app.js'),
  plugins:[{name:'language',setup(b){
    b.onLoad({filter:new RegExp('/src/('+modules+')\\.js$')},({path})=>{
      let js=literals(read(path,'utf8'))
      if(path.endsWith('/app.js')) js=js.replace('src="people/', 'src="../people/').replace('src="img/', 'src="../img/').replace('archive.html?v=nik4','archive.html?v=en2')
      if(path.endsWith('/journey.js'))js=js.replace(".replace('.',',')","")
      return {contents:js}
    })
    b.onLoad({filter:/\/src\/(atlas|encounters|small|chronicle|fleet)\.json$/},({path})=>{
      let v=JSON.parse(read(path,'utf8'))
      if(path.endsWith('atlas.json'))v.houses=localise(v.houses)
      else if(path.endsWith('small.json')){
        for(const [id,row] of Object.entries(v)){
          const copy=entry(id)
          row[0]=copy.title
          row[1]=copy.author
          if(row[3])row[3]='../'+row[3]
          if(copy.date)row[4]=copy.date
        }
      }else v=localise(v)
      return {contents:JSON.stringify(v),loader:'json'}
    })
  }}]
})
const index=read(join(root,'index.html'),'utf8')
const arc=read(join(root,'archive.html'),'utf8')
const photoPaths=s=>s.replaceAll('"img/','"../img/').replaceAll('"data/','"../data/')
const english=s=>s.replace('lang="ru"','lang="en"')
const revision=(await import('node:crypto')).createHash('sha256').update(read(join(en,'app.js'))).digest('hex').slice(0,12)
let city=english(photoPaths(markup(index.replace('Не удалось открыть данные карты. Обновите страницу в современном браузере.',tr('Не удалось открыть данные карты. Обновите страницу в современном браузере.'))))).replace(/app\.js\?v=\w+/, 'app.js?v='+revision)
const [before,code]=arc.split('<script>')
const start=code.indexOf('let library={'),end=code.indexOf(';records=library.rows;',start)
if(start<0||end<0)throw Error('Missing archive data')
const library=JSON.parse(code.slice(start+12,end))
const original=library.rows
if(Object.keys(catalogue).length!==original.length)throw Error('Check English catalogue against catalog.json')
library.rows=original.map(row=>{
  const copy=entry(row.id)
  for(const field of ['note','place','date','rights','origin']){
    if(/[а-яё]/i.test(row[field]) && !copy[field] && !/^https?:/.test(row[field])){
      throw Error('Untranslated '+field+' for '+row.id)
    }
  }
  return {...row,kind:tr(row.kind),...copy}
})
// Rewrite web previews only. Downloadable catalogue paths stay relative to the collection.
for(const [id,path] of Object.entries(library.photos)){
  if(path.startsWith('img/'))library.photos[id]='../'+path
}
const bilingual=original.map(r=>[r.title,r.author,r.place].join(' '))
const scripts=literals(code.slice(end,code.indexOf('</script>')))
if(!scripts.includes('const originalLabels=[]'))throw Error('Missing archive search index')
let archive=english(markup(before))+'<script>'+photoPaths(literals(code.slice(0,start)))+
  'let library='+JSON.stringify(library).replaceAll('</','<\\/')+
  scripts.replace('const originalLabels=[]',()=>'const originalLabels='+JSON.stringify(bilingual).replaceAll('</','<\\/'))+
  '</script></body></html>'
write(join(en,'index.html'),language(city,true,''))
write(join(en,'archive.html'),language(archive,true,'archive.html'))
write(join(root,'index.html'),language(index,false,''))
write(join(root,'archive.html'),language(arc,false,'archive.html'))
for(const english of [false,true]){
 const name=english?'promo-en':'promo-ru',dir=join(english?en:root,'promo')
 mkdirSync(dir,{recursive:true})
 write(join(dir,'index.html'),language(read('locales/'+name+'.html','utf8'),english,'promo/'))
}
if(misses.size)throw Error('Missing translations: '+JSON.stringify([...misses].map(x=>x.slice(0,80))))
