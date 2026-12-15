import { StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/screen';
import { Colors, FontSize } from '@/constants/theme';

// Placeholder for a screen that a later roadmap phase builds.
export function ComingSoon({ phase }: { phase: number }) {
  return (
    <Screen>
      <Text style={styles.text}>This screen comes in phase {phase} of the roadmap.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: FontSize.body, color: Colors.textMuted, textAlign: 'center', marginTop: 40 },
});
