import catalog from './encounters.json'
import {riverViews,riverOffset} from './river'
import {canalViews,museum} from './dig'
import {trafficViews,vehicleOffset} from './mobility'

const voices=[
 {id:'kustodiev',title:'Борис Кустодиев',place:'Духовная семинария · Эспланадная',year:1896,x:722,z:-143,h:4.7,yaw:-.32,angle:.39,d:47,
  text:'Три года я проучился здесь, в духовной семинарии. А сам мечтал стать художником. В Астрахани я брал уроки у Павла Власова. Теперь мне восемнадцать лет, и я еду в Петербург поступать в Академию!',
  source:'https://domkustodieva.ru/биография-художника/',also:'https://commons.wikimedia.org/wiki/File:Штылько_А.Н._Иллюстрированная_Астрахань._(1896).pdf#page=183',archive:'8a7a16f467'},
 {id:'dogadin',title:'Павел Догадин',place:'Красная набережная, 39',year:1918,x:1141,z:-347,h:2.79,yaw:-.38,angle:.24,d:20,
  text:'Сначала я собирал автографы, потом увлёкся картинами. Я открыл в своём доме галерею. Сам стал её хранителем.',
  quote:'Таким образом, осуществилась, наконец, моя заветная мечта.',credit:'Из письма Владимиру Фролову, февраль 1919 года',
  source:'https://dogadinka.ru/dogadin/',also:museum},
 {id:'pallas',title:'Пётр Симон Паллас',place:'Индийское подворье · Володарского, 14',year:1793,x:678,z:10,h:3.26,yaw:1.28,angle:.429,d:35,
  text:'В Астрахани я познакомился с купцами из Мултана. Вечером они совершили омовение в Волге и собрались в комнате священнослужителя. Как же показать читателю всё, что я там увидел? К описанию я приложу два рисунка. На одном вы увидите алтарь, а на другом — как расположились сами купцы.',
  source:'https://archive.org/details/b22008056_0001/page/n301/mode/1up',archive:'leafpallas-305',story:'india'},
 {id:'dumas',title:'Александр Дюма',place:'Торговые кварталы Белого города',year:1858,x:407,z:58,h:2.62,yaw:-1.72,angle:.22,d:32,
  text:'Вы хотите увидеть Астрахань в самый оживлённый час? Тогда придётся немного подождать. В летний зной, с десяти утра, на улицах ни души. Но вот четыре часа, пять… Распахиваются лавки! В дверях толпа, из каждого окна выглядывают головы. Да ведь эти дома — настоящие пчелиные ульи!',
  source:'https://archive.org/details/india.history.resource.73955/page/n342/mode/1up',archive:'dumas_street',story:'bees'},
 {id:'varvatsi',title:'Иван Варваци',place:'Канал между Волгой и Кутумом',year:1810,x:97,z:586,h:1.58,yaw:1.08,angle:.27,d:28,
  text:'Видите, что остаётся, когда вода сходит? Тина. Мы с другими купцами уже давали деньги на расчистку. Но ведь надо привести в порядок весь канал, до самой Волги. Я готов за это заплатить.',
  source:museum,also:'https://ru.wikisource.org/wiki/ЭСБЕ/Варвациев_канал',story:'canalwork'},
 {id:'olearius',title:'Адам Олеарий',place:'Волга у Астрахани',year:1636,x:-365,z:-139,h:10,yaw:-2.38,angle:.265,d:71,
  text:'С голштинским посольством я держал путь в Персию. К полудню, при попутном ветре, мы подошли к Астрахани. Корабль наш остановился посреди Волги. Мы дали салют из всех пушек. А на берегу, по моему счёту, стояло больше тысячи человек!',
  source:'https://www.vostlit.info/Texts/rus7/Olearij/text11.phtml?id=1036',archive:'ol11',story:'salute'}
]
export const {guides,walks,sourceLabels}=catalog
export const buildingsByPerson={
 shevchenko:15396,tetyushinov:1425,pallas:3178,gaidai:3890,
 plotnikov:3310,folrat:3310,shalyapin:3310,menshov:3310
}
export const people=[...voices,...catalog.people].sort((a,b)=>a.year-b.year)
for(const person of voices){
 person.related=catalog.people.filter(r=>r.related.includes(person.id)).map(r=>r.id)
}
export const groups=[
 {id:'people',title:'Люди',icon:'Feather',rows:people},
 {id:'water',title:'На воде',icon:'Ship',rows:riverViews},
 {id:'street',title:'Транспорт',icon:'MapPin',rows:trafficViews},
 {id:'channel',title:'Каналы',icon:'Landmark',rows:canalViews}
]
export const places=groups.flatMap(g=>g.rows)
export const placeById=id=>places.find(r=>r.id===id)
export const followPlace=(id,t)=>vehicleOffset(id,t)||riverOffset(id,t)
