// First years that OpenStreetMap does not give, one row per site with its source.
// Keep them here only: later phases of a building belong in the same row.
const sobory='https://sobory.ru/article/?object='
// Contour index in D.b → current building. `at` is the label or address that
// lies inside the contour: neighbours are easily confused, check.mjs tests it.
// St Vladimir and the Kazan cathedral were consecrated in 1902 and 1907.
// 1776 is the drum of the Old Believer church at 1775.
export const temples=new Map([
 [4031,{from:1902,at:'улица Генерала Армии Епишева 4',source:sobory+'02861'}],
 [1460,{from:1907,at:'Собор Казанской иконы Божией Матери',source:sobory+'01042'}],
 [1775,{from:1845,at:'улица Калинина 54',source:sobory+'02866'}],
 [1776,{from:1845,at:'улица Калинина 54',source:sobory+'02866'}],
 [524,{from:1826,at:'Церковь Иоанна Златоуста',source:sobory+'03238'}],
 [23931,{from:1885,at:'Печенегская улица 20/36/21',source:sobory+'08633'}],
 [523,{from:1810,at:'Белая мечеть',source:'https://putidorogi-nn.ru/evropa/1287-belaya-mechet-v-astrakhani'}],
 [525,{from:1816,at:'Чёрная мечеть',source:'https://ru.wikipedia.org/wiki/Чёрная_мечеть_(Астрахань)'}],
 [528,{from:1898,at:'Красная мечеть',source:'https://islam-astrakhan.ru/categories/glavnye-stati-s-glavnoj/kazakovskaya-krasnaya-vagabiya-mechet'}],
 [3559,{from:1900,at:'улица Красная Набережная 112',source:'https://vatravel.ru/%EF%BB%BFkrasnaya-mechet-astraxani/'}],
 [526,{from:1909,at:'Бакинская улица 141',source:'https://nosh-i.livejournal.com/158388.html'}]
])
// Indices in D.r. The New Bridge opened on 29 December 1988: every segment that
// carries its name, viaducts and the road over the island included. The
// Militseysky bridge dates from the 1950s, 2021 is only the end of its repair.
export const bridges=[
 {name:'Новый мост',from:1988,source:'https://cruiseinform.ru/catalog/07/071/astrakhan/astrakhanskiy-avtomobilnyy-most/',roads:[0,1,2,3,4,278,280,1659,3771]},
 {name:'мост дружбы России и Азербайджана',from:2012,source:'https://lotosgtrk.ru/news/v-astrakhani-otprazdnovali-den-mostov/',roads:[2207]}
]
const opened=new Map(bridges.flatMap(b=>b.roads.map(i=>[i,b.from])))
export const isOpen=(year,i)=>!(year<opened.get(i))
