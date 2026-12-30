#!/usr/bin/env python3
"""Write monuments.json and facts.json from the research on the protected houses.

  python3 register/monuments.py FOLDER

FOLDER holds candidates.json, extra.json and catalogue-facts.json. The decisions on
single houses are in monuments-notes.json, see README.md. Afterwards: npm run build.
"""
import json,sys
from pathlib import Path
here=Path(__file__).resolve().parent
read=lambda p:json.loads(Path(p).read_text(encoding='utf8'))
folder=Path(sys.argv[1])
notes=read(here/'monuments-notes.json')
geometry=read(here/'base.json')['geometry']
catalogue={a[0]:a for a in read(here/'../src/atlas.json')['houses']}
note=lambda kind,x:notes[kind].get(str(x['contour']))
# What needsCheck says against the year. Such a house stands from 1975, as any other one.
DOUBTS={
 'запись ансамбля':'the date belongs to the church or the ensemble',
 'этажей':'more storeys than the monument has',
 'указан «Забор»':'the monument may be the fence',
 'охранная запись':'the date belongs to the street',
 'в OpenStreetMap стоит другой год':'OpenStreetMap has another year',
 'нет даты':'no date of its own',
 'сама ли это мечеть':'the mosque is contour 4251',
 'временная или малая':'a small later building',
}
NOT_ITS_DATE={DOUBTS['запись ансамбля'],DOUBTS['нет даты']}
STREETS=[('улица Ак Королёва','улица Академика Королёва'),('улица Ан Сергеева','улица Анатолия Сергеева'),
 ('улица Кр набережная','улица Красная Набережная'),('улица Красная набережная','улица Красная Набережная'),
 ('улица З. Космодемьянской','улица Зои Космодемьянской'),('улица М. Аладьина','улица Михаила Аладьина'),
 ('М. Максаковой улица','улица Марии Максаковой'),('1 Мая набережная','набережная 1 Мая'),
 ('Комсомольская улица / 49 Комсомольская улица, 51','Комсомольская улица, 49/51')]
def address(s):
 for a,b in STREETS:s=s.replace(a,b)
 return s
def story(x):
 found={k:x[k] for k in ('fact','factEn','source') if x.get(k)}
 if found and note('earlier',x):found['earlier']=note('earlier',x)
 return found
def house(x):
 x={**x,**(note('set',x) or {})}
 h={'contour':x['contour'],'fid':int(x['fid']),'year':x['year']}
 flags='; '.join(x.get('needsCheck') or [])
 start,why=(None,note('undated',x)) if note('undated',x) else note('from',x) or (None,None)
 if not why and 'year' not in (note('set',x) or {}):why=next((w for k,w in DOUBTS.items() if k in flags),None)
 if why:h.update({'from':start,'why':why})
 # Only a house with a name of its own or a story gets a card: the others keep the year.
 if x['name'] in notes['nameless'] and not x.get('fact') or note('noCard',x):return h
 if why not in NOT_ITS_DATE:h['date']=x['dateText'].replace(', 1916–1987 гг.','')
 h.update(name=x['name'],nameEn=x['nameEn'],address=address(x['address']),**story(x))
 if x.get('yearSource'):h['yearSource']=x['yearSource']
 if 'название исправлено' in flags:h['misnamed']=1
 return h
def write(name,head,key,rows):
 rows=sorted(rows,key=lambda h:h['contour'])
 text=json.dumps(head,ensure_ascii=False)[:-1]+(', ' if head else '')+json.dumps(key)+': [\n '+',\n '.join(json.dumps(h,ensure_ascii=False) for h in rows)+'\n]}\n'
 (here/name).write_text(text,encoding='utf8')
 return rows
rows=write('monuments.json',{'license':'ODbL 1.0','source':'https://how-old-is-this.house','geometry':geometry},'houses',
 [house(x) for x in read(folder/'candidates.json') if not x.get('drop')])
facts=write('facts.json',{},'houses',
 [{'contour':x['contour'],'id':catalogue[x['contour']][1],**story(x)} for x in read(folder/'catalogue-facts.json')+read(folder/'extra.json') if x.get('fact') and x['contour'] in catalogue])
print(len(rows),'houses,',sum('name' in h for h in rows),'with a card,',sum('fact' in h for h in rows),'with a story,',sum(h.get('from',1) is None for h in rows),'without a year of their own;',len(facts),'stories for the catalogue')
