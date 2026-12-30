"""After building, serve docs/ and run
python3 -u tests/place_history.py http://127.0.0.1:3000 [flat] [webgl]
Needs Python Playwright and Chromium (set CHROMIUM to override its location).
"""
from playwright.sync_api import sync_playwright
from urllib.parse import unquote,urlsplit
import math,sys,os,shutil
if len(sys.argv)<2 or set(sys.argv[2:])-{'flat','webgl'}:
 sys.exit(__doc__)
base=sys.argv[1].rstrip('/')
modes=sys.argv[2:] or ['flat','webgl']
def run(browser,mode):
 flat=mode=='flat'
 page=browser.new_page(locale='ru-RU',viewport={'width':390,'height':844} if flat else {'width':1080,'height':740},device_scale_factor=1 if flat else .65,reduced_motion='reduce',has_touch=flat)
 errors=[]
 page.add_init_script('Object.defineProperty(navigator,"share",{value:async d=>window.testShared=d.url})')
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.set_default_timeout(100000 if not flat else 30000)
 def ready(lang='ru'):
  page.wait_for_function('lang=>document.documentElement.dataset.city==="ready"&&document.documentElement.lang===lang',arg=lang)
  page.wait_for_timeout(240)
  assert not errors,errors[:5]
 def open_at(id,lang='ru'):
  page.goto(base+('/?lang=ru#' if lang=='ru' else '/en/#')+id,wait_until='domcontentloaded')
  ready(lang)
  page.wait_for_function('!document.querySelector("#panel").hidden')
 def snapshot():
  page.wait_for_timeout(340)
  assert page.locator('#panel').is_visible(),str(page.url)
  assert page.locator('#sharePanel').is_visible()
  url=page.evaluate("()=>{window.testShared='';document.querySelector('#sharePanel').click();return window.testShared}")
  fragment=unquote(urlsplit(url).fragment)
  print(mode,fragment,flush=True)
  id,camera=fragment.split('~',1)
  data=camera.split(',')
  assert len(data)>=7 and all(math.isfinite(float(x)) for x in data[1:7]),camera
  assert data[0] in ('f','w','m') and (not flat or data[0]=='m')
  assert not errors,errors
  return fragment,id,camera
 def gesture():
  # Choose clear canvas in the area above the card (mobile) or to its right.
  pos=page.evaluate("""()=>{
    const r=document.querySelector('#panel').getBoundingClientRect()
    for(let y=155;y<innerHeight-115;y+=22)for(let x=innerWidth-144;x>80;x-=21)
     if((x>r.right||y<r.top)&&document.elementFromPoint(x,y)?.id==='city')return {x,y}
  }""")
  assert pos, 'no exposed canvas'
  x,y=pos['x'],pos['y']
  page.mouse.move(x,y)
  page.mouse.down()
  page.mouse.move(x-29,y+27,steps=2)
  page.mouse.up()
  page.mouse.wheel(0,-153)
  page.wait_for_timeout(480)
 def epoch(y,walk=False):
  if walk:page.locator('#walkYears [data-year="%s"]'%y).click()
  else:page.locator('#scale button').filter(has_text=str(y)).first.evaluate('b=>b.click()')
  page.wait_for_timeout(100)
 def result(q,sel):
  if not page.locator('#term').is_visible():page.locator('#search').click()
  page.locator('#term').fill(q)
  page.locator('#results '+sel).first.click(timeout=36000)
  page.wait_for_function("!document.querySelector('#term')")
  page.wait_for_timeout(420)
 def reload_check(expected,lang='ru'):
  page.reload(wait_until='domcontentloaded')
  ready(lang)
  assert snapshot()==expected,expected
 def pick_house():
  # This is the Grigoriev card, with the camera moved over the unmarked
  # Gurbolikov lot. The canvas is centred in the space left by the panel.
  camera='m,131.5,-247,0,0,1.57075,100' if flat else 'f,131.5,-247,6.2,0.41,0.18,30'
  open_at('house-3010032002-1912~'+camera)
  # A same-document change of the hash does not wait for Three to draw.
  page.wait_for_function("location.hash.startsWith('#spot-1912-nik-grigoriev~')")
  page.evaluate('() => new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))')
  assert 'seven' not in page.url
  pos=page.evaluate("""()=>{
   const r=document.querySelector('#panel').getBoundingClientRect(),mobile=innerWidth<=800
   const x=mobile?innerWidth/2:(r.right+11+innerWidth-64)/2,y=mobile?(112+r.top)/2:(innerHeight+70-85)/2
   return {x,y,target:document.elementFromPoint(x,y)?.id}
  }""")
  assert pos['target']=='city',pos
  if flat:page.touchscreen.tap(pos['x'],pos['y'])
  else:page.mouse.click(pos['x'],pos['y'])
  page.wait_for_function('location.hash.startsWith("#spot-1912-nik-seven~")')
  assert snapshot()[1]=='spot-1912-nik-seven'
  print(mode,'pick an unmarked house OK')
 try:
  open_at('nik-1912-seven')
  v=snapshot()
  assert v[1]=='nik-1912-seven'
  assert v[2].startswith('m,' if flat else 'f,')
  page.locator('#walkViews button').nth(1).click()
  gesture()
  changed=snapshot()
  assert changed[2]!=v[2]
  for y in [1925,1896,1912]:
   epoch(y,True)
   got=snapshot()
   assert got[1]=='nik-%s-seven'%y and got[2]==changed[2],(changed,got)
  reload_check(changed)
  page.locator('#language').click()
  ready('en')
  assert snapshot()==changed
  print(mode,'old stop, year, gesture, reload and language OK')
  if not flat:
   for m in ['map','walk']:
    page.locator('[data-mode="'+m+'"]').click()
    init=snapshot()
    assert init[2].startswith(m[0]+',')
    epoch(1925 if m=='map' else 1912,True)
    now=snapshot()
    assert now[2]==init[2]
    reload_check(now,'en')
   print(mode,'WebGL map + walk OK')
  page.locator('#language').click()
  ready('ru')
  result('Гурболиковых','[data-spot="nik-seven"]')
  first=snapshot()
  assert 'seven' in first[1]
  gesture()
  selected=snapshot()
  assert first[2]!=selected[2]
  for y in [1925,1896,1912]:
   epoch(y)
   got=snapshot()
   assert 'seven' in got[1] and str(y) in got[1] and got[2]==selected[2]
  reload_check(got)
  for q in ['Адмиралтейская, 25','Никольская, 13','семь окон']:
   result(q,'[data-spot="nik-seven"]')
   assert 'seven' in snapshot()[1]
  print(mode,'historical place OK')
  result('Комсомольская набережная 18','[data-pos]')
  gesture()
  addr=snapshot()
  assert 'address-' in addr[1] and '1912' in addr[1],addr
  epoch(1985)
  newer=snapshot()
  assert '1985' in newer[1] and newer[2]==addr[2]
  reload_check(newer)
  print(mode,'address OK')
  if flat:
   for lang in ['ru','en']:
    open_at('house-185236-1985~m,771,-5,0,0,1.57078,229',lang)
    page.wait_for_function("document.querySelector('.place-history h2')?.innerText.match(/Октябрь|Oktyabr/)")
    cinema=snapshot()
    assert cinema[1]=='house-185236-1985' and cinema[2]=='m,771,-5,0,0,1.57078,229'
    assert page.locator('.site-evidence').inner_text().find('лимон' if lang=='ru' else 'lemon')>=0
    assert page.locator('#siteSources a[href="https://pastvu.com/p/542081"]').count()==1
    for date in (1958,1909,1985):
     page.locator(f'.site-dates [data-year-at="{date}"]').evaluate('b=>b.click()')
     assert snapshot()[1:3]==('house-185236-'+str(date),cinema[2])
    epoch(1912)
    assert ('Модерн' if lang=='ru' else 'Modern') in page.locator('.place-history h2').inner_text()
    assert snapshot()[2]==cinema[2]
    reload_check(snapshot(),lang)
    result('Октябрь','[data-spot="house-185236"]')
    assert snapshot()[1]=='house-185236-1912'
    open_at('house-152202-1912',lang)
    page.wait_for_function("location.hash.startsWith('#spot-1912-nik-azov~')")
    assert 'nik-azov' in snapshot()[1]
   print(mode,'monument register and bank OK')
  open_at('house-3010032002-1912')
  gesture()
  house=snapshot()
  epoch(1925)
  got=snapshot()
  assert '1925' in got[1] and house[2]==got[2]
  reload_check(got)
  print(mode,'monument OK')
  # The card must also survive a detour through an event or a person.
  for selector in ('[data-place="gaidai"]','[data-moment="bank"]','[data-story="film"]'):
   page.locator('.place-history '+selector).first.click()
   page.wait_for_function("!document.querySelector('.place-history')")
   assert 'История места' in page.locator('#backList').inner_text()
   page.locator('#backList').click()
   assert snapshot()==got
  print(mode,'return to the house OK')
  if flat:
   for lang in ('ru','en'):
    open_at('spot-1912-nik-seven',lang)
    page.locator('#search').click()
    term=page.locator('#term')
    term.fill('Гурболиковых')
    page.locator('#results [data-lib="pv196701"]').first.click()
    frame=page.frame_locator('#library iframe')
    frame.locator('[data-go-spot="nik-seven"]').click()
    page.wait_for_function("document.querySelector('#library').hidden")
    assert snapshot()[1]=='spot-1912-nik-seven'
    page.locator('#backList').click()
    assert term.input_value()=='Гурболиковых'
    # The year alone finds its stories first, the plan answers to its name.
    term.fill('Немецкий план')
    page.locator('#results [data-lib="karta11677"]').first.wait_for()
    term.fill('1942')
    page.locator('#results .item').first.wait_for()
    page.locator('#results [data-query]').click()
    frame.locator('#query').wait_for()
    page.wait_for_function("document.querySelector('#library iframe').contentDocument.querySelector('#query').value==='1942'")
    frame.locator('#back').click()
    assert term.input_value()=='1942'
    # Closing the archive steps back in the history; let that finish before a new address.
    page.wait_for_function("history.state?.stack?.at(-1)<3")
   print(mode,'archive → place → search → archive OK')
   open_at('house-3010032002-1912')
  pick_house()
  open_at('nik-1912-seven~f,0,0,NaN,0,1e2,0')
  assert snapshot()[1]=='nik-1912-seven'
  print(mode,'invalid camera fallback OK')
  assert not errors,errors
 except Exception:
  print('failure at',page.url,'errors',errors)
  try:
   print(page.locator('#content').inner_text(timeout=3000)[:480])
   page.screenshot(path='/tmp/p0-camera-'+mode+'-failure.jpg',quality=78,timeout=14000)
  except Exception: pass
  raise
 finally: page.close()
with sync_playwright() as pw:
 for mode in modes:
  args=['--disable-dev-shm-usage']+(['--disable-webgl'] if mode=='flat' else ['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
  browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'),args=args)
  try:run(browser,mode)
  finally:browser.close()
