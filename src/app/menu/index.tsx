import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/components/chip';
import { DishPicture } from '@/components/dish-picture';
import { Screen } from '@/components/screen';
import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';
import { CATEGORIES, MENU } from '@/data/menu';
import { Category } from '@/models/types';
import { formatPrice } from '@/utils/format';

// Menu screen, as in docs/wireframes/02-menu.png
export default function MenuScreen() {
  const [category, setCategory] = useState<Category>('Plov');
  const dishes = MENU.filter((item) => item.category === category);

  return (
    <Screen>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {CATEGORIES.map((c) => (
          <Chip key={c} label={c} selected={c === category} onPress={() => setCategory(c)} />
        ))}
      </ScrollView>

      {dishes.map((item) => (
        <Pressable
          key={item.id}
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/menu/[id]', params: { id: item.id } })}
          style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
          <DishPicture item={item} size={92} />
          <View style={styles.cardText}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.description} numberOfLines={2}>
              {item.description}
            </Text>
            <Text style={styles.price}>{formatPrice(item.price)}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: {
    gap: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md - 4,
    borderRadius: Radius.md,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pressed: {
    opacity: 0.75,
  },
  cardText: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: FontSize.body,
    fontWeight: '700',
    color: Colors.text,
  },
  description: {
    fontSize: FontSize.small,
    color: Colors.textMuted,
  },
  price: {
    fontSize: FontSize.body,
    fontWeight: '800',
    color: Colors.accent,
    marginTop: 2,
  },
  arrow: {
    fontSize: 32,
    color: Colors.textMuted,
  },
});
