// Nominal horizon and axial depth are fitted in scan space rather than
// geographical coordinates. The composition is independent of the city map.
// Format: original aspect, horizon (px/700), ground offset, sun, shadow span,
// shadow centre, scene builder.
import {Kit} from './urbanKit.js'
import {gate} from './urbanArchitecture.js'
import {approach,market} from './urbanStreet.js'
import {arm,beach} from './urbanKutum.js'

const shots={
 224:[3398/3789,458,41,[-6,7,5],995,810,gate],
 225:[3784/3768,358,63,[-7,8,3],1190,961,approach],
 226:[3793/3768,226,179,[-4,7,5],1130,875,arm],
 227:[3827/3743,247,139,[6,11,3],575,345,market],
 228:[3776/3742,154,68,[4,7,2],635,274,beach]
}
export function cityShot(n){
 const [aspect,horizon,ground,light,span,focus,build]=shots[n]
 const kit=new Kit(n,aspect,horizon,ground,light,span,focus)
 build(kit)
 return kit.finish()
}
