"""Builds src/shores.json: the Volga of the old plans in the metres of the model.

Run from the root of the repository: python3 research/volga/tools/shores.py (needs shapely).
Banks marked px were read off the plans of 1786 and 1810 georeferenced by etomesto.com, on a
raster of 3.94 m a pixel, good to about 50 m. The other lines are in shore-maps.geojson.
Assumed: the river north of the frame of 1786 (z < -2669), where it is led into today's
banks, and the right bank of 1810, which that plan leaves blank: it is the one of 1786.
"""
import gzip,glob,json,re
from shapely.geometry import Polygon,LineString,box
from shapely.ops import unary_union
from shapely.validation import make_valid
files=sorted(glob.glob('docs/data/geo[0-9]*.bin'),key=lambda f:int(re.search(r'(\d+)\.bin',f)[1]))
D=json.loads(gzip.decompress(b''.join(open(f,'rb').read() for f in files)))
pairs=lambda a:list(zip(a[::2],a[1::2]))
px=lambda a:[((x-801.5)*3.943,(y-676.5)*3.945) for x,y in a]
maps={f['properties']['id']:[((a-48.031)*76879.9,(46.35-b)*111160.1) for a,b in (f['geometry']['coordinates'] if f['geometry']['type']=='LineString' else f['geometry']['coordinates'][0])] for f in json.load(open('research/volga/shore-maps.geojson'))['features']}
main=max((w[1] for w in D['w']),key=lambda r:len(r[0]));outer=Polygon(pairs(main[0])).buffer(0)
island=max((Polygon(pairs(r)).buffer(0) for r in main[1:] if min(r[::2])>-1500 and max(r[::2])<900),key=lambda p:p.area)
others=[Polygon(pairs(r)).buffer(0) for r in main[1:]];others=[p for p in others if not p.equals(island) and not p.intersects(box(-300,-3500,300,-2800))]
modern=outer.difference(island)
right=px([(595,0),(580,100),(560,200),(535,300),(500,400),(487,450),(460,500),(432,550),(395,600),(360,650),(315,700),(250,750),(205,800),(165,850)])
top=right[0][1];far=-3400
def span(shape,z):
    b=shape.intersection(LineString([(-9000,z),(9000,z)])).bounds;return b[0],b[2]
near=modern.intersection(box(-3000,far-1,3000,far+1));west=near.bounds[0];east=near.bounds[2]
a,b=span(island,far)
def river(left):
    """left: the city bank from the north edge of the plan to the mouth of the Tsarev."""
    body=make_valid(Polygon(right+[(-2600,900),(-2650,1900),(-2690,2250),(-2330,2620)]+left[::-1]))
    taper=Polygon([(west,far),(east,far),(left[0][0],top+1),(right[0][0],top+1)])
    head=Polygon([(a,far-1),(b,far-1),((left[0][0]+right[0][0])/2,top-150)])
    parts=[body,taper.difference(head),modern.intersection(box(-9999,-9999,9999,far)),modern.intersection(box(-9999,745,-1000,9999))]
    return unary_union([p.buffer(.5) for p in parts]).difference(unary_union(others))
south=[p for p in maps['shore1786-left'] if p[1]<2760]
i=next(i for i,p in enumerate(south) if p[1]>470)
north86=px([(942,0),(925,50),(912,100),(898,150),(883,200),(862,250),(851,300),(838,350),(833,382),(828,390),(812,430),(795,470),(784,500),(781,540),(800,532),(835,520),(895,524),(925,527)])
old86=LineString(px([(831,385),(860,412),(900,452),(930,478),(950,508)])).buffer(12)
north10=px([(930,0),(928,170),(915,240),(905,320),(890,330),(880,350),(868,390),(858,430),(852,480),(860,500),(880,520)])
spit10=px([(870,530),(840,515),(825,500),(800,485),(785,490),(783,510),(775,540),(755,565),(735,590),(700,600),(680,630),(655,660),(615,690),(580,700),(560,715),(545,745),(520,790),(510,800),(480,815),(465,850),(430,905),(450,903),(500,870),(540,855),(575,838),(598,815),(618,792),(645,790),(672,760),(682,735),(694,710),(708,680),(742,664),(768,650),(776,622),(800,585),(822,560),(827,562),(807,590),(787,625),(778,655),(755,672),(722,688),(710,710),(698,740),(688,768),(675,788),(660,803)])
old10=LineString(px([(885,322),(925,328),(940,345),(948,390),(952,440),(953,515)])).buffer(10)
out={'1786':unary_union([river(north86+south),old86]),'1810':unary_union([river(north10+spit10+south[i:]),old10])}
# The plan of 1820, traced from the georeferenced sheet into volga-1820.json. Off the city it
# is 100-300 m out, so the river of 1786 takes over north and south of the town.
v=json.load(open('research/volga/volga-1820.json'));plan=make_valid(Polygon(pairs(v['outline'])).buffer(0)).difference(unary_union([Polygon(pairs(h)) for h in v['islands']]))
n0,s0=-2500,2280
c,d=span(plan,n0);lead=Polygon([(c,n0),(d,n0),(east,far),(west,far)])
head=Polygon([(a,far-1),(b,far-1),(sum(span(plan,n0))/2,n0-250)])
town=plan.intersection(box(-9999,n0,9999,s0));town=max(getattr(town,'geoms',[town]),key=lambda q:q.area)
creek=Polygon(pairs(v['skarzhinka'])).buffer(1)
# The canal of today's outline starts 60 m short of the bank of 1820: its mouth is kept.
mouth=Polygon([(-690,540),(-646,552),(-615,572),(-597,592),(-619,614),(-637,594),(-670,581),(-710,590)])
out['1820']=unary_union([q.buffer(.5) for q in [town,creek,mouth,lead.difference(head),out['1786'].intersection(box(-9999,-9999,9999,far)),out['1786'].intersection(box(-9999,s0,9999,9999))]])
# The west side of the sandy spit was farther east than today. Only the strip in between is added.
deep=[(-2330,2620),(-2690,2250),(-2650,1900),(-2500,1400),(-2200,900)]
cut=lambda line,z:[p for p in line if p[1]>z]
w84=cut(maps['shore1884-west'],850);w01=cut(maps['shore1901-west'],850)
spit=[p for p in maps['spit1836'][:9]]
out['1836']=Polygon([(-1859,961)]+spit+[(-2095,2276),(-2153,2411),(-2201,2508),(-2201,2585),(-2153,2700)]+deep)
out['1884']=Polygon([(-1446,562)]+w84+deep);out['1901']=Polygon([(-1446,562)]+w01+deep)
def rings(shape):
    shape=make_valid(shape).simplify(4);polys=[p for p in getattr(shape,'geoms',[shape]) if p.geom_type=='Polygon' and p.area>6000]
    flat=lambda r:[round(v) for p in list(r.coords)[:-1] for v in p]
    return [[flat(p.exterior)]+[flat(h) for h in p.interiors if Polygon(h).area>400] for p in polys]
data={'source':'https://etomesto.com/map-astrahan_YEAR/, traced in research/volga/tools/shores.py',**{k:rings(v) for k,v in out.items()}}
json.dump(data,open('src/shores.json','w'),separators=(',',':'))
print({k:[[len(r)//2 for r in p] for p in v] for k,v in data.items() if k!='source'},len(json.dumps(data)))
