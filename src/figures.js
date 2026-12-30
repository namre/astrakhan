// Public entry point for moving models. Import from here, not from the parts.
// kit: primitives and batching · people: wardrobe and gait · animals: dogs, horses,
// camels, carts, birds · vehicles: wheels, cars, buses.
export * from './kit'
export {person,eraOf,roles} from './people'
export {walk,animal,walkDog,hitch,gait,grip,halt,cart,bird} from './animals'
export {wheel,car} from './vehicles'
