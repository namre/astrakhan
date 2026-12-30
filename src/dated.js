// First years that OpenStreetMap does not give, one row per site with its source.
// Keep them here only: later phases of a building belong in the same row.
const sobory='https://sobory.ru/article/?object='
const saviour='https://azbyka.ru/palomnik/%D0%A5%D1%80%D0%B0%D0%BC_%D0%9F%D1%80%D0%B5%D0%BE%D0%B1%D1%80%D0%B0%D0%B6%D0%B5%D0%BD%D0%B8%D1%8F_%D0%93%D0%BE%D1%81%D0%BF%D0%BE%D0%B4%D0%BD%D1%8F_(%D0%90%D1%81%D1%82%D1%80%D0%B0%D1%85%D0%B0%D0%BD%D1%8C)'
const tower='https://archvuz.ru/files/N69_14_Berezkin.pdf',planet='https://love-astrakhan.ru/sgt/pavilon-astrahanskiy-planetariy'
const vatravel='https://vatravel.ru/%EF%BB%BFkrasnaya-mechet-astraxani/',pastvu='https://pastvu.com/p/',churches='https://russian-church.ru/viewpage.php?page='
const arena='https://circus-astrahan.ru/istorija-tsirka.html',lotos='https://alexsolovyev.livejournal.com/431861.html'
const arkanon='https://jarkanon.ru/',kirche='https://astrakult.ru/astrahan-perekryostok-religij-evangelichesko-lyuteranskaya-tserkov/',persian='https://islam30.ru/mosques/49-persian'
// Contour index in D.b → current building. `at` is the label or address that
// lies inside the contour: neighbours are easily confused, check.mjs tests it. The
// waterworks has no label on the map: its place is in check.mjs.
// St Vladimir and the Kazan cathedral were consecrated in 1902 and 1907.
// 1776 is the drum of the Nativity church at 1775, 522 the dome of 526. That church
// was Orthodox until 1938 and went to the Old Believers in 1946. A stone church of
// 1759 stood on its site, the present one is the rebuilding "to a new plan" of 1845.
// `h` is a height that the map does not know.
// `phases` name the form in temples.js by first year. An empty form is a plain
// house: the shape of those years is unknown. `guess` tells what the source of
// a phase does not cover, and stays out of the interface.
export const temples=new Map([
 [4031,{from:1902,at:'улица Генерала Армии Епишева 4',source:sobory+'02861',phases:[
  {from:1902,form:'church',source:sobory+'02861'},
  {from:1967,form:'station',source:sobory+'02861',guess:'which openings were walled up, and whether the crosses stood'},
  {from:1999,form:'church',source:sobory+'02861'}]}],
 [1460,{from:1907,at:'Собор Казанской иконы Божией Матери',source:sobory+'01042',phases:[
  {from:1907,form:'five',source:pastvu+'443822',guess:'all sizes, the colours of roofs and tent'},
  {from:1930,form:'single',source:churches+'81',guess:'the year: closed in 1930, tower and side domes went "soon after"; look from photographs of 1985'},
  {from:2010,form:'tower',source:sobory+'01042',guess:'the year: the text says 2006-2008, a photograph of August 2009 shows the tower unfinished, one of March 2011 complete'},
  {from:2016,form:'gold',source:sobory+'01042',guess:'the year: grey dome and no corner turrets in 2012, both changed on a photograph of January 2016'}]}],
 [1775,{from:1845,at:'улица Калинина 54',source:sobory+'02866',phases:[
  {from:1845,form:'low',source:churches+'97',guess:'second tier of the bell tower, the narrower church before 1896; the dome is the one seen after 1897'},
  {from:1897,form:'tent',source:pastvu+'215397',guess:'all sizes, porch and apses are not on the contour'},
  {from:1911,form:'tall',source:sobory+'02866',guess:'the tower and the new dome together were not seen on a photograph, the colours'},
  {from:1938,form:'bare',source:pastvu+'716734',guess:'colours of 1984, the drum and the dome were grey in 2011'},
  {from:2016,form:'tower',source:sobory+'02866',guess:'the year: works began in 2014, complete on a photograph of January 2016'}]}],
 [1776,{from:1845,at:'улица Калинина 54',source:sobory+'02866',part:1775}],
 [524,{from:1826,at:'Церковь Иоанна Златоуста',source:sobory+'03238',phases:[
  {from:1826,form:'shaft',source:sobory+'03238',guess:'form of the first bell tower, wall colour, the smaller plan before 1864 and 1877'},
  {from:1919,form:'bare',source:sobory+'03238'},
  {from:1923,form:'shaft',source:sobory+'03238',guess:'form of the second bell tower'},
  {from:1938,form:'bare',source:sobory+'03238',guess:'the timber belfry of about 1948-1956 is left out'},
  {from:2002,form:'tower',source:sobory+'03238',guess:'place of the tower within the contour'}]}],
 [23931,{from:1885,at:'Печенегская улица 20/36/21',source:sobory+'08633',phases:[
  {from:1885,form:'domes',source:saviour,guess:'all sizes, the first colours, taken over from the present look'},
  {from:1938,form:'shorn',source:churches+'105',guess:'how much of the drums and of the bell tower was left, no photograph seen'},
  {from:1945,form:'caps',source:churches+'105',guess:'given back on 13 January 1945, the look from a photograph of 1984'},
  {from:2011,form:'domes',source:saviour,guess:'the year: the domes came back between 1992 and 2011'}]}],
 // The waterworks of Atamanskaya on the right bank and the pavilion by Swan lake.
 [24068,{from:1911,source:tower,phases:[
  {from:1911,form:'works',source:tower,guess:'the walls hidden by later sheds, and the plan: the map only has the south wing, the rest is laid out from the drawing and a satellite picture'}]}],
 [4413,{from:1958,at:'Планетарий',source:planet,phases:[
  {from:1958,form:'pavilion',source:planet,guess:'all sizes, the back of the house, whether the colours are the first ones'}]}],
 [523,{from:1810,at:'Белая мечеть',source:'https://putidorogi-nn.ru/evropa/1287-belaya-mechet-v-astrakhani',phases:[
  {from:1810,form:'dark',source:arkanon+'whitemosque',guess:'roof colour, the old postcards are black and white'},
  {from:1930,form:'cut',source:arkanon+'whitemosque',guess:'year of the loss: closed about 1930, no minaret or apse at the return in 1992'},
  {from:2008,form:'blue',source:arkanon+'whitemosque'}]}],
 [525,{from:1816,at:'Чёрная мечеть',source:'https://ru.wikipedia.org/wiki/Чёрная_мечеть_(Астрахань)',phases:[
  {from:1816,form:'light',source:pastvu+'197436',guess:'the photograph is dated 1890-1917, the look before it, all sizes, the colours'},
  {from:1930,form:'school',source:pastvu+'1352412',guess:'the year: closed in 1930, no minaret on the photographs of 1975'},
  {from:1987,form:'ruin',source:pastvu+'784137',guess:'the year: the dome stands in 1975 and is gone in 1987'},
  {from:2008,form:'new',source:arkanon+'blackmosque'}]}],
 [528,{from:1898,at:'Красная мечеть',source:'https://islam-astrakhan.ru/categories/glavnye-stati-s-glavnoj/kazakovskaya-krasnaya-vagabiya-mechet',phases:[
  {from:1898,form:'brick',source:'https://islam30.ru/images/mosques/1.jpg',guess:'no picture before the 2000s, the minaret in 1941-1950'},
  {from:2026,form:'painted',source:'https://dzen-tour.ru/stories/1651/',guess:'year of the repainting, some time after the older photo'}]}],
 [3559,{from:1900,at:'улица Красная Набережная 112',source:vatravel,phases:[
  {from:1900,form:'river',source:pastvu+'197432',guess:'1901-1904 in another source, all sizes, the length of the first building and the apse, traced by a scar on the wall in 1977'},
  {from:1935,form:'house',source:pastvu+'1365165',guess:'the year: closed in 1935, no minaret or apse in 1977; the north front'},
  {from:2003,form:'twin',source:vatravel,guess:'the year: repaired "in the 1990s and early 2000s", given back in 1990; the northern half is recognised as new by comparing the photographs'}]}],
 [526,{from:1909,at:'Бакинская улица 141',source:'https://nosh-i.livejournal.com/158388.html',phases:[
  {from:1909,form:'whole',source:arkanon+'kriuschinskayamosque',guess:'drawn after the restoration project, 1932-2004 not documented'}]}],
 [522,{from:1909,at:'Бакинская улица 141',source:'https://nosh-i.livejournal.com/158388.html',part:526}],
 [4598,{from:1892,at:'Казанская улица 100/107',source:kirche,phases:[
  {from:1892,form:'church',source:kirche,guess:'the tower at the west end'},
  {from:1941,form:'flats',source:kirche}]}],
 // The bell tower at its west end is a row of parishes.js.
 [4634,{from:1826,at:'улица Белинского 14/25',source:'https://uspenskiysobor.narod.ru/html/1_41.html',phases:[
  {from:1826,form:'drum',source:'https://uspenskiysobor.narod.ru/html/1_41.html',guess:'the consecration was in 1822, 1826 is the end of the works in the list of monuments; the walls before 1902, when the refectory was widened; all sizes'}]}],
 // Churches that survived the closures, forms of survivors.js.
 [3525,{from:1900,at:'Магнитогорская улица 9',source:sobory+'01043',phases:[
  {from:1900,form:'brick',source:pastvu+'197943',guess:'consecrated in 1899, the catalogue has 1900; all sizes, the colours before the photograph of 1987. The domes were never taken down: they are on photographs of 1984 and 1987'},
  {from:2009,form:'gold',source:sobory+'01043',guess:'the year: grey domes in 2005, gilded on a photograph of September 2009'}]}],
 [727,{from:1903,at:'улица Ленина 7',source:sobory+'37983',phases:[
  {from:1903,form:'domes',source:pastvu+'1787623',guess:'all sizes, the north side, the lower part of the bell tower, the colours'},
  {from:1930,form:'shorn',source:'https://ast-news.ru/node/vozrozhdyennaya-svyatynya-astrakhani-istoriya-tserkvi-ikony-bozhiey-materi-znamenie/',guess:'the gable roof, the plaster and the two rows of windows are known from photographs of 2016-2023, when they appeared is not'}]}],
 [1615,{from:1907,at:'улица Софьи Перовской 98/1',source:churches+'104',phases:[
  {from:1907,form:'chapel',source:churches+'104',guess:'no photograph before the timber nave: the stone part as it was later, its colour, its west door'},
  {from:1947,form:'blue',source:pastvu+'716637',guess:'colours of 1984; the north aisle of 1958-1959 is not told apart'},
  {from:2012,form:'brown',source:sobory+'21502',guess:'the year: brown with green domes on photographs of 2012, brick red with green on an undated one'}]}],
 [27927,{from:1778,at:'улица Бабушкина 81',source:pastvu+'1361437',phases:[
  {from:1778,form:'church',source:pastvu+'1361437',guess:'no picture before 1976, the colours are those of today'},
  {from:1975,form:'shop',source:pastvu+'1361440',guess:'the year: photographed as a joiner\'s shop in 1976, when it was closed is unknown'},
  {from:1992,form:'church',source:'https://ru.wikipedia.org/wiki/Храм_Успения_Богородицы_(Астрахань)',guess:'given back in 1992, scaffolding and one white tower in 1987'}]}],
 [1813,{from:1725,at:'Советская улица / Коммунистическая улица 15/5',source:'https://love-astrakhan.ru/sgt/bashnya-spaso-preobrazhenskogo-monastyrya',phases:[
  {from:1725,form:'tent',source:sobory+'07254',guess:'the year: "early 18th century", 1707 by some, a new wall with four towers was begun in 1731; all sizes'}]}],
 // Forms of landmarks20.js: circus, hotel and fire house.
 [3083,{from:1960,h:20,at:'Астраханский государственный цирк',source:arena,phases:[
  {from:1960,form:'dome',source:arena,guess:'the canvas roof of the first two seasons is left out, colours after a photograph of 2000'},
  {from:2010,form:'circus',source:arena,guess:'the sides and the back'}]}],
 [12,{from:1971,h:28,at:'Кремлёвская улица 4',source:lotos,phases:[
  {from:1971,form:'lotos',source:'https://pastvu.com/p/681401',guess:'the side towards the kremlin'},
  {from:2006,form:'azimut',source:'https://pastvu.com/p/826715',guess:'that the walls kept their look'}]}],
 [23171,{from:1850,h:11,at:'улица Красная набережная 67',source:'https://pastvu.com/p/1364960',phases:[
  {from:1850,form:'lookout',source:'https://pastvu.com/p/1364960',guess:'the year: the Svod of 1990 says first half of the 19th century (research/1800-1917). Whether the lookout is as old as the house is not known'},
  {from:1976,form:'stump',source:'https://pastvu.com/p/1364960',guess:'the month of the fire of 1975, so 1975 still shows the lookout; the roof over the brick base'}]}],
 // Forms of soviet20.js. The house of 1937 has its year from the catalogue.
 [1480,{from:1937,h:22,at:'Советская улица 25/10',source:'https://ast-news.ru/node/sovetskie-simvoly-astrakhanskoy-mentalnosti/',phases:[
  {from:1937,form:'communal',source:pastvu+'2610931',guess:'colours of 1984 for all years, the yard, how many balconies on Sovetskaya'}]}],
 [156,{from:1963,h:15,at:'улица Татищева 20А',source:'https://prozhektor.info/culture/moi-universitety-kak-v-astrahani-chut-ne-poyavilsya-institut-imeni-maksima-gorkogo/',phases:[
  {from:1963,form:'institute',source:pastvu+'1790559',guess:'1963 is the year of the move, the house may be a little older; PastVu says 1946-1950, but the house of 1961 next door is on the same picture; colours, the yard'}]}],
 [17167,{from:1969,h:12,at:'улица Космонавта Комарова 57',source:'https://how-old-is-this.house',phases:[
  {from:1969,form:'club',source:pastvu+'2236033',guess:'the look after 1991, the sides and the yard'},
  {from:2024,form:'',source:pastvu+'2236033'}]}],
 // Not a temple, but the same kind of row: a building with a form of its own.
 [3093,{from:2011,at:'улица Марии Максаковой 2',source:'https://www.astoperahouse.ru/page/istoriya',phases:[
  {from:2011,form:'opera',source:'https://www.astoperahouse.ru/page/istoriya',guess:'all heights and the colours, taken from photographs'}]}],
 // The address identifies the contour, no plan confirms it.
 [4251,{from:1860,at:'улица Кирова 40 литА',source:persian,phases:[
  {from:1860,form:'domed',source:persian,guess:'1859 on the plaque, colour, the fourth corner turret, the contour itself'},
  {from:1939,form:'plain',source:persian,guess:'year of the loss of the dome and turrets, after 1939'}]}]
])
export function formOf(key,year){
 const row=temples.get(key)
 if(row?.part)return formOf(row.part,year)
 return row?.phases?.findLast(p=>p.from<=year)?.form||''
}
// Crossings of the Varvatsi canal with the names of the 1896 plan. All nine are
// marked on the plans of 1896 and 1925, their axes are those of today's streets.
// `early`: also shown in 1817-1895. That is an assumption. The chronicle counts
// six bridges in 1817 without naming them, so the two footbridges and the one
// over the Admiralty basin are left out. After 1957 the street layer takes over.
// The timber trestle is known for the Police bridge and for one bridge in the
// Armenian quarter in 1903. The look of the others, all widths and the rise are
// guesses. No bridge survives on the Armenian site, its place is within 30 m.
// Catalogue: plan sh183, views 2e8a640e50 and 9accac7e72, docs/nansen/plan-1925.jpg.
// [name, x, z, direction x, z, water from and to along it, width, early]
export const crossings=[
 ['Таможенный',-782,650,43,36,-22,23,6,0],
 ['Земляной',-619,594,-28,31,-17,13,6,1],
 ['Татарский',-97,643,12,43,-12,16,6,1],
 ['пешеходный «и»',171,564,8,53,-12,23,2.4,0],
 ['Полицейский',490,530,5,47,-16,18,6,1],
 ['пешеходный «к»',776,498,-7,-51,-17,16,2.4,0],
 ['Армянский',1072,465,5,-42,-17,16,6,1],
 ['Троицкий',1423,500,-26,33,-12,16,6,1],
 ['Ивановский',1698,722,-25,33,-13,11,6,1]
]
// The seven road bridges are on the plan of 1942 too, the footbridges are not legible.
export const crossingsAt=year=>year<1817||year>=1961?[]:crossings.filter(c=>year>1925?c[7]===6:year>=1896||c[8])
// Indices in D.r. The New Bridge opened on 29 December 1988: every segment that
// carries its name, viaducts and the road over the island included. The
// Militseysky bridge dates from the 1950s, 2021 is only the end of its repair.
export const bridges=[
 {name:'Новый мост',from:1988,source:'https://cruiseinform.ru/catalog/07/071/astrakhan/astrakhanskiy-avtomobilnyy-most/',roads:[0,1,2,3,4,278,280,1659,3771]},
 {name:'мост дружбы России и Азербайджана',from:2012,source:'https://lotosgtrk.ru/news/v-astrakhani-otprazdnovali-den-mostov/',roads:[2207]}
]
const opened=new Map(bridges.flatMap(b=>b.roads.map(i=>[i,b.from])))
export const isOpen=(year,i)=>!(year<opened.get(i))
