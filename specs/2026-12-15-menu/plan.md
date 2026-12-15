# Plan — Phase 2: Menu

1. **Model**
   1.1 `src/models/types.ts`: `Customer`, `Table`, `MenuItem`, `OrderItem`, `PreOrder`,
       `Booking`, `BookingStatus`, `Category`.
2. **Data and helpers**
   2.1 `src/data/menu.ts`: 15 dishes, `CATEGORIES`, `getMenuItem(id)`.
   2.2 `src/utils/format.ts`: `formatPrice`.
3. **Components**
   3.1 `src/components/dish-picture.tsx` (emoji tile).
   3.2 `src/components/chip.tsx` (big selectable chip, reused for dates and times later).
4. **Screens**
   4.1 `src/app/menu/index.tsx`: chips + dish cards; tap a card → details.
   4.2 `src/app/menu/[id].tsx`: dish details.
5. **Check**: `npx tsc --noEmit`, walk through validation.md in the browser.
