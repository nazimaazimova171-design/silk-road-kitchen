# Validation — Phase 3: Book a table

- [x] `npx tsc --noEmit` passes.
- [x] Home → "Book a table" opens the form with date chips, time chips, a guests stepper (− 2 +),
      name and phone fields (compare with `docs/wireframes/04-book-a-table.png`).
- [x] "Check availability" with an empty name or a short phone shows a red message and does not continue.
- [x] Next Friday, 19:00, 4 guests → "Table 7 is free at 19:00" and a "Confirm booking" button.
- [x] Next Saturday, 19:00, 4 guests → "No free table at 19:00" with chips of other times;
      tapping one selects it and shows that a table is free.
- [x] Changing the date, time or guests hides the old result.
- [x] "Confirm booking" opens "Booking confirmed" with a number like `SRK-1042`, date, time,
      guests and table; back does not return to the form.
- [x] "Back to home" opens Home; booking the same table and time again is not possible.
