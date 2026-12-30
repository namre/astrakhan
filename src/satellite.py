"""Regenerate wsf.json and clash.json for the pinned contours in docs/data/geo*.bin.

python3 src/satellite.py FOLDER     needs rasterio, shapely and numpy

FOLDER keeps the two tiles of the World Settlement Footprint Evolution, they are
downloaded when missing. Every contour takes the class of the 30 m cell under its
centroid. The raster dates the place and never the house: of 198 houses that are
known to be later than 2007 it marks 172 as built by 2007.

wsf.json    first year of the cell, one letter per contour, runs are counted.
            a-z are 1985-2010, L is 2011-2015, N was never marked. CC BY 4.0, (c) DLR
clash.json  undated contours that cannot stand beside their neighbours. Derived from
            OpenStreetMap geometry alone, ODbL 1.0. No satellite class goes in here.
"""
import gzip,hashlib,itertools,json,math,os,sys,urllib.request
from pathlib import Path
import numpy as np,rasterio
from shapely.geometry import LineString,Polygon
from shapely.strtree import STRtree
src=Path(__file__).parent;folder=Path(sys.argv[1])
SITE='https://download.geoservice.dlr.de/WSF_EVO/files/'
D=json.loads(gzip.decompress(b''.join(p.read_bytes() for p in sorted((src.parent/'docs/data').glob('geo*.bin'),key=lambda p:int(p.stem[3:])))))
atlas=json.loads((src/'atlas.json').read_text());blocks=json.loads((src/'blocks.json').read_text())
rings=[b[2] for b in D['b']]
pin=hashlib.sha256(json.dumps(rings,separators=(',',':')).encode()).hexdigest()[:16]
shape=lambda a:Polygon(list(zip(a[::2],a[1::2]))).buffer(0)
house=[shape(a) for a in rings]

# Classes. Local metres back to degrees, origin 46.350 N 48.031 E.
lon=np.array([48.031+p.centroid.x/(111320*math.cos(math.radians(46.35))) for p in house])
lat=np.array([46.35-p.centroid.y/111132 for p in house])
def cells(tile):
 name='WSFevolution_v1_'+tile;path=folder/(name+'.tif')
 if not path.exists():urllib.request.urlretrieve(SITE+name+'/'+name+'.tif',path)
 with rasterio.open(path) as d:
  inside=(lon>=d.bounds.left)&(lon<d.bounds.right)
  a=d.read(1);col=((lon-d.transform.c)/d.transform.a).astype(int);row=((lat-d.transform.f)/d.transform.e).astype(int)
  return np.where(inside,a[row,col.clip(0,d.width-1)],0)
west,east=cells('46_46'),cells('48_46')
year=np.where(lon<48,west,east)
letter=lambda y:'N' if y==0 else chr(97+y-1985) if y<=2010 else 'L'
runs=''.join(k+(str(n) if n>1 else '') for k,g in itertools.groupby(letter(int(y)) for y in year) for n in [len(list(g))])
(src/'wsf.json').write_text(json.dumps({'source':'https://geoservice.dlr.de/web/datasets/wsf_evo','title':'World Settlement Footprint (WSF) Evolution','attribution':'© DLR','license':'CC BY 4.0','changes':'The first year of the 30 m cell under the centroid of each contour','contours':len(rings),'geometry':pin,'runs':runs},ensure_ascii=False)+'\n')

# Contours to leave out before 2011.
sited={k for s in blocks['sites'] for k in s[2]}
free=lambda i:not D['b'][i][1] and i not in sited
out={}
tree=STRtree(house)
for i,p in enumerate(house):
 for j in map(int,tree.query(p)):
  if j<=i:continue
  common=p.intersection(house[j]).area
  if common<=20 and common<=.25*min(p.area,house[j].area):continue
  # Keep the outline with better evidence, then the larger one.
  a,b=sorted([i,j],key=lambda k:(free(k),-house[k].area))
  if free(b):out[b]='twin'
axes=[(w,LineString(list(zip(a[::2],a[1::2])))) for w,bridge,a in D['r'] if not bridge and len(a)>2]
lines=STRtree([l for _,l in axes])
for i,p in enumerate(house):
 if free(i)and i not in out and any(axes[j][1].distance(p)<axes[j][0]/4 for j in map(int,lines.query(p.buffer(4)))):out[i]='road'
photo=shape(blocks['lots'][0][2:])
for i in map(int,tree.query(photo)):
 if free(i)and house[i].intersection(photo).area>1:out[i]='photo'
rails=[LineString(list(zip(a[::2],a[1::2]))) for a in atlas['late'].values()]
for i,p in enumerate(house):
 if free(i)and i not in out and min(l.distance(p) for l in rails)<3.8:out[i]='tram'
(src/'clash.json').write_text(json.dumps({'license':'ODbL 1.0','attribution':'© OpenStreetMap contributors','geometry':pin,**{k:sorted(i for i in out if out[i]==k) for k in ['twin','road','photo','tram']}},ensure_ascii=False,separators=(',',':'))+'\n')
print(pin,len(runs),{k:sum(v==k for v in out.values()) for k in ['twin','road','photo','tram']})
