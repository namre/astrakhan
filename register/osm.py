"""Heights, storeys and building sites that OpenStreetMap has for the contours.

python3 register/osm.py EXTRACT.osm.pbf DATE     needs osmium, shapely and numpy

EXTRACT covers the city, for example cut from the South federal district of
https://download.geofabrik.de/russia/south-fed-district.html DATE is its day.
Writes osm.json: per contour the object in OpenStreetMap and its tags height,
building:levels and start_date, and "construction" for building=construction. Contours
with none of them, or without a counterpart (shared area under 0.6 of the union), are
left out or listed in "missing". The heights in docs/data/geo*.bin are real only where
this file has levels or a height, the others are placeholders.
"""
import gzip,hashlib,json,math,sys
from pathlib import Path
import osmium
from shapely.geometry import Polygon
from shapely.strtree import STRtree
here=Path(__file__).parent
D=json.loads(gzip.decompress(b''.join(p.read_bytes() for p in sorted((here.parent/'docs/data').glob('geo*.bin'),key=lambda p:int(p.stem[3:])))))
rings=[b[2] for b in D['b']]
pin=hashlib.sha256(json.dumps(rings,separators=(',',':')).encode()).hexdigest()[:16]
theirs=[]
class Buildings(osmium.SimpleHandler):
 def area(self,a):
  if 'building' not in a.tags:return
  # The local grid, as in register.mjs.
  ring=[((n.lon-48.031)*76879.9,(46.35-n.lat)*111160.1) for n in next(iter(a.outer_rings()))]
  if max(abs(ring[0][0]),abs(ring[0][1]))<15000:theirs.append((('way/' if a.from_way() else 'relation/')+str(a.orig_id()),dict(a.tags),Polygon(ring).buffer(0)))
Buildings().apply_file(sys.argv[1],locations=True)
tree=STRtree([p for *_,p in theirs])
found={};missing=[]
for i,a in enumerate(rings):
 p=Polygon(list(zip(a[::2],a[1::2]))).buffer(0);best=(0,-1)
 for j in map(int,tree.query(p)):
  q=theirs[j][2];common=p.intersection(q).area
  if common:best=max(best,(common/(p.area+q.area-common),j))
 if best[0]<.6:missing.append(i);continue
 name,tags,_=theirs[best[1]];row={}
 for key,tag in (('levels','building:levels'),('height','height')):
  try:row[key]=float(tags[tag].split()[0].replace(',','.'));row[key]=int(row[key]) if row[key]==int(row[key]) else row[key]
  except (KeyError,ValueError,IndexError):pass
 if tags['building']=='construction':row['construction']=1
 if row:
  if 'start_date' in tags:row['start']=tags['start_date']
  found[i]={'id':name,**row}
head={'source':'https://download.geofabrik.de/russia/south-fed-district.html','attribution':'© OpenStreetMap contributors','license':'ODbL 1.0','date':sys.argv[2],'geometry':pin,'missing':missing}
(here/'osm.json').write_text(json.dumps(head,ensure_ascii=False)[:-1]+',\n"contours": {\n'+',\n'.join(f'"{i}": '+json.dumps(r,ensure_ascii=False) for i,r in found.items())+'\n}}\n')
print(len(theirs),'buildings,',len(found),'contours with tags,',len(missing),'without a counterpart,',sum('construction' in r for r in found.values()),'sites')
