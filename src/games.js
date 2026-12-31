// Games of the past, each opened from its own story. Their code is not part of the city:
// it is fetched on the first press. At most one game is on, and the window has one state:
//   idle -> loading -> open -> idle      loading -> idle when the visitor left or the network failed
export const games={
 falcon:{story:'falconry',button:'Начать охоту'},
 ride:{story:'coins',button:'Начать скачку'},
 chunki:{story:'chunki',button:'Начать гонку'},
 skates:{story:'skates',button:'Выйти на лёд'},
 alchiki:{story:'alchiki',button:'Сыграть в альчики'},
 boy:{story:'arcade',button:'Сыграть в «Морской бой»'}
}
export const gameOf=story=>Object.keys(games).find(id=>games[id].story===story)
const build=typeof GAMES_BUILD==='undefined'?'':GAMES_BUILD
export function gameRoom({icon,changed,failed}){
 let state='idle',visit=0,shown=null,playing=''
 return {
  // The id of the open game.
  get on(){return state==='open'&&playing},
  async start(id){
   if(state!=='idle'||!Object.hasOwn(games,id))return
   state='loading';const mine=++visit
   let code
   try{code=await import(new URL('games/'+id+'.js?v='+build,document.baseURI).href)}
   catch{if(mine===visit){state='idle';failed()}return}
   if(mine!==visit)return
   state='open';playing=id;shown=code.open({icon,onclose(){state='idle';shown=null;changed()}});changed()
  },
  // The page moved on: drop a game that is still loading, close one that is open.
  leave(){if(state==='loading'){visit++;state='idle'}else shown?.close()}
 }
}
