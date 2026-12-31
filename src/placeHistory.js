import {cinemaKey} from './cinemaSite'
import {cinemaDates} from './cinemaHistory'
// One identity per site, independently of the year or the date of a photograph.
// aliases is bilingual search metadata. Display strings come from the locale build.
import aliases from './placeAliases.json'
import {monuments as statues} from './monuments20'
import {trail,nikRoute} from './volgaWalk'
import {catalogue} from './layers'
import {contains} from './addressBook'
import {people,buildingsByPerson} from './cityLife'
import {stories} from './stories'
import chronicle from './chronicle.json'
import {parishes} from './parishes'
import {lost as shrines} from './lostShrines'
import {rebuilt} from './rebuilt'

const byId=new Map(),byKey=new Map(),byPoint=new Map(),byRecord=new Map()
export const historyPlaces=[]
export const historyPlace=id=>byId.get(id)
export const placeForKey=key=>byKey.get(key)
export const archivePlace=ref=>byRecord.get(ref)

const at=(x,z)=>x+','+z
const unique=items=>[...new Set(items)]
const named=(items,ids)=>ids.map(id=>items.find(row=>row.id===id))
function add(id,{key,name,address,point,nik,walk,church,about,dates=[],events=[],tales=[],visitors=[],records=[]}={}){
 const house=key!=null?catalogue.find(r=>r[0]===key):undefined
 const [x,z]=point||house?.slice(7,9)||walk?.detail||nik.scenes[0].focus
 const here=unique([...visitors,...(house?people.filter(p=>buildingsByPerson[p.id]===key).map(p=>p.id):[])])
 const all=[...walk?.scenes||[],...nik?.scenes||[]]
 const scenes=[...new Map(all.map(row=>[row.year,row])).values()].sort((a,b)=>a.year-b.year)
 const spot={
  id,key,x,z,house,nik,walk,church,about,scenes,
  name:name||house?.[4]||walk?.name||nik.name,
  address:address||house?.[6]||'',
  aliases:unique([...(aliases[id]||[]),house?.[4],house?.[6],nik?.name,walk?.name].filter(Boolean)),
  events:named(chronicle,events),stories:named(stories,tales),people:named(people,here)
 }
 // house[3] is the first display year, not necessarily a construction date.
 spot.years=unique([2026,...dates,house?.[3],...scenes.map(s=>s.year),...spot.events.map(e=>e.year),
  ...spot.stories.map(s=>s.y),...spot.people.map(p=>p.year)].filter(Number.isInteger)).sort((a,b)=>a-b)
 // Only curated records link back to a specific place. General plans and books can
 // support many different scenes and must not silently open the first of them.
 spot.refs=unique([...records,...all.flatMap(s=>[s.pic,...s.refs]),
  ...spot.stories.flatMap(s=>[s.pic,...s.refs]),...spot.people.map(p=>p.archive)].filter(Boolean))
 for(const ref of records)byRecord.set(ref,spot)
 byId.set(id,spot)
 if(walk)byId.set('walk-'+walk.id,spot)
 if(house)byId.set('house-'+house[1],spot)
 if(key!=null)byKey.set(key,spot)
 byPoint.set(at(x,z),spot)
 historyPlaces.push(spot)
 return spot
}

// For surviving buildings these keys are the original OSM rings used in
// nikolskayaLots.js and atlas.json. The addresses are modern, even in old views.
// See NIKOLSKAYA.md, NIK_DIRECTORY.md, NIK_PHOTOS.md and NIK_WEST.md.
const street={
 square:{records:['sh4','ad-pervov','ad-kitaev']},
 seven:{key:29685,dates:[2015],point:[128,-248],address:'Никольская, 13 / Адмиралтейская, 25',records:['pv196701','nik-view0']},
 row:{key:3247,records:['ad-dogadin']},
 mochalov:{key:3151,point:[46,-324],address:'Никольская, 9 / Ульяновых, 12 / Фиолетова, 9',records:['sh18','ad-clock']},
 // The name of the bank's landlord is disputed. Keep the modern corner as the label.
 tea:{key:15265,point:[19,-264],address:'Никольская, 10'},
 grigoriev:{key:3890,walk:trail.find(s=>s.id==='bank'),events:['merchant','bank','tram85','puppet','centerOff'],
  tales:['bank','film','tram85'],records:['8fe1b9269b','source-bldg','nik-view5','electric-rose']},
 tavrizov:{key:3248,point:[-49,-320],address:'Никольская, 6',records:['nik-view1']},
 agam:{key:3891,address:'Никольская, 5 / Урицкого, 15',records:['nik-view4']},
 azov:{key:1848,point:[-76,-398],address:'Никольская, 3 / Урицкого, 12–14'},
 quay:{records:['ad-music','sh103']},
 pier:{records:['ad-boat']}
}
for(const nik of nikRoute)add('nik-'+nik.id,{nik,...street[nik.id]})

const route={
 gate:{point:[200,36],address:'Пречистенские ворота',events:['bell1','lostBell','bell2','clock'],
  tales:['clock','nansen'],visitors:['nansen'],records:['gate-east','04def568fd','9eea9b1c4c']},
 garden:{point:[389,-16],tales:['square','photo'],visitors:['chernetsov'],
  records:['300f6e8fb5','0bd505af28','f13b555114','be64828b92','2a19add912','garden-ast','garden-iri']},
 wall:{point:[222,-136],address:'Артиллерийская башня',events:['town-walls'],records:['25f0ff86a7']},
 street:{tales:['nik'],records:['71e2653094','pv196698','sh102','pv165136','pv196700','pv357729','nik']},
 // The household in the 1925 advertisement has not been identified.
 kosa:{tales:['advert'],records:['f12214258e']},
 volga:{visitors:['kurakin'],records:['pv1100813','pv572499','pv681394','volga-cage','quay-today']}
}
for(const walk of trail)if(!byId.has('walk-'+walk.id))add('walk-'+walk.id,{walk,...route[walk.id]})

// The same buildings are already used for the named stops in app.js and cityLife.js.
const monuments={
 2685:{events:['school'],tales:['school'],records:['sh81','sh82']},
 3178:{tales:['india'],records:['indian','leafpallas-305']},
 3310:{events:['drama']}
}
// Lost churches of parishes.js, lostShrines.js and the Presentation church, which lost its bell tower.
// The words follow the sources named there, `before` and `after` speak of the other years.
const lost={
 armenian:{name:'Армянская церковь Петра и Павла',address:'Мечникова, 19',dates:[1773,1894,1935],
  text:'Две гранёные колокольни с острыми шатрами стояли прямо над входом, а за ними поднимался широкий купол с фонариком. Армянская церковь смотрела через улицу на лютеранскую кирху. В её ограде похоронили мецената Лианозова. Освятили церковь в 1770-х, снесли в 1936-м. Вид взят со снимков 1894–1917 годов, какой она была вначале, неизвестно.',
  before:'Здесь позже построят армянскую церковь Петра и Павла.',
  after:'Армянскую церковь Петра и Павла снесли в 1936 году. Сейчас на её месте дом 19 по улице Мечникова.'},
 michael:{name:'Михаило-Архангельская церковь',address:'Угол Грозненской и Фадеева',dates:[1772,1905,1935],
  text:'Купол этой церкви сравнивали с колоколом, который прижали сверху, так что края загнулись наружу. Построить её взялся купец Шарыпин, разрешение он получил в 1766 году. С купола открывался вид за Кутум, на весь город до самого кремля, оттуда его и снимали для открытки. В 1905 году храм расширили, в 1936-м закрыли и взорвали.',
  before:'Каменной церкви Михаила Архангела здесь ещё нет.',
  after:'Церковь Михаила Архангела взорвали в 1936 году. Она стояла здесь с XVIII века.'},
 nikola:{name:'Никола Гостинный',address:'Угол Ахматовской и Тредиаковского',dates:[1721,1858,1912,1925,1942,1958],
  text:'Главный престол освятили в 1721 году, колокольню поставили в 1864-м, широкие боковые приделы пристроили в 1875-м. С 1930 года в церкви держали архив, поэтому она пережила почти все соседние храмы. В 1971-м её разрешили разобрать: рядом собирались строить ресторан на 450 мест. К 1974 году от неё не осталось следа.',
  before:'Каменной церкви Николы Гостинного здесь ещё нет.',
  after:'Никола Гостинный стоял на этом углу до начала 1970-х. В 1971 году церковь разрешили разобрать, к 1974-му от неё не осталось следа. По другому рассказу, саму церковь сломали раньше, а дольше простояла только часть с архивом.'},
 annunciation:{name:'Собор Благовещенского монастыря',address:'Советская, 29',dates:[1699,1912,1925,2026],
  text:'Собор женского Благовещенского монастыря с двумя главами и застеклённой галереей у входа. В апреле 1930 года его продали под снос. Место в модели взято с планов, точность около 20 метров.',
  before:'Каменного собора Благовещенского монастыря здесь ещё нет.',
  after:'Старый собор Благовещенского монастыря продали под снос в апреле 1930 года. С 2022 года на этом месте строили новый, пятиглавый, высотой 50 метров с крестом. Его освятил патриарх Кирилл в сентябре 2026 года.'},
 theologian:{name:'Церковь Иоанна Богослова',address:'Благовещенский монастырь',dates:[1865,1912,1925],
  text:'Зимняя церковь Благовещенского монастыря, длинная и низкая. Каменной она была с 1765 года, а такой стала после перестройки 1865-го. В 1929 году её продали на кирпич.',
  before:'Какой была церковь Иоанна Богослова до перестройки 1865 года, мы не знаем, поэтому в модели её пока нет.',
  after:'Церковь Иоанна Богослова продали на кирпич в 1929 году.'},
 ascension:{name:'Вознесенская единоверческая церковь',address:'Фиолетова, 31Б',dates:[1897,1912,1925],
  text:'Пять глав, ряды кокошников и шатровая колокольня: в 1897 году церковь построили в духе XVII века. Молились в ней единоверцы, те, кто сохранил старый обряд, но подчинялся православному епископу. В 1930 году церковь отобрали и сразу снесли.',
  before:'Вознесенскую церковь построят здесь к 1897 году.',
  after:'Вознесенскую церковь снесли в 1930 году. Теперь здесь сквер.'},
 peterpaul:{name:'Петропавловская церковь на Косе',address:'Коса',dates:[1814,1869,1912,1925],
  text:'Приходская церковь Косы, с большим куполом и трёхъярусной колокольней. В 1869 году к ней пристроили боковые приделы. Снимок нашёлся только один, поэтому дальняя сторона и алтарь в модели угаданы. Закрыли церковь в 1934 году и вскоре сломали.',
  before:'Каменной Петропавловской церкви на Косе ещё нет.',
  after:'Петропавловскую церковь закрыли в 1934 году и вскоре сломали.'},
 baptist:{name:'Собор Иоанно-Предтеченского монастыря',address:'Магнитогорская, 9',dates:[1697,1912,1925],
  text:'Собор мужского монастыря у Красного бугра освятили в 1697 году. По описанию 1851 года, в нём была 21 сажень в длину и шесть в ширину, около 45 на 13 метров. Монастырь закрыли в 1919 году, служили здесь ещё десять лет. В декабре 1929-го подписали акт о закрытии, и собор снесли.',
  before:'Каменного собора Предтеченского монастыря здесь ещё нет.',
  after:'Собор Предтеченского монастыря снесли зимой 1929–1930 годов. От монастыря уцелела Сретенская церковь.'},
 warrior:{name:'Колокольня Иоанно-Предтеченского монастыря',address:'Магнитогорская, 9',dates:[1697,1912,1925],
  text:'Внизу святые ворота, над ними с 1737 года маленькая церковь Иоанна Воина, выше звон и шатёр с круглыми окошками. Всего 16 саженей, 34 метра. Колокольню снесли вместе с собором зимой 1929–1930 годов. По другому рассказу, она простояла до 1940-го.',
  before:'Шатровой колокольни Предтеченского монастыря здесь ещё нет.',
  after:'Шатровую колокольню снесли вместе с собором зимой 1929–1930 годов. По другому рассказу, она простояла до 1940-го.'},
 green:{name:'Зелёная мечеть',address:'Менжинского, 90',dates:[1831,1900,2012,2022],
  text:'Мечеть на Большой Царевской была деревянной: низкий зал, широкий купол и тонкий минарет под острым шпилем. В 1831 году её поставил некто Ниязов, одни источники зовут его Нураши, другие Курали. Молились здесь юртовские татары и карагаши. В 1938 году мечеть закрыли, потом в ней были общежитие и поликлиника. Цвет дерева на старой открытке не разобрать, здесь он условный.',
  before:'Деревянной мечети здесь ещё нет.',
  after:'Деревянную мечеть 1831 года разобрали около 2013 года и начали строить на участке каменную. Новую Зелёную мечеть открыли в июне 2022 года, деньги на неё собирали всем миром.'}
}
for(const row of [...parishes,...shrines.churches])if(lost[row.id]){
 const {name,address,dates,...words}=lost[row.id]
 add('site-'+row.id,{name,address,dates,point:row.at.map(Math.round),church:{from:row.from,to:row.to,...words,sources:[...new Set([row.source,...(row.look||[row.photo,row.older,row.size]),...rebuilt.filter(r=>r.site==='site-'+row.id).map(r=>r.source)])].filter(Boolean)}})
}
const tower=parishes.find(p=>p.id==='presentation')
monuments[4634]={dates:[1826,1953],church:{from:tower.from,to:tower.to,sources:[tower.source],
 text:'Сейчас у Введенской церкви нет колокольни, а до 1950-х она стояла у западной стены, в два яруса. Храм освятили 14 мая 1822 года. После закрытия его отдали автошколе. В августе 1953 года решили переделать здание, и колокольню снесли. Снимка колокольни мы не нашли, её вид здесь условный.',
 before:'Каменную Введенскую церковь освятили в 1822 году. В модели она стоит с 1826-го.',
 after:'Гранёный барабан с куполом у Введенской церкви остался прежним, а колокольни нет: её снесли, когда после 1953 года переделывали храм под автошколу. Внутри его тогда разгородили.'}}
// The tower has a contour of its own on the map, its card is the one of the church.
for(const [key,code] of catalogue)if(!byKey.has(key))add('house-'+code,{key,...monuments[key]})
byId.set('site-presentation',byKey.get(4634))

// Documented coordinates from the existing cards. A view of a neighbourhood
// does not identify a building. Do not assign the anonymous city-centre marker.
add('site-cathedral',{name:'Успенский собор',point:[159,67],tales:['domes'],visitors:['myakishev','sampson','palmov'],records:['cat','sh61']})
add('site-rail',{name:'Вокзал Астрахань I',address:'Вокзальная площадь, 20',point:[2144,-1186],key:3576,events:['rail'],tales:['rail'],records:['source-oldtrain']})
add('site-opera',{name:'Театр оперы и балета',address:'Марии Максаковой, 2',point:[1010,-1138],key:3093,tales:['opera'],records:['new']})
add('site-arsenal',{name:'Цейхгауз',address:'Кремль',point:[-255,182],key:1666,events:['arsenal','arsenalMuseum']})
add('site-bishop',{name:'Архиерейская башня',address:'Кремль',point:[182,195],events:['bishop-wall']})
function home(id,name,key,others=[]){
 const p=people.find(row=>row.id===id)
 add('site-'+id,{key,name,address:p.place,point:[p.x,p.z],visitors:[id,...others],records:p.archive?[p.archive]:[]})
}
home('velimir','Дом Полякова',3618,['vera','vladimir'])
home('kirov','Квартира Кирова',3673)
home('chernyshevsky','Дом на канале',16536)
home('ulyanov','Дом Ульяновых')
// Both address markers read Ульяновых, 9. Two overlapping footprints cover
// the museum marker, so the address is known but a specific ring is not.
for(const [x,z] of [[51,-235],[57,-230]])byPoint.set(at(x,z),historyPlace('site-ulyanov'))
home('dogadin','Дом Павла Догадина',23221)
home('kustodiev','Духовная семинария',1821)

for(const m of statues)add('mon-'+m.id,{name:m.name,address:m.address,point:[m.x,m.z],about:{fact:m.fact,sources:[...m.source,...m.photo]},
 dates:m.dates||[m.from]})

// No nearest-neighbour matching. Exact gazetteer locations (including courtyards)
// take precedence. Only accept point containment when a single known site fits.
export function addressPlace(D,x,z){
 const exact=byPoint.get(at(x,z))
 if(exact)return exact
 let found
 for(const [key,spot] of byKey){
  if(!D.b[key]||!contains(key,D,x,z))continue
  if(found)return
  found=spot
 }
 return found
}

// Extra biographies and protected buildings arrive with the list or first search.
// The bank on the corner covers two adjoining rings. The walk looks at 1848,
// the register labels 1856. Both street numbers identify the same bank.
export function addMonument(card){
 const {id,key,x,z,name,street}=card,code='house-'+id
 const place=byId.get(code)||(key===1856?byId.get('nik-azov'):byKey.get(key))||
  add(code,{key,point:[x,z],name,address:street})
 byId.set(code,place)
 byKey.set(key,place)
 place.aliases=unique([...place.aliases,name,street,id].filter(Boolean))
 if(key===cinemaKey){
  place.scenes=cinemaDates
  place.years=[...cinemaDates.map(s=>s.year),2026]
  // Keep the register coordinates on the card. Centre the map pin over the foyer.
  place.x=711;place.z=-23
 }
 place.card=card
 return place
}
