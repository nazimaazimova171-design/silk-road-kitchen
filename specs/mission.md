# Mission

## Why
Silk Road Kitchen loses money every busy evening: some guests book and do not
come, and others wait too long for dishes that take an hour to cook.
The app turns a phone call into a confirmed booking with a pre-order, so the
restaurant knows who is coming, at what time, and what to cook — and the
kitchen can start the plov before the guests sit down.

## What the app does
A mobile app where guests browse the menu, book a table, and pre-order their
dishes so the food is ready when they arrive.

## Who it serves
- **Guests** — families and groups in Tashkent, often older people, who want
  to see the menu with photos and prices in UZS, pick a time, and know for sure
  that their table is booked. They use the app in a few taps, not every day.
- **Kitchen staff (Malika, head chef)** — need every pre-order at least
  2 hours before the booking, as a list of dishes with quantities, and the time
  when cooking must start.
- **Owner (Dilshod)** — wants fewer no-shows and fewer empty tables on Friday
  and Saturday evenings.
- **Manager (Aziza)** — wants an app her parents could use: big buttons, few
  steps, clear prices, Android and iPhone.

## Scope of the first version (MVP)
- Home screen: restaurant name, photo, opening hours, "Book a table" and
  "View menu" buttons; tab bar Home · Menu · My bookings
- Browse the menu by category with photos and prices in UZS; dish details
  with description and cooking time
- Book a table: date (next 14 days), time (every 30 minutes, 11:00–21:00),
  number of guests (1–10), name and phone
- Check availability; if no table is free, show the nearest free times
- Pre-order dishes with quantities, see the total in UZS and the time the
  kitchen starts cooking; pre-orders close 2 hours before the booking
- Booking confirmed screen with a confirmation number (e.g. `SRK-1042`)
- My bookings: list with status (requested / confirmed / cancelled) and a
  cancel button; bookings are saved on the phone

## Not in the first version
- Online payment and deposits
- A real server: tables, other guests' bookings and the kitchen are simulated
  in the app
- Accounts, passwords, SMS confirmation
- A staff/kitchen app (the kitchen "receives" the pre-order in mock code)
- Reviews, loyalty points, delivery, languages other than English

## What success looks like
- A guest who has never seen the app books a table for 4 with a pre-order in
  **under 2 minutes and at most 8 taps** after "Book a table".
- After launch (measured by Dilshod): no-shows on Friday and Saturday evenings
  fall by half within two months, and at least 30 % of evening bookings come
  with a pre-order.
- Every pre-order reaches the kitchen at least 2 hours before the booking.
