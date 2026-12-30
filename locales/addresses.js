// Latin labels for addresses from the OSM data. Keep the original in the search index.
const letters='абвгдеёжзийклмнопрстуфхцчшщъыьэюя'
const codes='a b v g d e yo zh z i y k l m n o p r s t u f kh ts ch sh shch - y - e yu ya'.split(' ')
const types={'улица':'Street','переулок':'Lane','проезд':'Drive','проспект':'Avenue','площадь':'Square','набережная':'Embankment','мост':'Bridge','бульвар':'Boulevard','шоссе':'Highway','сквер':'Park','парк':'Park'}
export function latin(s){
  if(/[а-яё] *\/ *[а-яё]/i.test(s))return s.split(/ *\/ *(?=[а-яё])/i).map(latin).join(' / ')
  const house=s.match(/^(.+?) (\d+(?:[\/-]\d+)*[а-яa-z]?)$/i)
  if(house)return latin(house[1])+' '+latin(house[2])
  // «улица Красная Набережная» is a street, whatever its name says.
  const street=/(^|\s)улица(\s|$)/i.test(s),suffix=[]
  const name=s.replace(/[а-яё]+/gi,w=>{
    const t=types[w.toLowerCase()]
    if(t&&(!street||t==='Street')){suffix.push(t);return ''}
    return w.replace(/[а-яё]/gi,c=>{
      const letter=c.toLowerCase(),v=codes[letters.indexOf(letter)]
      if(v==='-')return ''
      return letter===c?v:v[0].toUpperCase()+v.slice(1)
    })
  }).trim()
  return [name,...new Set(suffix)].join(' ').trim()
}
// The addresses of the heritage lists: «Советская, 13 / Володарского, 15», «улица Чехова, 10 литер А».
export const latinAddress=s=>s.replace(/^Красная набережная/,'улица Красная Набережная').split(/ *\/ *(?=[а-яё])/i).map(part=>{
  const [,street,house]=part.match(/^(.*?)(?:, *(c?\d.*))?$/)
  return latin(street)+(house?', '+latin(house.replace(/ *лит(?:ер)? *(?=[А-ЯЁ\d])/,' building ').replace(/ *корпус */,' building ')):'')
}).join(' / ')
