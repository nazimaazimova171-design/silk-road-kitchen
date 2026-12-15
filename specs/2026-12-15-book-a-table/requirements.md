# Requirements — Phase 3: Book a table

## Scope
- Mock restaurant tables and bookings of other guests, so that some times are full.
- A booking service with the messages of `docs/uml/sequence-diagram.png`:
  `findFreeTable(date, time, guests)` (asks every table `isFree`), `suggestTimes(date, guests)`
  and `createBooking(...)`.
- Book a table screen (`docs/wireframes/04-book-a-table.png`): date, time, guests, name and phone,
  "Check availability".
- The decision of the user flow: a table is free → show "Table N is free" and a confirm button;
  no table → show the nearest free times (`docs/wireframes/08-no-free-table.png`).
- Booking confirmed screen (`docs/wireframes/06-booking-confirmed.png`) with a confirmation number.
- Bookings are kept in memory in a React context (saving on the phone is phase 5).

## Out of scope
- Pre-order (phase 4): in this phase the guest confirms a booking without dishes.
- My bookings list and cancel (phase 5).

## Decisions
- **Tables**: 10 tables — two for 2, four for 4, three for 6 and one for 8 guests (table 10).
- **Busy times (mock)**: on Saturdays every table has a booking at 19:00; on Fridays every
  table except table 7 (4 seats) has a booking at 19:00. With 2-hour visits this blocks 17:30–20:30. So "Friday 19:00, 4 guests" succeeds with
  table 7, as in the user flow, and "Saturday 19:00" shows the no-table path.
- A visit lasts 2 hours: a table is busy if another booking starts less than 2 hours before or after.
- `findFreeTable` returns the smallest free table that fits the guests (keeps big tables for big groups).
- `suggestTimes` returns up to 4 free times of the same day, nearest to the chosen one first.
- Dates: today + 13 days as chips ("Today", "Tomorrow", then "Fri 18 Dec"). Times: every 30 min
  11:00–21:00; for today only times at least 30 minutes from now.
- Guests: stepper 1–10. More than 10 → "please call us" (not built, just the limit).
- Name is required; phone must have at least 9 digits. Errors are shown in red under the field.
- Status: the service creates the booking as `requested` and confirms it immediately (no server),
  as messages 9 and 12 of the sequence diagram.
- Confirmation number: `SRK-` + 4 digits.
- After confirming, "back" must not return to the filled form: the confirmed screen replaces it.

## Context
- Guests: "pick a time, and know for sure that my table is booked".
- Dilshod: fewer no-shows → we ask for a phone number.
