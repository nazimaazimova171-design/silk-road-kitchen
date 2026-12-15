import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { DishPicture } from '@/components/dish-picture';
import { Screen } from '@/components/screen';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { getMenuItem } from '@/data/menu';
import { formatPrice } from '@/utils/format';

// Dish details, as in docs/wireframes/03-dish-details.png
export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = getMenuItem(id);

  if (!item) {
    return (
      <Screen>
        <Text style={styles.description}>This dish is not on the menu.</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: item.name }} />
      <DishPicture item={item} size={220} full />

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.meta}>
          {item.category} · cooking time {item.prepTime} min
        </Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.price}>{formatPrice(item.price)}</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  info: {
    gap: Spacing.sm,
  },
  name: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.text,
  },
  meta: {
    fontSize: FontSize.small,
    fontWeight: '600',
    color: Colors.turquoise,
  },
  description: {
    fontSize: FontSize.body,
    lineHeight: 26,
    color: Colors.text,
  },
  price: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.accent,
    marginTop: Spacing.sm,
  },
});
