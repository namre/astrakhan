"""Generate the lightweight RU and EN player from matching catalogue IDs."""
import json,re,sys,struct
from pathlib import Path
src=Path(__file__).parent
read=lambda name:(src/name).read_text()
dst=Path(sys.argv[1])
labels=json.loads(read('labels.json'))
data=json.loads(read('guide.json'))
places=json.loads(read('places.json'))
records={int(r['origin'][-3:]):r for r in json.loads(Path('catalog.json').read_text()) if r['author']=='Фритьоф Нансен'}
assert set(records)=={s['n'] for s in data} and len(data)==15
for i,lang in enumerate(('ru','en')):
 shots=[]
 for obj in data:
  n=obj['n']
  row=records[n]
  shot={k:v for k,v in obj.items() if k not in ('ru','en')}
  # The preview and full scan have the same proportions.
  head=(dst/'img'/(row['id']+'.webp')).read_bytes()[:30]
  assert head[12:16]==b'VP8 ' and head[23:26]==b'\x9d\x01\x2a'
  w,h=struct.unpack('<HH',head[26:30])
  shot.update(copy=obj[lang],id=row['id'],url=row['url'],aspect=round(w/h,6),video=(dst/'nansen'/'motion'/f'{n}.mp4').is_file(),track=f'read-{lang}{n}.mp3')
  shots.append(shot)
 html=read('index.html')
 fields=dict(LANG=lang,OTHER='RU' if i else 'EN',TITLE=('Астрахань глазами Нансена','Astrakhan through Nansen’s Eyes')[i],
  DESCRIPTION=('13 июля 1925 года. Аудиоэкскурсия от кремля до рыбацких пристаней по 15 фотографиям Фритьофа Нансена.','13 July 1925. An audio tour from the Kremlin to the fishing wharves in 15 photographs by Fridtjof Nansen.')[i],
  SHOTS=json.dumps(dict(shots=shots,places=[{**a,'name':a['name'][i],'note':a['note'][i]} for a in places],labels={key:value[i] for key,value in labels.items()}),ensure_ascii=False,separators=(',',':')).replace('</','<\\/'),
  STYLE=read('style.css'),LANGUAGE=Path('locales/language.js').read_text(),PLAYER=read('player.js').replace('/* @MOTION@ */',read('motion.js')),FONTS=''.join(re.findall(r'@font-face\s*\{[^}]+\}',(dst/'index.html').read_text())))
 assert fields['FONTS']
 target=dst/('en' if i else '')/'nansen'
 target.mkdir(parents=True,exist_ok=True)
 (target/'index.html').write_text(re.sub('@([A-Z]+)@',lambda m:fields[m[1]],html))
