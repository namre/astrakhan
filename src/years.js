// Building years from how-old-is-this.house, version of 18 November 2023, ODbL 1.0.
// hoith.py writes hoith.json and explains its signs. Our catalogue, dated temples,
// OpenStreetMap years and photographs come first, see layers.js.
import H from './hoith.json'
// The dataset writes 1917 for "before 1917". It is never a real year here.
export const BEFORE=1917
let years
export function builtIn(i){
 if(!years){
  years=[]
  const n=c=>{const v=c.charCodeAt(0);return v-33-(v>34)-(v>92)}
  for(let j=0,s=H.years;j<s.length;j++)years.push(s[j]===' '?0:BEFORE+(s[j]==='~'?91+n(s[++j]):n(s[j])))
 }
 return years[i]
}
