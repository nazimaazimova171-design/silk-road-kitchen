import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { ButtonHeight, Colors, FontSize, Radius, Spacing } from '@/constants/theme';

type Props = {
  title: string;
  onPress: () => void;
  // primary = filled blue button, secondary = white button with a border
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  style?: ViewStyle;
};

// The one button used in the whole app: at least 56 px high, 18 pt bold text.
export function BigButton({ title, onPress, variant = 'primary', disabled = false, style }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        variant === 'danger' && styles.danger,
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}>
      <Text
        style={[
          styles.text,
          variant === 'secondary' && styles.secondaryText,
          variant === 'danger' && styles.dangerText,
        ]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: ButtonHeight,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: Colors.primary,
  },
  secondary: {
    backgroundColor: Colors.card,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  danger: {
    backgroundColor: Colors.card,
    borderWidth: 2,
    borderColor: Colors.danger,
  },
  disabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.75,
  },
  text: {
    color: Colors.white,
    fontSize: FontSize.body,
    fontWeight: '700',
    textAlign: 'center',
  },
  secondaryText: {
    color: Colors.primary,
  },
  dangerText: {
    color: Colors.danger,
  },
});
