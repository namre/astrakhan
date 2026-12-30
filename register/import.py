"""Import the base of the house register. Never edit base.tsv by hand, see README.md.

python3 register/import.py EXTRACT EXTRA [FOLDER]     needs shapely and numpy

EXTRACT is a gzip JSON list, one object per building, with all columns of the dataset
and geom as a GeoPackage blob in hex, EPSG:3857. Take the rows with city = 'astrakhan'
from HOITH_database_231118.gpkg, which the publisher offers at
https://kontikimaps.ru/how-old/cities250/datasets?p=cities250
EXTRA is a gzip JSON object of the columns left out of EXTRACT, by fid. {} if none are.

base.tsv keeps every building with at least one parameter, matched or not, as the
dataset gives it. Empty means unknown, and so do zero and negative floors. A column is
a field of schema.json with a "column". What the application makes of a year is
decided in register.mjs.

contours: indices in docs/data/geo*.bin, 120=97 for a shared area of 97 % of the union,
120<85 for a contour with 85 % of its area inside this building. lon and lat are a
point inside the building and outlast a new export of the map.
"""
import gzip,hashlib,json,math,sys
from collections import defaultdict
from pathlib import Path
import numpy as np
from shapely import transform,wkb
from shapely.affinity import affine_transform
from shapely.geometry import Polygon
from shapely.strtree import STRtree
here=Path(__file__).parent;out=Path(sys.argv[3]) if len(sys.argv)>3 else here
fields={k:f for k,f in json.loads((here/'schema.json').read_text())['fields'].items() if 'column' in f}
D=json.loads(gzip.decompress(b''.join(p.read_bytes() for p in sorted((here.parent/'docs/data').glob('geo*.bin'),key=lambda p:int(p.stem[3:])))))
rings=[b[2] for b in D['b']]
pin=hashlib.sha256(json.dumps(rings,separators=(',',':')).encode()).hexdigest()[:16]
house=[Polygon(list(zip(a[::2],a[1::2]))).buffer(0) for a in rings]
rows=json.load(gzip.open(sys.argv[1]));extra=json.load(gzip.open(sys.argv[2]))
for r in rows:r.update(extra.pop(str(r['fid']),{}))
assert not extra,'EXTRA has unknown fid: '+' '.join([*extra][:5])

# Web Mercator to local metres. The two projections differ by a scale of 0.05 %, up
# to 3 m at the edge of the city, which is fitted on outlines of equal area.
def local(X,Y):
 lon=np.asarray(X)/6378137*180/math.pi;lat=np.degrees(2*np.arctan(np.exp(np.asarray(Y)/6378137))-math.pi/2)
 return (lon-48.031)*111320*math.cos(math.radians(46.35)),(46.35-lat)*111132
def raw(h):
 b=bytes.fromhex(h);return wkb.loads(b[8+[0,32,48,48,64][b[3]>>1&7]:])
def shape(h):return transform(raw(h),lambda p:np.c_[local(p[:,0],p[:,1])]).buffer(0)
theirs=[shape(r['geom']) for r in rows]
def overlaps():
 tree=STRtree(theirs)
 for i,p in enumerate(house):
  for j in map(int,tree.query(p)):
   c=p.intersection(theirs[j]).area
   if c>1:yield i,j,c/(p.area+theirs[j].area-c),c/p.area
same=np.array([(*theirs[j].centroid.coords[0],*house[i].centroid.coords[0]) for i,j,u,_ in overlaps() if u>.5 and abs(theirs[j].area/house[i].area-1)<.02])
X=np.c_[same[:,:2],np.ones(len(same))];good=np.ones(len(same),bool)
for _ in range(8):
 M=np.linalg.lstsq(X[good],same[good,2:],rcond=None)[0];off=np.hypot(*(X@M-same[:,2:]).T);good=off<max(.15,np.percentile(off[good],90)*1.5)
theirs=[affine_transform(p,[M[0,0],M[1,0],M[0,1],M[1,1],M[2,0],M[2,1]]) for p in theirs]
best=defaultdict(lambda:(0,))
for i,j,u,inside in overlaps():best[i]=max(best[i],(u,j,inside))
count=defaultdict(int);found=defaultdict(list)
for i,(u,j,inside) in sorted(best.items()):
 if u<.6 and inside<.8:count['unclear match']+=1;continue
 count['contours matched']+=1
 found[j].append(f'{i}={u*100:.0f}' if u>=.6 else f'{i}<{inside*100:.0f}')
def value(row,f):
 v=row.get(f['column'])
 if v is None or v=='':return ''
 if f['type'] in('year','integer','flag'):return str(int(v)) if v>0 else ''
 assert not set(v)&set('\t\r\n'),row['fid'];return v
lines=[]
for j,row in sorted(enumerate(rows),key=lambda r:r[1]['fid']):
 cells=[value(row,f) for f in fields.values()]
 if not any(cells):continue
 p=raw(row['geom']).representative_point()
 lon=p.x/6378137*180/math.pi;lat=math.degrees(2*math.atan(math.exp(p.y/6378137))-math.pi/2)
 lines.append('\t'.join([str(row['fid']),' '.join(found[j]),f'{lon:.5f}',f'{lat:.5f}',*cells]))
 count['with a contour']+=bool(found[j])
 for k,c in zip(fields,cells):count[k]+=bool(c)
text='\n'.join(['\t'.join(['fid','contours','lon','lat',*fields]),*lines])+'\n'
(out/'base.tsv').write_text(text)
(out/'base.json').write_text(json.dumps({'source':'https://how-old-is-this.house','dataset':'https://kontikimaps.ru/how-old/cities250/datasets?p=cities250','version':'2023-11-18','license':'ODbL 1.0','changes':'Rows of Astrakhan with at least one parameter. Outlines replaced by a point and by the matching contours, see import.py','features':len(rows),'records':len(lines),'contours':len(house),'geometry':pin,'sha256':hashlib.sha256(text.encode()).hexdigest()},ensure_ascii=False,indent=1)+'\n')
print('residual',round(float(np.median(off)),2),dict(count))
