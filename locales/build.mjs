// Generate a second, static site. Only translate authored display strings.
// Never run translation against user input, source URLs, OCR, IDs or 3D geometry.
import { readFileSync as read, writeFileSync as write, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
import { gzipSync,gunzipSync } from 'node:zlib'
import { tokenizer } from 'acorn'
import { build } from 'esbuild'
import { latinAddress } from './addresses.js'
import { englishDate } from './dates.js'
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
const modules='app|cinemaHistory|placeHistory|stories|cityLife|wallHistory|volgaWalk|theatre|journey|mobility|dig|plateViews|platforms|portraits|raf|river|games'
const lang=read('locales/language.js','utf8')
const site='https://astrakhan.namre.app/'
// Messengers and search engines read these tags without running any script.
// Canonical Russian addresses keep ?lang=ru: the bare path redirects by browser language.
const address=(english,file)=>site+(english?'en/'+file:file+'?lang=ru')
const previews={
  '':{image:'city',
    ru:['Астрахань · Город во времени','Прогуляйтесь по Астрахани разных эпох в 3D. Кремль и Белый город, трамваи, рассказы горожан и старые фотографии.','Вид на Астраханский кремль с собором и колокольней'],
    en:['Astrakhan · A City Through Time','Walk through Astrakhan across the centuries in 3D. The Kremlin and the White City, trams, residents’ stories and old photographs.','View of the Astrakhan Kremlin with its cathedral and bell tower']},
  'archive.html':{image:'archive',
    ru:['Исторический архив Астрахани','Фотографии, открытки, карты и книги об Астрахани с указанием источников. Поиск по каталогу и по текстам изданий.','Исторические изображения Астрахани из архива'],
    en:['Historical Archive of Astrakhan','Photographs, postcards, maps and books about Astrakhan, with sources. Search the catalogue and the text of the books.','Historical images of Astrakhan from the archive']}
}
function preview(page,english,file){
  const {image,...copy}=previews[file],[title,description,alt]=copy[english?'en':'ru']
  const url=address(english,file),picture=site+'share/'+image+(english?'-en':'-ru')+'.jpg'
  const attr=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;')
  const meta=(kind,rows)=>rows.map(([k,v])=>'<meta '+kind+'="'+k+'" content="'+attr(v)+'">').join('\n')
  return page.replace('</title>',()=>'</title>\n<link rel="canonical" href="'+url+'">\n'+meta('name',[['description',description],['twitter:card','summary_large_image']])+'\n'+
    meta('property',[['og:type','website'],['og:site_name',previews[''][english?'en':'ru'][0]],['og:locale',english?'en_US':'ru_RU'],['og:url',url],['og:title',title],['og:description',description],
      ['og:image',picture],['og:image:type','image/jpeg'],['og:image:width','1200'],['og:image:height','630'],['og:image:alt',alt]]))
}
function language(page,english,file){
  const ru='https://astrakhan.namre.app/'+file
  const alt='<link rel="alternate" hreflang="ru" href="'+ru+'?lang=ru"><link rel="alternate" hreflang="en" href="'+ru.replace('.app/','.app/en/')+'">'
  const button=english?'<button id="language" type="button" class="glass" lang="ru" aria-label="На русском" title="На русском">RU</button>':'<button id="language" type="button" class="glass" lang="en" aria-label="Switch to English" title="English">EN</button>'
  page=page.replace(/<meta charset="utf-8">/i,m=>m+'<script>'+lang+'</script>'+alt)
  if(!file)return page.replace('<button id="more"',m=>button+m)
  if(file==='archive.html')return page.replace('<body><header>','<body><header>'+button).replace('</style>','#language{float:right;border:1px solid #fff6;color:#ffdc94;background:#16333a;padding:8px 13px;border-radius:22px;font:bold 13px Manrope;cursor:pointer;margin:0 0 6px 12px}</style>')
  return page.replace('<div class="actions">','<div class="actions">'+button)
}
const games=readdirSync('src/games').filter(f=>!['shell.js','stage.js'].includes(f)).sort()
rmSync(join(en,'games'),{recursive:true,force:true})
await build({
  entryPoints:games.map(f=>'src/games/'+f),bundle:true,minify:true,format:'esm',outdir:join(en,'games'),
  plugins:[{name:'language',setup(b){b.onLoad({filter:/\/src\/games\/\w+\.js$/},({path})=>({contents:literals(read(path,'utf8'))}))}}]
})
const stamp=createHash('sha256')
for(const f of games)stamp.update(read(join(en,'games',f)))
await build({
  entryPoints:['src/app.js'],bundle:true,minify:true,outfile:join(en,'app.js'),define:{GAMES_BUILD:JSON.stringify(stamp.digest('hex').slice(0,12))},
  plugins:[{name:'language',setup(b){
    b.onLoad({filter:new RegExp('/src/('+modules+')\\.js$')},({path})=>{
      let js=literals(read(path,'utf8'))
      if(path.endsWith('/app.js')) js=js.replace('src="people/', 'src="../people/').replace('src="img/', 'src="../img/')
      if(path.endsWith('/journey.js'))js=js.replace(".replace('.',',')","")
      return {contents:js}
    })
    b.onLoad({filter:/\/src\/(atlas|encounters|small|chronicle|fleet|monuments20)\.json$/},({path})=>{
      let v=JSON.parse(read(path,'utf8'))
      if(path.endsWith('atlas.json'))v.houses=v.houses.map(([key,code,group,start,name,date,street,...at])=>[key,code,group,start,tr(name),englishDate(date),latinAddress(street),...at])
      else if(path.endsWith('monuments20.json'))v=v.map(({guess,...m})=>({...m,name:tr(m.name),address:tr(m.address),fact:tr(m.fact)}))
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
const english=s=>s.replace('lang="ru"','lang="en"').replaceAll('"/promo/?lang=ru"','"/en/promo/"').replaceAll('"/?lang=ru"','"/en/"')
const revision=createHash('sha256').update(read(join(en,'app.js'))).digest('hex').slice(0,12)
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
// The city requests this only when search opens. Keep OCR, URLs and images out.
// The translation pairs let visitors use the other language for proper names.
const archiveFields=r=>[r.title,r.date,r.kind,[r.author,r.place,r.note,r.origin].join(' ')]
const searchRows=original.map((r,i)=>[r.id, archiveFields(r), archiveFields(library.rows[i])])
const names=Object.entries(words).filter(([key])=>key.length<=150&&!/[<>"@]/.test(key))
const housesAt=path=>JSON.parse(gunzipSync(read(join(path,'data/monuments.bin')))).houses
const ruHouses=housesAt(root),enHouses=housesAt(en)
for(const [id,row] of Object.entries(ruHouses)){
 for(const i of [3,5])if(row[i]&&enHouses[id][i])names.push([row[i],enHouses[id][i]])
}
write(join(root,'data/search.bin'),gzipSync(JSON.stringify({archive:searchRows,names}),{level:9}))
const bilingual=original.map(r=>[r.title,r.author,r.place].join(' '))
const scripts=literals(code.slice(end,code.indexOf('</script>')))
if(!scripts.includes('const originalLabels=[]'))throw Error('Missing archive search index')
let archive=english(markup(before))+'<script>'+photoPaths(literals(code.slice(0,start)))+
  'let library='+JSON.stringify(library).replaceAll('</','<\\/')+
  scripts.replace('const originalLabels=[]',()=>'const originalLabels='+JSON.stringify(bilingual).replaceAll('</','<\\/'))+
  '</script></body></html>'
for(const [page,isEnglish,file] of [[city,true,'index.html'],[archive,true,'archive.html'],[index,false,'index.html'],[arc,false,'archive.html']]){
  const path=file==='index.html'?'':file
  write(join(isEnglish?en:root,file),language(preview(page,isEnglish,path),isEnglish,path))
}
const pages=['','archive.html','nansen/','promo/']
write(join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+
  pages.flatMap(file=>[false,true].map(isEnglish=>'<url><loc>'+address(isEnglish,file)+'</loc>'+[false,true].map(e=>'<xhtml:link rel="alternate" hreflang="'+(e?'en':'ru')+'" href="'+address(e,file)+'"/>').join('')+'</url>')).join('\n')+'\n</urlset>\n')
write(join(root,'robots.txt'),'User-agent: *\nAllow: /\n\nSitemap: '+site+'sitemap.xml\n')
for(const english of [false,true]){
 const name=english?'promo-en':'promo-ru',dir=join(english?en:root,'promo')
 mkdirSync(dir,{recursive:true})
 write(join(dir,'index.html'),language(read('locales/'+name+'.html','utf8'),english,'promo/'))
}
if(misses.size)throw Error('Missing translations: '+JSON.stringify([...misses].map(x=>x.slice(0,80))))
