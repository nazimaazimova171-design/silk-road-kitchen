# Plan — Phase 4: Pre-order

1. **Model** — `src/models/pre-order.ts`: `subtotal`, `total`, `maxPrepTime`,
   `cookingStartTime(time, preOrder)`, `canPreOrder(date, time, now)`, `itemCount`.
2. **Kitchen (mock)** — `src/services/kitchen.ts`: `sendPreOrder(booking, startTime)` → `'accepted'`.
3. **Booking service** — `createBooking(..., items)` creates the pre-order, sends it to the kitchen,
   then confirms (messages 8–12).
4. **State** — draft in `BookingProvider`: `startDraft`, `setQuantity`, `clearDraft`.
5. **Screens**
   5.1 Book a table: footer buttons "Continue to pre-order" / "Book without pre-order".
   5.2 `src/app/(home)/pre-order.tsx`: summary line, dishes with steppers, total and kitchen time,
       "Confirm booking".
   5.3 Dish details: "Add to pre-order" / "Book a table to pre-order".
   5.4 Booking confirmed: list of dishes, total, kitchen start time.
6. **Check**: `npx tsc --noEmit`, the full user flow in the browser.
