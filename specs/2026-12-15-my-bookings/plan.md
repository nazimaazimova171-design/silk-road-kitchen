# Plan — Phase 5: My bookings

1. **Storage** — `src/state/storage.ts`: `loadState()` and `saveState()` with AsyncStorage, safe on errors.
2. **State** — `BookingProvider`: `loaded` flag, load on start, save on change, `cancelBooking(id)`
   using `cancel()` from `src/models/booking.ts`.
3. **Components** — `StatusBadge`, `BookingCard` (details, pre-order summary, two-step cancel).
4. **Screen** — `src/app/bookings/index.tsx`: Upcoming / Past and cancelled, empty state.
5. **Book a table** — name and phone come from the saved customer (already read from context).
6. **Check** — `npx tsc --noEmit`; book, reload the page, the booking is still there; cancel it.
