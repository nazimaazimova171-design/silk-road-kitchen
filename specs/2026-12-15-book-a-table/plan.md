# Plan — Phase 3: Book a table

1. **Date and time helpers** (`src/utils/format.ts`): `todayISO`, `addDays`, `bookableDates`,
   `timeSlots`, `toDateTime`, `formatDateLong`, `formatDateShort`, `dayChipLabels`.
2. **Tables** (`src/data/tables.ts`, `src/models/table.ts`): `TABLES`, `otherGuestsBookings(date)`,
   `fits`, `isFree`.
3. **Booking model** (`src/models/booking.ts`): `confirm`, `cancel`.
4. **Booking service** (`src/services/booking-service.ts`): `findFreeTable`, `suggestTimes`,
   `createBooking`, `makeConfirmationNumber`.
5. **State** (`src/state/booking-context.tsx`): `bookings`, `customer`, `addBooking`; provider in the root layout.
6. **Components**: `Stepper` (− n +), `Field` (label + big text input + error), `Card`.
7. **Screens**
   7.1 `src/app/(home)/book.tsx`: form, availability result, suggestions, confirm.
   7.2 `src/app/(home)/confirmed.tsx`: check mark, number, details, "My bookings", "Back to home".
8. **Check**: `npx tsc --noEmit`, both paths of the user flow in the browser.
