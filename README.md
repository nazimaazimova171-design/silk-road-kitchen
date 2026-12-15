# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."

---

## The app

![Screens of the app](docs/screenshots/app-screenshot.png)

A guest books a table for 4 on Friday at 19:00, pre-orders one plov and two salads
(101 000 UZS), and the kitchen gets the order with the time to start cooking (18:00).

### Run it
```bash
npm install
npx expo start      # scan the QR code with Expo Go, or press w for the browser
npx tsc --noEmit    # type check
```

### Try both paths of the user flow
- **Friday 19:00, 4 guests** → table 7 is free → pre-order → confirmed.
- **Saturday 19:00** → no free table → the app suggests other times.
- A booking less than 2 hours from now cannot have a pre-order (Malika's rule).

### Where things are
| Folder | What |
|---|---|
| `docs/wireframes/` | wireframes of all screens and the user flow |
| `docs/uml/` | class diagram and sequence diagram |
| `specs/` | constitution (`mission.md`, `tech-stack.md`, `roadmap.md`) and one folder per feature |
| `src/app/` | screens (Expo Router): `(home)/`, `menu/`, `bookings/` |
| `src/models/` | classes of the class diagram as types and functions |
| `src/services/` | `booking-service.ts` and the mock `kitchen.ts` (sequence diagram) |
| `src/data/` | mock menu and tables |
| `src/state/` | shared state and saving with AsyncStorage |

Built with spec-driven development: every roadmap phase was specified
(`plan.md`, `requirements.md`, `validation.md`), built on its own branch, validated and merged.
