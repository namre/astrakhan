// Dates of the heritage lists in English: «2 пол. XIX в., до 1884 г.» → "second half of
// the 19th century, before 1884". Both kinds of protected houses use the same words.
const centuries={XVI:'16th',XVII:'17th',XVIII:'18th',XIX:'19th',XX:'20th'}
const parts=[[/^нач\. /,'early '],[/^сер\. /,'mid-'],[/^кон\. /,'late '],[/^1 пол\. /,'first half of the '],[/^2 пол\. /,'second half of the '],[/^1 четв\. /,'first quarter of the '],[/^1-я треть /,'first third of the '],[/^2-я треть /,'second third of the '],[/^последняя треть /,'last third of the ']]
function one(s){
 const before=s.match(/^(до|около|перестройка) (.+)$/)
 if(before)return {до:'before ',около:'about ',перестройка:'rebuilt '}[before[1]]+one(before[2])
 s=s.replace(/ (гг?|вв?)\.?$/,'').replace(/(\d)\s*[-–]\s*(?=\d)/g,'$1–')
 if(/^\d{4}(–\d{4})?$/.test(s))return s
 const decade=s.match(/^(сер\. )?(\d{4})(–\d{4})?-(?:е|х)$/)
 if(decade)return (decade[1]?'mid-':'')+decade[2]+(decade[3]?'s'+decade[3]+'s':'s')
 return s.split(/ - /).map((t,i,all)=>{
  const [from,to]=parts.find(([r])=>r.test(t))||[/^/,''],n=centuries[t.replace(from,'')]
  if(!n)throw Error('No English for the date «'+s+'»')
  return to+n+(i===all.length-1?' century':'')
 }).join(' – ')
}
export const englishDate=s=>s.replaceAll('Х','X').split(/, */).map(one).join(', ')
