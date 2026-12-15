# Requirements — Phase 2: Menu

## Scope
- TypeScript types for all classes of `docs/uml/class-diagram.png` (`src/models/types.ts`),
  so that later phases use the same names.
- Mock menu with 15 dishes in 5 categories: Plov, Salads, Soups, Hot dishes, Bread & drinks.
- Menu screen (`docs/wireframes/02-menu.png`): category chips at the top, then a list of
  cards with picture, name, short description and price in UZS.
- Dish details screen (`docs/wireframes/03-dish-details.png`): big picture, name,
  category and cooking time, description, price.

## Out of scope
- "Add to pre-order" on Dish details (phase 4).
- Real photos, search, favourites.

## Decisions
- Prices are integers in UZS. They are shown as `65 000 UZS` by our own
  `formatPrice` (no `toLocaleString`, which looks different on Android).
- Pictures are `DishPicture` tiles: an emoji on a soft colour of its category. When real
  photos arrive, only `photo` in `src/data/menu.ts` and `DishPicture` change.
- The category chips filter the list (one category at a time, "Plov" first),
  as in the wireframe; a chip is at least 48 px high.
- Dish details is a route `/menu/[id]` in the Menu tab, so "back" returns to the menu.
- Cooking time (`prepTime`) is shown on Dish details because guests decide on plov by it.

## Context
- Guests: "I want to see the menu with photos and prices".
- Malika needs `prepTime` per dish to plan the kitchen (used in phase 4).
