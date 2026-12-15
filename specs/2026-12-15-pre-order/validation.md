# Validation — Phase 4: Pre-order

- [x] `npx tsc --noEmit` passes.
- [x] Friday 19:00, 4 guests → "Continue to pre-order" opens the Pre-order screen with
      "Fri 18 Dec · 19:00 · 4 guests · Table 7".
- [x] Wedding plov × 1 and Achichuk salad × 2 → total **101 000 UZS**, "Kitchen starts cooking at 18:00"
      (65 000 + 2 × 18 000).
- [x] The − button of a dish at 0 is disabled; quantities go up to 20.
- [x] From the Menu tab, Dish details of Shurpa → "Add to pre-order" adds one Shurpa to the draft.
- [x] Without a draft, Dish details shows "Book a table to pre-order" and opens Book a table.
- [x] A booking less than 2 hours from now has no pre-order button and shows the 2-hour note.
- [x] "Confirm booking" opens Booking confirmed with the dishes, quantities, the total and the
      kitchen start time; the console shows the kitchen message.
- [x] The whole user flow of `docs/wireframes/user-flow.png` works from Home to Booking confirmed.
