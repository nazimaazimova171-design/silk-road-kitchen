// Design tokens from specs/tech-stack.md.
// Big text and big buttons: the app must be easy for older guests.

export const Colors = {
  primary: '#1D4E89', // lapis blue, primary buttons and active tab
  primaryDark: '#143A66',
  accent: '#D9822B', // saffron, prices
  turquoise: '#1B8A84', // confirmed, success
  danger: '#B3261E', // cancelled, errors
  background: '#FBF6EE', // warm cream
  card: '#FFFFFF',
  border: '#E6DCCB',
  text: '#2B2118',
  textMuted: '#6B5E52',
  white: '#FFFFFF',
  chip: '#F1E8DA',
};

export const FontSize = {
  small: 15, // the smallest text in the app
  body: 18,
  large: 22,
  title: 28,
  hero: 32,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const Radius = {
  sm: 10,
  md: 16,
  lg: 24,
  pill: 999,
};

// Buttons are at least 56 px high with 18 pt bold text (Aziza's rule).
export const ButtonHeight = 56;

// On tablets and in the browser the content stays phone-wide.
export const MaxContentWidth = 600;
