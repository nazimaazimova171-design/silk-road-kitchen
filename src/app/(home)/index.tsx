import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { Screen } from '@/components/screen';
import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';

// Home screen, as in docs/wireframes/01-home.png
export default function HomeScreen() {
  return (
    <Screen>
      <Image
        source={require('@/assets/images/hero.png')}
        style={styles.hero}
        contentFit="cover"
        accessibilityLabel="A plate of plov"
      />

      <View style={styles.info}>
        <Text style={styles.name}>Silk Road Kitchen</Text>
        <Text style={styles.hours}>Open daily 11:00–23:00</Text>
        <Text style={styles.text}>
          Family restaurant in Tashkent. Book a table and order your plov in advance — it will be
          ready when you arrive.
        </Text>
      </View>

      <BigButton title="Book a table" onPress={() => router.push('/book')} />
      <BigButton title="View menu" variant="secondary" onPress={() => router.navigate('/menu')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    width: '100%',
    aspectRatio: 1200 / 640,
    borderRadius: Radius.lg,
  },
  info: {
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  name: {
    fontSize: FontSize.hero,
    fontWeight: '800',
    color: Colors.text,
  },
  hours: {
    fontSize: FontSize.body,
    fontWeight: '600',
    color: Colors.turquoise,
  },
  text: {
    fontSize: FontSize.body,
    lineHeight: 26,
    color: Colors.textMuted,
  },
});
