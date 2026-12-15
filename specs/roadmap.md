# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own. The order follows the user flow in
`docs/wireframes/user-flow.png`.

## Phase 1 — Home screen
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Theme tokens: brand colours, font sizes, 56 px buttons (`src/constants/theme.ts`)
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/01-home.png`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu
- [x] Types from the class diagram (`src/models/types.ts`)
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with photo, name and price in UZS
- [x] Dish details screen (photo, description, cooking time, price)

## Phase 3 — Book a table
- [x] Mock tables and other guests' bookings (`src/data/tables.ts`)
- [x] Booking service: `findFreeTable`, `suggestTimes`, `createBooking`, as in the sequence diagram
- [x] Book a table screen: date chips, time chips, guests stepper, name and phone
- [x] "Check availability": table found → "Continue"; no free table → nearest free times (decision in the user flow)
- [x] Booking confirmed screen with confirmation number (booking without pre-order)

## Phase 4 — Pre-order
- [x] `PreOrder` and `OrderItem` functions: `subtotal`, `total`, `cookingStartTime`
- [x] Pre-order screen: dishes with − / + steppers, total in UZS, kitchen start time
- [x] "Add to pre-order" on the Dish details screen
- [x] 2-hour rule: pre-order only if the booking is at least 2 hours away
- [x] Confirm sends the pre-order to the (mock) kitchen; confirmation shows the dishes

## Phase 5 — My Bookings
- [ ] Save bookings on the phone with AsyncStorage
- [ ] My bookings screen: upcoming and past bookings with status and pre-order summary
- [ ] Cancel a booking (with a second "Yes, cancel" tap)
- [ ] Remember the guest's name and phone for the next booking

Later (not planned yet): online payment, reviews, loyalty points, a kitchen
screen for Malika, a real server, Uzbek and Russian languages.
