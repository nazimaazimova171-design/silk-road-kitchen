import { StyleSheet, Text, View } from 'react-native';

import { CATEGORY_COLORS } from '@/data/menu';
import { MenuItem } from '@/models/types';
import { Radius } from '@/constants/theme';

type Props = {
  item: MenuItem;
  size: number;
  // full = as wide as the screen (Dish details)
  full?: boolean;
};

// Picture of a dish. For now an emoji on the colour of its category;
// replace with <Image> when the restaurant sends real photos.
export function DishPicture({ item, size, full = false }: Props) {
  return (
    <View
      accessibilityLabel={`Picture of ${item.name}`}
      style={[
        styles.tile,
        { backgroundColor: CATEGORY_COLORS[item.category] },
        full ? { width: '100%', height: size } : { width: size, height: size },
      ]}>
      <Text style={{ fontSize: size * 0.55 }}>{item.photo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
