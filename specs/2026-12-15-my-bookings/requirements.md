# Requirements — Phase 5: My bookings

## Scope
- Save bookings and the guest's name and phone on the phone with AsyncStorage
  (`@react-native-async-storage/async-storage`, listed in `specs/tech-stack.md`).
- My bookings screen (`docs/wireframes/07-my-bookings.png`): one card per booking with date, time,
  guests, table, pre-order summary and a status badge (Requested / Confirmed / Cancelled).
- Cancel a booking: the guest taps "Cancel booking", then "Yes, cancel" — two taps, so it does not
  happen by mistake. A cancelled booking frees its table.
- The Book a table form is filled with the saved name and phone next time.

## Out of scope
- Editing a booking or its pre-order (cancel and book again).
- Telling the kitchen about a cancellation (no server yet).

## Decisions
- One AsyncStorage key `srk.state.v1` with `{ bookings, customer }` as JSON. It is read once when the
  app starts and written after every change.
- Until the saved data is loaded, My bookings shows "Loading…", so an empty list does not flash.
- Sections: **Upcoming** (newest date first is confusing for guests, so soonest first) and
  **Past and cancelled**.
- A booking can be cancelled only if it is upcoming and not cancelled.
- No pop-up dialogs (`Alert` does not work on web): the confirmation is a second button inside the card.
- Empty list: a friendly text and a "Book a table" button.
- After cancelling, the tab bar badge is not used (keep it simple).

## Context
- Guests want to "know for sure that my table is booked" → the list with the confirmation number.
- Dilshod wants fewer no-shows → cancelling must be easy, so the table goes to another guest.
