# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript (strict) | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** (SDK 58) | One codebase for Android and iPhone (Aziza's requirement); runs in Expo Go and in the browser |
| Navigation | Expo Router (file-based): bottom tabs `expo-router/js-tabs`, a stack inside each tab `expo-router/stack` | Comes with the template; tab bar stays visible on every screen, as in the wireframes |
| Icons | `expo-symbols` (SF Symbols on iPhone, Material Symbols on Android and web) | Already in the template, no extra library |
| Data | Mock data in TypeScript files in `src/data/` (`menu.ts`, `tables.ts`) | No server yet; the restaurant gives us the real menu later |
| Business logic | Plain functions in `src/services/booking-service.ts`, as in the sequence diagram | Easy to test and to replace with a real server later |
| App state | One React context `BookingProvider` (`src/state/booking-context.tsx`) | The booking draft and the list of bookings are shared by several screens |
| Saving bookings | `@react-native-async-storage/async-storage` on the phone | Bookings survive closing the app; works in Expo Go and on web |
| Styling | React Native `StyleSheet` with tokens in `src/constants/theme.ts` | No styling library to learn |

## Design rules (for Aziza's parents)
- Body text **18 pt**, secondary text at least 15 pt, titles 28–32 pt.
- Every button is at least **56 px high** with **18 pt bold** text; tap targets
  at least 48 × 48 px.
- At most one primary (filled) button per screen.
- Prices always as `65 000 UZS` (space as thousands separator, no decimals).
- Light theme only in the MVP (good contrast outdoors).

## Brand colours
| Token | Colour | Use |
|---|---|---|
| `primary` | `#1D4E89` lapis blue (Samarkand tiles) | primary buttons, active tab |
| `accent` | `#D9822B` saffron | prices, highlights |
| `turquoise` | `#1B8A84` | "confirmed", success |
| `danger` | `#B3261E` | "cancelled", errors |
| `background` | `#FBF6EE` warm cream | screen background |
| `card` | `#FFFFFF` | cards |
| `text` | `#2B2118` | main text |
| `textMuted` | `#6B5E52` | secondary text |

Food pictures in the MVP are illustrated tiles (a large emoji on a coloured
background). Real photos replace them when the restaurant sends them: only the
`photo` field in `src/data/menu.ts` changes.

## Data model
The data model follows the class diagram in `docs/uml/class-diagram.png`.
Types live in `src/models/types.ts`; the methods of the diagram are plain
functions next to them in `src/models/`, because plain objects are easy to save
in AsyncStorage.

| Class | Fields | Methods (functions) |
|---|---|---|
| `Customer` | `name: string`, `phone: string` | — (bookings are filtered by phone) |
| `Table` | `number: number`, `seats: number` | `isFree(table, date, time, bookings)`, `fits(table, guests)` |
| `MenuItem` | `id`, `name`, `category`, `price` (UZS, integer), `prepTime` (minutes), `description`, `photo` | — |
| `OrderItem` | `menuItemId: string`, `quantity: number` | `subtotal(item)` |
| `PreOrder` | `items: OrderItem[]`, `createdAt: string` | `total(preOrder)`, `maxPrepTime(preOrder)`, `cookingStartTime(booking)` |
| `Booking` | `id`, `confirmationNo`, `customer`, `tableNumber`, `date` (`YYYY-MM-DD`), `time` (`HH:MM`), `guests`, `status`, `preOrder?` | `confirm(booking)`, `cancel(booking)` |
| `BookingStatus` | `'requested' \| 'confirmed' \| 'cancelled'` | — |

A `PreOrder` lives inside its `Booking` (composition): deleting the booking
deletes the pre-order.

## Business rules
- Opening hours 11:00–23:00; bookable times every 30 minutes from 11:00 to
  21:00, for today and the next 13 days; times already in the past are hidden.
- A table is free at a time if no other non-cancelled booking for that table
  starts less than 2 hours before or after it (a visit lasts 2 hours).
- The service picks the **smallest** free table that fits the guests.
- A pre-order is possible only if the booking starts at least **2 hours** from
  now (Malika's rule).
- `cookingStartTime = booking date/time − the longest prepTime among the dishes`.

## Running the app
- `npm install`, then `npx expo start`, then scan the QR code with the Expo Go
  app, or press `w` to open the app in a web browser.
- `npx tsc --noEmit` must pass before a task is done.

## What we are not using
- No backend server or database in the first version
- No UI kit, no CSS-in-JS library, no state library (Redux, Zustand…)
- No date library: dates are `YYYY-MM-DD` strings and small helpers in
  `src/utils/format.ts`
- No native date picker: dates and times are large tappable chips
- No dark theme
