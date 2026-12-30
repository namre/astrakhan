"""Regenerate hoith.json, the building years for the pinned contours in docs/data/geo*.bin.

python3 src/hoith.py EXTRACT     needs shapely and numpy

EXTRACT is a gzip JSON list, one object per building, with the columns geom
(GeoPackage blob in hex, EPSG:3857), r_year_int, r_years_str and r_adress. Take the
rows with city = 'astrakhan' from HOITH_database_231118.gpkg, which the publisher
offers at https://kontikimaps.ru/how-old/cities250/datasets?p=cities250

A year is taken when one outline of the dataset is the same house as the contour
(shared area at least 0.6 of the union), or when the contour lies inside one.
Left out:
- texts that give a decade or several years after 1917;
- 1917 and before on five storeys and more, before 1960 on nine and more. The
  dataset gives a new house the year of the one that stood at its address.
Every year up to 1917 is kept as one class. The dataset writes 1917 for "before".

hoith.json: one sign per contour. Space is no year, ! is before 1918, then # is
1918 and so on through the printable signs except the backslash. A sign after ~
continues past the end of that row.
"""
import gzip,hashlib,json,math,re,sys
from collections import defaultdict
from pathlib import Path
import numpy as np
from shapely import wkb
from shapely.affinity import affine_transform
from shapely.geometry import Polygon
from shapely.ops import transform
from shapely.strtree import STRtree
src=Path(__file__).parent
D=json.loads(gzip.decompress(b''.join(p.read_bytes() for p in sorted((src.parent/'docs/data').glob('geo*.bin'),key=lambda p:int(p.stem[3:])))))
rings=[b[2] for b in D['b']]
pin=hashlib.sha256(json.dumps(rings,separators=(',',':')).encode()).hexdigest()[:16]
house=[Polygon(list(zip(a[::2],a[1::2]))).buffer(0) for a in rings]
rows=json.load(gzip.open(sys.argv[1]))

# Web Mercator to local metres. The two projections differ by a scale of 0.05 %, up
# to 3 m at the edge of the city, which is fitted on outlines of equal area.
def local(X,Y,Z=None):
 lon=np.asarray(X)/6378137*180/math.pi;lat=np.degrees(2*np.arctan(np.exp(np.asarray(Y)/6378137))-math.pi/2)
 return (lon-48.031)*111320*math.cos(math.radians(46.35)),(46.35-lat)*111132
def shape(h):
 b=bytes.fromhex(h);return transform(local,wkb.loads(b[8+[0,32,48,48,64][b[3]>>1&7]:])).buffer(0)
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
count=defaultdict(int);years=[0]*len(house)
for i,(u,j,inside) in best.items():
 if u<.6 and inside<.8:count['unclear match']+=1;continue
 count['matched']+=1
 year,text=rows[j]['r_year_int'],rows[j]['r_years_str'] or '';h=D['b'][i][0]
 if not year:continue
 count['with a year']+=1;year=int(year)
 if year>1917 and not re.fullmatch(r'\d{4}',text):count['vague']+=1;continue
 if h>=17 and year<=1917 or h>=25 and year<1960:count['too tall']+=1;continue
 years[i]=max(year,1917);count['before 1918' if year<=1917 else 'exact']+=1
signs=[chr(c) for c in range(33,126) if c not in(34,92)]
def sign(y):
 if not y:return ' '
 n=y-1917;return signs[n] if n<len(signs) else '~'+signs[n-len(signs)]
(src/'hoith.json').write_text(json.dumps({'source':'https://how-old-is-this.house','dataset':'https://kontikimaps.ru/how-old/cities250/datasets?p=cities250','version':'2023-11-18','license':'ODbL 1.0','changes':'Years moved to the contours by shared area, see hoith.py','contours':len(house),'geometry':pin,'years':''.join(map(sign,years))},ensure_ascii=False)+'\n')
print(pin,'residual',round(float(np.median(off)),2),dict(count))
