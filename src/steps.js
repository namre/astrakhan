// The Back button of the browser steps out of what the reader opened. Every history entry
// carries the stack of layers under it, deepest last. Layers only grow:
// the city from above, another way of moving, a list, a card, the archive or a game.
export const LAYER={city:0,mode:.5,list:1,card:2,archive:3,game:4}
// What to do when the page now shows the layer `want`: add an entry, go back over
// some, or keep the present one. The stack is what the resulting entry carries.
export function step(stack,want){
 const kept=stack.filter(l=>l<want)
 return {push:kept.length===stack.length,go:Math.min(0,kept.length-stack.length+1),stack:[...kept,want]}
}
