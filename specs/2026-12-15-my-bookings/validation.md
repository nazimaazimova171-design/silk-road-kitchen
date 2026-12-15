# Validation — Phase 5: My bookings

- [x] `npx tsc --noEmit` passes.
- [x] With no bookings, My bookings shows "You have no bookings yet" and a "Book a table" button.
- [x] After the user flow (Friday 19:00, 4 guests, plov + 2 salads) My bookings shows a card
      "Fri 18 Dec · 19:00", "4 guests · Table 7", "3 dishes · 101 000 UZS", badge **Confirmed**,
      and the confirmation number.
- [x] Reload the app (browser refresh or close Expo Go): the booking is still there.
- [x] "Cancel booking" shows "Yes, cancel" and "Keep it"; "Yes, cancel" moves the card to
      "Past and cancelled" with a red **Cancelled** badge.
- [x] After cancelling, Friday 19:00 for 4 guests is free again (table 7).
- [x] The next booking form already has the name and phone.
- [x] Compare with `docs/wireframes/07-my-bookings.png`.
