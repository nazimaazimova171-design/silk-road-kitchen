import { Colors, FontSize } from './theme';

// The same header look on every stack: lapis blue bar, big white title.
export const stackScreenOptions = {
  headerStyle: { backgroundColor: Colors.primary },
  headerTintColor: Colors.white,
  headerTitleStyle: { fontSize: FontSize.large, fontWeight: '700' as const },
  headerTitleAlign: 'center' as const,
  headerBackButtonDisplayMode: 'minimal' as const,
  contentStyle: { backgroundColor: Colors.background },
};
