import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';

type Props = {
  label: string;
  sublabel?: string;
  selected?: boolean;
  disabled?: boolean;
  onPress: () => void;
};

// A big round "pill" button for categories, dates and times.
export function Chip({ label, sublabel, selected = false, disabled = false, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.selected,
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}>
      <View style={styles.inner}>
        {sublabel ? (
          <Text style={[styles.sublabel, selected && styles.selectedText]}>{sublabel}</Text>
        ) : null}
        <Text
          style={[styles.label, selected && styles.selectedText, disabled && styles.disabledText]}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 48,
    minWidth: 76,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    alignItems: 'center',
  },
  selected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  disabled: {
    borderStyle: 'dashed',
    backgroundColor: Colors.background,
  },
  pressed: {
    opacity: 0.75,
  },
  label: {
    fontSize: FontSize.body,
    fontWeight: '700',
    color: Colors.text,
  },
  sublabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  selectedText: {
    color: Colors.white,
  },
  disabledText: {
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
  },
});
