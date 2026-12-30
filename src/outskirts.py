"""Regenerate outskirts.json, the outskirts of 1880-1925 for the pinned contours in docs/data/geo*.bin.

python3 src/outskirts.py FOLDER BLOCKS1896 [PREVIEW]     needs shapely, numpy and opencv, node for the model

FOLDER       plans laid over the model, see README.md in each: rudnev-1901, rudnev-1901-center,
             rukopisny-1860. The scans are not in the repository, only what follows from them.
BLOCKS1896   outlines of the blocks of the plan of 1896 in metres of the model.
PREVIEW      optional folder for a picture of the result.

A block comes from the plan of 1901, where the shading means "built up" and an empty outline means
"to be built". Timber wharves, tar stores, plants, gardens and public plots are left out by hand
below. First year: 1880 when the block is on the manuscript plan of 1867-1885 or, compared by eye,
on the printed plan of 1884, 1896 when it is on that plan, else 1900.
"""
import json,math,subprocess,sys
from pathlib import Path
import cv2,numpy as np
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely import affinity
src=Path(__file__).parent;folder=Path(sys.argv[1]);plan96=json.loads(Path(sys.argv[2]).read_text())
YEARS=[1880,1896,1900,1909,1912,1925]
# What the model shows without this layer.
DUMP="""
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';import {createRequire} from 'node:module'
const require=createRequire(process.cwd()+'/x.js'),{buildSync}=require('esbuild')
const load=e=>{const c=buildSync({entryPoints:['src/'+e+'.js'],bundle:true,write:false,platform:'node',format:'cjs'}).outputFiles[0].text,m={exports:{}};Function('module','exports','require',c)(m,m.exports,require);return m.exports}
const f=fs.readdirSync('docs/data').filter(f=>/^geo\\d+\\.bin$/.test(f)).sort((a,b)=>+a.slice(3,-4)-b.slice(3,-4))
const D=JSON.parse(gunzipSync(Buffer.concat(f.map(f=>fs.readFileSync('docs/data/'+f)))))
const L=load('layers'),F=load('fortifications'),R=load('register'),ours=k=>k<=-500000&&k>-520000||k<=-1000000,years={}
for(const y of YEARS){const roads=L.roadsAt(y,D).filter(r=>!(r[5]<=-40000)),b=L.buildingsAt(y,D,roads).filter(b=>!b.outer&&!ours(b.key));years[y]={roads,tracks:L.tracksAt(y),b}}
process.stdout.write(JSON.stringify({b:D.b.map(b=>[b[0],b[2]]),r:D.r,w:YEARS.flatMap(y=>F.watersAt(y,D).map(w=>w.rings)),years,reg:D.b.map((_,i)=>{const y=R.yearOf(i,D);return [y.state,y.value??null,y.by??'']})}))
""".replace('YEARS',str(YEARS))
M=json.loads(subprocess.run(['node','--input-type=module','-e',DUMP],cwd=src.parent,check=True,capture_output=True).stdout)
pts=lambda a:[(a[i],a[i+1]) for i in range(0,len(a)-1,2)]
def shape(a):
 p=Polygon(pts(a)).buffer(0)
 return p if p.geom_type=='Polygon' else max(p.geoms,key=lambda q:q.area)
load=lambda n:json.loads((folder/n/'features-model.json').read_text())
wide,centre,hand=load('rudnev-1901'),load('rudnev-1901-center'),load('rukopisny-1860')

# ---- Blocks
span=lambda a,b:set(range(a,b+1))
# Numbers in rudnev-1901/features-model.json. Wharves, tar and timber stores by the Volga and
# the Bolda, slivers, letters taken for blocks, brickworks, tanneries, docks, stores of timber
# from broken barges (no. 262), powder magazines, the slaughterhouse, barracks, the monastery.
out=span(76,217)|{220,234,244,248,253,255,257,259,260,261,262,263,264,265,266,267,269,270,271,273,274,278,280,286,277,338,340,341,342,371,372}
out|=span(303,305)|{309,311,322,334,345,291,295,382,383,384,386,387,388,389,390,394,396,397,399,400,405,407,409,411,436,437,445,448,449,432,452,454,456,457,458,461,464,465,469,471,475,477,479,481,485,493,425,430}
out|=span(494,506)|{528,556,561,562,593,601,606,607,608,609,611,613,654}|span(633,635)|span(643,652)|{553,560,596,598,636,392,403}
# In rudnev-1901-center: hospital, orphanage and church plots, the racecourse, the brewery, the
# "Arkadia" garden, a sawmill by the shore.
drop={308,309,313,314,315,316,317,318,319,324,612,351,575,565}
# Drawn over by lettering or merged by the tracing, read again from the scan by eye.
at=lambda x0,z0,k,rows:[[c for i in range(0,8,2) for c in (x0+r[i]*k,z0+r[i+1]*k)] for r in rows]
again=at(-2300,2800,.6,[(480,115,497,125,418,257,397,245),(493,182,526,203,465,370,400,340),(570,110,604,124,545,282,522,270),(602,207,631,200,633,270,590,258),(632,106,700,110,700,165,632,170),(667,165,698,165,692,278,660,276),(520,297,688,299,686,348,498,355),(736,180,752,184,738,312,713,306),(740,110,828,120,815,165,740,155),(785,165,815,165,790,265,762,262),(866,128,898,133,855,276,820,272),(915,110,943,110,930,270,898,268),(975,122,1004,125,988,282,960,278),(1048,116,1079,120,1045,327,1013,322),(1100,173,1131,176,1107,300,1081,297),(1120,85,1220,98,1190,160,1107,125)])
again+=at(-2950,-750,.6,[(565,238,750,428,690,490,497,305),(453,342,634,530,515,642,366,440),(281,515,465,695,332,825,167,620),(790,440,895,578,826,636,735,540),(1360,298,1447,422,1378,496,1272,375),(1210,428,1330,550,1228,668,1018,585),(975,620,1015,665,970,715,925,668),(940,750,975,783,938,812,905,783),(885,800,917,835,880,870,842,838)])
again+=at(-2500,-1500,.6,[(515,188,570,200,530,385,478,370),(617,212,668,222,620,415,570,400),(724,238,772,250,725,441,678,430),(820,262,874,275,830,463,773,450),(930,286,1006,302,960,498,880,478),(456,434,511,447,463,644,405,630),(557,458,608,470,562,668,509,655)])
again+=at(-2500,450,1.5,[(905,600,945,585,835,705,810,685),(950,650,960,690,880,760,855,730),(665,650,680,660,595,725,580,718),(612,715,632,740,595,780,575,755)])
again+=at(1600,-900,1.5,[(105,320,270,380,230,430,83,368),(78,390,222,455,200,490,58,425),(330,520,462,560,458,585,328,555),(328,580,460,600,455,625,325,610)])
# Kazachy Bugor, moved 90 m north: the stream below it lies that far from the plan's.
again+=at(4600,-1090,.9375,[(610,447,703,445,703,502,610,500),(604,527,648,529,646,563,603,558),(676,535,790,538,788,567,676,562),(810,538,884,541,883,570,810,565),(595,588,625,591,624,634,594,630),(652,582,733,583,732,641,651,638),(588,667,620,669,618,719,585,717),(650,664,741,667,738,729,648,723),(761,594,798,597,793,717,756,713),(818,594,876,597,872,664,816,659),(814,683,870,686,867,733,813,728),(895,588,931,590,980,735,895,733),(892,447,938,448,935,531,891,529)])
# Lanes inside a pair of blocks.
lanes=[at(-3100,-2700,1.6,[r])[0] for r in [(560,1085,651,1262,651,1262,560,1085),(622,1045,718,1205,718,1205,622,1045),(410,738,389,834,389,834,410,738),(150,1163,252,1098,252,1098,150,1163),(372,1548,328,1612,328,1612,372,1548),(576,1642,513,1735,513,1735,576,1642)]]
lanes=[LineString(pts(a)[:2]).buffer(5) for a in lanes]
north=lambda p:p.y<-640 and p.x>300
def wanted(c):
 # The inset covers the centre as well, take from it the north and the south-west.
 return c.y<-560+.33*(c.x-900) and c.x>520 and c.y<-620 or c.x<405 and c.y>880 and c.x>-1340 or c.x<-620 and 380<c.y<=880
blocks=[shape(a) for a in again]
for i,f in enumerate(wide):
 if f['kind']=='block' and i not in out:
  p=shape(f['xz'])
  # East of 4500 only the stanitsa, traced above. The rest are a monastery, dachas and graveyards.
  if p.centroid.x<4500 and not any(p.intersection(q).area>.3*p.area for q in blocks[:len(again)]):blocks.append(p)
for i,f in enumerate(centre):
 if f['kind']=='block' and f['state']=='present' and i not in drop:
  p=shape(f['xz'])
  if wanted(p.centroid) and not any(p.intersection(q).area>.3*p.area for q in blocks):blocks.append(p)
clean=[]
for p in blocks:
 for l in lanes:p=p.difference(l)
 p=p.buffer(-5,join_style=2).buffer(5,join_style=2).simplify(3.5)
 for q in getattr(p,'geoms',[p]):
  side=sorted(math.dist(*e) for e in zip(q.minimum_rotated_rectangle.exterior.coords,q.minimum_rotated_rectangle.exterior.coords[1:])) if not q.is_empty else [0]
  c=q.centroid
  # The edge of a brickyard on a hill and the wheelwrights' yards, no. 225.
  if c.x>2600 and -1700<c.y<-1300 or -20<c.x<330 and 1400<c.y<1640:continue
  if q.area>380 and side[0]>14:clean.append(Polygon(q.exterior))
blocks=clean

# ---- First year
old=unary_union([shape(f['xz']).buffer(8) for f in hand if f['kind']=='block'])
mid=unary_union([shape(b['ring']).buffer(8) for b in plan96['blocks'] if b['kind']!='участок'])
# Seen on the printed plan of 1884 with the number of a residential block (90), a smithy, wheel
# or cooper row (85, 87, 88): between the Volga and Pokrovskaya, the quarter beyond the Kutum up
# to its last cross street, the Tsarev quarter with the lanes above it, the first rows of the spit.
in84=[box(550,-2030,1160,-560),box(1000,-2400,1480,-1700),box(1050,-1420,1500,-850),box(1100,-900,2150,-300),box(1750,-420,2350,-150),box(1750,-150,2720,345),box(-2420,1300,-1080,2560),box(-1300,860,405,1490),box(-1340,330,-620,900)]
# Beyond the river the manuscript has no control points and is off by 50-150 m to the east. Its
# two rows by the shore are the rows by the shore of 1901.
shore=[Point(-2050,-600),Point(-2100,-500),Point(-2130,-390),Point(-2080,-250),Point(-2140,-130),Point(-2250,0)]
def first(p):
 c=p.centroid
 if c.x<-1500 and c.y<600:return 1880 if any(p.distance(s)<25 for s in shore) else 1900
 if c.y>2620 or c.y>1900 and c.x>-1000:return 1896 if c.x>-900 and c.y<2300 else 1900
 # The stanitsa stands on the plan of 1896 as a sign without an outline.
 if c.x>4500:return 1896
 if any(b.contains(c) for b in in84) or p.intersection(old).area>.35*p.area:return 1880
 return 1896 if p.intersection(mid).area>.35*p.area else 1900
start=[first(p) for p in blocks]
trade=[box(1000,-2400,1480,-1700),box(1050,-1420,1500,-850)]
work=[any(b.contains(p.centroid) for b in trade) for p in blocks]

# ---- Ground that is taken
water=unary_union([Polygon(pts(r[0]),[pts(h) for h in r[1:]]).buffer(0) for r in M['w']])
known={}
for y in YEARS:
 for b in M['years'][str(y)]['b']:known[(b['key'],y==1925)]=Polygon(pts(b['a'])).buffer(0)
early=[p for (k,late),p in known.items() if not late];late=[p for (k,l),p in known.items() if l]
roads={y:[(r[0],LineString(pts(r[2]))) for r in M['years'][str(y)]['roads'] if len(r[2])>3 and not r[1]] for y in YEARS}
tracks=[LineString(pts(t)) for y in YEARS for t in M['years'][str(y)]['tracks']]
holy=[Point(*(f['xz'][:2])).buffer(24) for f in wide+centre if f['kind']=='church' and f.get('xz')]
holy=[h for h in holy if h.centroid.y<-600 or h.centroid.x>1750 or h.centroid.y>880]
green=[shape(f['xz']) for f in wide if f['kind'] in('garden','cemetery') and f['geom']=='polygon']+[shape(f['xz']) for f in centre if f['kind']=='garden' and f['conf']=='high']
common=unary_union([*holy,*[g.buffer(-6) for g in green]])

# ---- Streets: the middle of the gaps between the blocks, today's axis where it runs there
m=3;x0,z0,x1,z1=-3300,-4300,6300,4900;W,H=(x1-x0)//m,(z1-z0)//m
cell=lambda p:np.int32([[(x-x0)/m,(z-z0)/m] for x,z in p.exterior.coords])
mask=np.zeros((H,W),np.uint8)
neighbours=[shape(f['xz']) for f in centre if f['kind']=='block']
for p in blocks+neighbours:cv2.fillPoly(mask,[cell(p)],1)
r=11;disc=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
gap=(cv2.morphologyEx(mask,cv2.MORPH_CLOSE,disc)&(1-mask)).astype(np.uint8)
def thin(a):
 a=np.pad(a,1).astype(np.uint8)
 while True:
  n=0
  for step in (0,1):
   P=[np.roll(a,s,(0,1)) for s in [(1,0),(1,-1),(0,-1),(-1,-1),(-1,0),(-1,1),(0,1),(1,1)]]
   B=sum(p.astype(int) for p in P);A=sum((P[i]==0)&(P[(i+1)%8]==1) for i in range(8))
   c=(P[0]*P[2]*P[4]==0)&(P[2]*P[4]*P[6]==0) if step==0 else (P[0]*P[2]*P[6]==0)&(P[0]*P[4]*P[6]==0)
   d=(a==1)&(B>=2)&(B<=6)&(A==1)&c;n+=d.sum();a[d]=0
  if not n:return a[1:-1,1:-1]
bone=thin(gap);live={(int(c),int(r)) for r,c in zip(*np.nonzero(bone))}
near=lambda c:[(c[0]+i,c[1]+j) for i in(-1,0,1) for j in(-1,0,1) if (i or j) and (c[0]+i,c[1]+j) in live]
def runs():
 knots={c for c in live if len(near(c))!=2};seen=set();res=[]
 for c in sorted(knots):
  for n in near(c):
   if (c,n) in seen:continue
   run=[c,n];seen.add((c,n))
   while run[-1] not in knots:
    go=[q for q in near(run[-1]) if q!=run[-2] and q not in run[-3:]]
    if not go:break
    run.append(go[0])
   seen.add((run[-1],run[-2]));res.append(run)
 return res
# The thinned line forks at the end of a street, cut the short ends off.
for _ in range(3):
 for run in runs():
  ends=[len(near(run[0]))<2,len(near(run[-1]))<2]
  if any(ends) and not all(ends) and len(run)*m<30:live-=set(run[:-1] if ends[0] else run[1:])
lines=[]
for run in runs():
 l=LineString([(x0+(a+.5)*m,z0+(b+.5)*m) for a,b in run])
 if l.length>=18:lines.append(l.simplify(4))
tree=STRtree(blocks)
def when(l):
 s=sorted(start[int(j)] for j in tree.query(l.buffer(26)) if blocks[int(j)].distance(l)<26)
 return s[0] if s else 0
lines=[(l,when(l)) for l in lines];lines=[(l,y) for l,y in lines if y]
bones=unary_union([l for l,_ in lines])
dry=water.buffer(4)
def pieces(l,test,step=2.5):
 # Stretches of the line whose points pass the test, as metres from its start.
 n=max(1,math.ceil(l.length/step));on=[test(l.interpolate(l.length*i/n)) for i in range(n+1)];res=[];a=None
 for i,v in enumerate(on+[False]):
  if v and a is None:a=i
  if not v and a is not None:
   if i-1>a:res.append((l.length*a/n,l.length*(i-1)/n))
   a=None
 return res
def cut(l,a,b):
 mids=[(d,c) for c in l.coords for d in [l.project(Point(c))] if a<d<b]
 return LineString([l.interpolate(a),*[c for _,c in mids],l.interpolate(b)])
there=unary_union([l.buffer(7) for y in YEARS if y<=1912 for _,l in roads[y]])
soon=unary_union([l.buffer(6) for _,l in roads[1925]]+[t.buffer(6) for t in tracks])
core=[p.buffer(-7) for p in blocks];coretree=STRtree(core)
inblock=lambda q:any(core[int(j)].contains(q) for j in coretree.query(q))
axes=[];paths=[];drawn=[]
taken=lambda q:any(d.distance(q)<10 for d in drawn)
from shapely.prepared import prep
Bz,There,Soon,Dry=prep(bones.buffer(11)),prep(there),prep(soon),prep(dry)
builtall=STRtree(early+late);solid=early+late
# A carriageway of 6-8 m has to pass between the houses that already stand.
hit=lambda q,r:any(solid[int(j)].distance(q)<r for j in builtall.query(q.buffer(r)))
free=lambda q,r=3.4:not There.contains(q) and not Dry.contains(q) and not hit(q,r)
for n,(w,bridge,a) in sorted(enumerate(M['r']),key=lambda r:-LineString(pts(r[1][2])).length):
 if bridge or w<4:continue
 l=LineString(pts(a))
 if not Bz.intersects(l):continue
 mine=[]
 for a,b in pieces(l,lambda q:Bz.contains(q) and not inblock(q) and free(q) and not taken(q)):
  if b-a<50:continue
  c=cut(l,a,b);y=when(c)
  # Along the gap, not across it.
  if y and c.intersection(bones.buffer(11)).length>.95*c.length and bones.intersection(c.buffer(16)).length>.6*c.length:mine.append((n,a,b,y,c))
 for q in mine:axes.append(q);drawn.append(q[4])
# The road along the edge of a quarter, where today's street keeps to it.
edge=lambda q:any(3<blocks[int(j)].distance(q)<17 for j in tree.query(q.buffer(17)))
for n,(w,bridge,a) in enumerate(M['r']):
 if bridge or w<7:continue
 l=LineString(pts(a))
 if l.length<80 or not len(tree.query(l.buffer(17))):continue
 for a,b in pieces(l,lambda q:not inblock(q) and free(q) and not taken(q) and edge(q)):
  c=cut(l,a,b)
  if b-a>=80 and when(c):q=(n,a,b,when(c),c);axes.append(q);drawn.append(c)
for l,y in sorted(lines,key=lambda l:-l[0].length):
 for a,b in pieces(l,lambda q:free(q,5) and not any(d.distance(q)<5 for d in drawn)):
  c=cut(l,a,b)
  if b-a>=20 and math.dist(c.coords[0],c.coords[-1])>.85*c.length and sum(v-u for u,v in pieces(c,lambda q:not taken(q)))>.45*c.length:
   c=cut(l,a,b).simplify(2)
   paths.append((y,c));drawn.append(c)
# Join the pieces: from a loose end on to the next street, if nothing is in the way.
network=drawn+[l for y in YEARS if y<=1912 for _,l in roads[y]]
def join():
 net=STRtree(network);links=[]
 for l in list(drawn):
  for e,back in ((l.coords[0],l.interpolate(min(12,l.length))),(l.coords[-1],l.interpolate(max(0,l.length-12)))):
   e=Point(e);hx,hz=e.x-back.x,e.y-back.y;H=math.hypot(hx,hz) or 1;best=None
   for j in map(int,net.query(e.buffer(48))):
    o=network[j]
    if o is l or o.equals(l):continue
    d=o.distance(e)
    if d<2.5:best=None;break
    if d>48:continue
    # Straight ahead first, else the nearest point.
    ray=LineString([e,(e.x+hx/H*48,e.y+hz/H*48)]).intersection(o)
    t=min((Point(c) for g in getattr(ray,'geoms',[ray]) if not g.is_empty for c in g.coords),key=e.distance,default=o.interpolate(o.project(e)))
    d=e.distance(t);turn=((t.x-e.x)*hx+(t.y-e.y)*hz)/(H*d)
    c=LineString([e,t])
    if turn<.55 or not all(not inblock(q) and not Dry.contains(q) and not hit(q,3.4) for q in (c.interpolate(i/20,normalized=True) for i in range(21))):continue
    if best is None or d<best[0]:best=(d,c)
   if best:links.append((when(l),best[1]))
 return links
for _ in range(2):
 fresh=[(y or 1900,c) for y,c in join()]
 paths+=fresh;drawn+=[c for _,c in fresh];network+=[c for _,c in fresh]
# A piece under a street or a tram of 1925 ends that year.
def lasts(c):return 1925 if sum(b-a for a,b in pieces(c,lambda q:not Soon.contains(q)))>.5*c.length else 1924
width=lambda n:max(5,min(8,M['r'][n][0]))

# ---- Houses
own=[(width(q[0]),q[4]) for q in axes]+[(6,c) for _,c in paths]
ways=[l.buffer(w/2+1.4) for w,l in own]+[l.buffer(w/2+1.4) for y in YEARS for w,l in roads[y]]+[t.buffer(5) for t in tracks]
waytree=STRtree(ways)
wayhit=lambda p:any(ways[int(j)].intersects(p) for j in waytree.query(p))
wetland=prep(water.buffer(6));Common=prep(common)
houses=[]
used=[]
class Grid:
 def __init__(s):s.c={}
 def cells(s,p,r):
  a,b,c,d=p.bounds
  return [(i,j) for i in range(int((a-r)//40),int((c+r)//40)+1) for j in range(int((b-r)//40),int((d+r)//40)+1)]
 def add(s,p):
  for k in s.cells(p,0):s.c.setdefault(k,[]).append(p)
 def close(s,p,r):return any(q.distance(p)<r for k in s.cells(p,r) for q in s.c.get(k,[]))
grid=Grid()
for p in early:grid.add(p)
latest=Grid()
for p in late:latest.add(p)
have={k for k,_ in known}
for i,(h,a) in enumerate(M['b']):
 state,value,by=M['reg'][i]
 if i in have or by!='dataset' or not value or value>1917 or h>10:continue
 p=Polygon(pts(a))
 if not p.is_valid or not 35<p.area<420:continue
 for j in tree.query(p):
  j=int(j)
  if blocks[j].contains(p.centroid):
   if not(grid.close(p,.6) or latest.close(p,.1) or wayhit(p) or wetland.intersects(p) or Common.intersects(p)):
    houses.append((start[j],i));grid.add(p);used.append(p)
   break
seed=lambda n:((n*2654435761)&0xffffffff)/2**32
lots=[];n=0
for j,p in enumerate(blocks):
 ring=p.exterior if p.exterior.is_ccw else Polygon(list(p.exterior.coords)[::-1]).exterior
 q=p.difference(unary_union([ways[int(k)] for k in waytree.query(p)])) if len(waytree.query(p)) else p
 for part in getattr(q,'geoms',[q]):
  if part.geom_type!='Polygon' or part.area<250:continue
  part=part.simplify(2.5);e=list(Polygon(part).exterior.coords)
  if not Polygon(part).exterior.is_ccw:e=e[::-1]
  hold=prep(part.buffer(1.2))
  for (x,z),(X,Z) in sorted(zip(e,e[1:]),key=lambda s:-math.dist(*s)):
   L=math.dist((x,z),(X,Z))
   if L<11:continue
   u,v=(X-x)/L,(Z-z)/L;d=1.5
   while d<L-8:
    n+=1;s=seed(n);t=seed(n*7+3)
    l=(7 if work[j] else 8)+round(s*5*2)/2;k=6+round(t*2.5*2)/2
    if d+l>L-.5:break
    # Counterclockwise in these axes: the inside is on the left.
    f=k/2+.6+t;cx,cz=x+u*(d+l/2)-v*f,z+v*(d+l/2)+u*f
    a=round(math.degrees(math.atan2(v,u)));a=(a+90)%180-90
    r=affinity.translate(affinity.rotate(box(-l/2,-k/2,l/2,k/2),a,origin=(0,0)),round(cx),round(cz))
    if hold.contains(r) and not grid.close(r,2.2) and not wayhit(r) and not wetland.intersects(r) and not Common.intersects(r):
     lots.append((start[j],work[j],round(cx),round(cz),a,int(round(l*2)),int(round(k*2)),j));grid.add(r)
     d+=l+5+s*9*(1 if L>40 else .6)
    else:d+=3
# ---- Write
def coded(rows):
 out=[];x=z=a=0
 for r in rows:
  # length and depth, both in half metres
  out+=[r[2]-x,r[3]-z,r[4]-a,r[5]*100+r[6]];x,z,a=r[2:5]
 return out
groups=[]
for y in (1880,1896,1900):
 for w in (False,True):
  rows=[r for r in lots if r[0]==y and r[1]==w]
  if rows:groups.append([y,int(w),coded(rows)])
flat=lambda l:[round(c) for p in l.coords for c in p]
rel=lambda a:[a[i]-(a[i-2] if i>1 else 0) for i in range(len(a))]
data={'sheets':['etomesto.ru/map-astrahan_1901','etomesto.ru/map-astrahan_1901-center','etomesto.ru/karta8939','Astrakhan 1884','Astrakhan 1896'],
 'axes':[v for n,a,b,y,c in axes for v in (y,lasts(c),n,round(a),round(b),width(n))],
 'paths':[[y,lasts(c),*rel(flat(c))] for y,c in paths],
 'houses':[[y,*[i for v,i in houses if v==y]] for y in (1880,1896,1900)],'lots':groups}
(src/'outskirts.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
print({'blocks':{y:start.count(y) for y in (1880,1896,1900)},'axes':len(axes),'km':round(sum(q[4].length for q in axes)/1000,1),'paths':len(paths),'path km':round(sum(c.length for _,c in paths)/1000,1),'houses':len(houses),'lots':{y:sum(r[0]==y for r in lots) for y in (1880,1896,1900)},'kB':(src/'outskirts.json').stat().st_size//1024})
if len(sys.argv)>3:
 k=2;im=np.full(((z1-z0)//k,(x1-x0)//k,3),255,np.uint8);P=lambda c:np.int32([[(x-x0)/k,(z-z0)/k] for x,z in c])
 for g in getattr(water,'geoms',[water]):cv2.fillPoly(im,[P(g.exterior.coords)]+[P(h.coords) for h in g.interiors],(240,210,170))
 for p,y in zip(blocks,start):cv2.fillPoly(im,[P(p.exterior.coords)],{1880:(190,215,235),1896:(190,235,190),1900:(235,200,220)}[y])
 for w,l in roads[1912]:cv2.polylines(im,[P(l.coords)],False,(200,120,0),2)
 for q in axes:cv2.polylines(im,[P(q[4].coords)],False,(0,0,220),2)
 for _,c in paths:cv2.polylines(im,[P(c.coords)],False,(0,150,255),2)
 for p in early:cv2.fillPoly(im,[P(p.exterior.coords)],(120,120,120))
 for p in used:cv2.fillPoly(im,[P(p.exterior.coords)],(0,120,0))
 for r in lots:
  b=affinity.translate(affinity.rotate(box(-r[5]/4,-r[6]/4,r[5]/4,r[6]/4),r[4],origin=(0,0)),r[2],r[3]);cv2.fillPoly(im,[P(b.exterior.coords)],(40,40,40))
 cv2.imwrite(sys.argv[3]+'/suburbs.png',im)
