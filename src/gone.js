// Houses that stood into the 21st century and are gone from today's map. Only those whose
// demolition a source confirms, the other candidates wait in research/after-1991/vanished.csv.
// The three of before 1917 show from 1958 on, as every year of how-old-is-this.house. `assumed`: the year of the
// demolition itself is not known.
import G from './gone.json'
export const gone=G.houses
export const goneLots=year=>gone.filter(h=>year>=h.from&&year<h.to).map(h=>({key:-420000-h.fid%10000,a:h.a,h:h.floors*3.3+.9,kind:'gone',style:h.brick?'brick':'',gone:h.fid}))
