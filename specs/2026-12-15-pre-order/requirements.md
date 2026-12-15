# Requirements — Phase 4: Pre-order

## Scope
- Functions of `PreOrder` and `OrderItem` from the class diagram: `subtotal`, `total`,
  `maxPrepTime`, `cookingStartTime`.
- Pre-order screen (`docs/wireframes/05-pre-order.png`) between "table is free" and
  "Booking confirmed": every dish with a − / + stepper, the total in UZS and the time when the
  kitchen starts cooking.
- "Add to pre-order" on Dish details (`docs/wireframes/03-dish-details.png`).
- Malika's 2-hour rule.
- On confirm, the booking service creates the booking with its pre-order and sends the pre-order
  to the (mock) kitchen — messages 7–13 of the sequence diagram.
- The confirmation shows the dishes, the total and the kitchen start time.

## Out of scope
- Paying for the pre-order; changing a pre-order after the booking is confirmed.
- A kitchen screen for Malika (the mock kitchen only keeps a list and writes to the console).

## Decisions
- The booking being made is a **draft** in the context (date, time, guests, table, customer and
  the chosen dishes). It becomes a `Booking` only on "Confirm booking".
- When a table is free, the footer shows **"Continue to pre-order"** (primary) and
  "Book without pre-order" (secondary). If the booking is less than 2 hours away, only
  "Confirm booking" is shown with the note "Pre-orders close 2 hours before your visit".
- The pre-order screen lists all dishes grouped by category, so the guest does not need to leave
  the screen; Dish details also has "Add to pre-order" (+1) while a draft exists, otherwise
  "Book a table to pre-order".
- With no dishes chosen, the main button says "Confirm without dishes".
- `cookingStartTime = booking time − the longest prepTime` among the chosen dishes
  (Wedding plov 60 min at 19:00 → kitchen starts 18:00).
- A pre-order is stored inside its booking (composition in the class diagram).

## Context
- Malika: pre-orders at least 2 hours before; she wants each dish and its quantity, not only a total.
- Dilshod: guests order the main dishes in advance so the kitchen can start on time.
