# Requirements — Phase 1: Home screen

## Scope
- Remove the example code of the Expo template.
- Design tokens (colours, font sizes, button height) from `specs/tech-stack.md`.
- Bottom tab bar: Home · Menu · My bookings, visible on every screen.
- Home screen as in `docs/wireframes/01-home.png`.
- Placeholder screens for Menu, My bookings and Book a table ("comes in phase N").

## Out of scope
- Menu data, booking logic, saving anything.

## Decisions
- Each tab has its own stack (`src/app/(home)`, `src/app/menu`, `src/app/bookings`),
  so pushed screens (Book a table, Dish details…) keep the tab bar, as in the wireframes.
- The Home photo is an illustrated plov plate (`assets/images/hero.png`) until the
  restaurant sends a real photo.
- One shared `BigButton` component (56 px, 18 pt bold) and one `Screen` component
  (cream background, scroll, max width 600 px for tablets and web).
- Light theme only; `app.json` sets `userInterfaceStyle: light`.
- "View menu" switches to the Menu tab; "Book a table" opens the Book a table screen
  inside the Home tab.

## Context
- Aziza: "an app her parents could use: big buttons, few steps".
- Wireframe: `docs/wireframes/01-home.png`.
