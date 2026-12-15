# Plan — Phase 1: Home screen

1. **Clean up the template**
   1.1 Run `npm run reset-project` (delete the example), remove the script from `package.json`.
   1.2 Set the app name, light theme and lapis splash colour in `app.json`.
2. **Design tokens and shared components**
   2.1 `src/constants/theme.ts`: colours, font sizes, spacing, `ButtonHeight = 56`.
   2.2 `src/components/big-button.tsx`, `src/components/screen.tsx`.
   2.3 `src/constants/stack-options.ts`: blue header with a 22 pt title.
3. **Navigation**
   3.1 `src/app/_layout.tsx`: tabs Home · Menu · My bookings with icons (`expo-symbols`).
   3.2 One stack per tab; placeholders for Menu, My bookings, Book a table.
4. **Home screen**
   4.1 Photo, name, opening hours, short text.
   4.2 "Book a table" (primary) and "View menu" (secondary) buttons.
5. **Check**: `npx tsc --noEmit`, run in the browser (`w`) and in Expo Go.
