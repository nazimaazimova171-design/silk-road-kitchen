import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Radius } from '@/constants/theme';

type Props = {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  label: string; // for screen readers, e.g. "guests"
};

// − 4 + with big round buttons (48 px).
export function Stepper({ value, min, max, onChange, label }: Props) {
  return (
    <View style={styles.row}>
      <StepButton
        text="−"
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
        accessibilityLabel={`Fewer ${label}`}
      />
      <Text style={styles.value} accessibilityLabel={`${value} ${label}`}>
        {value}
      </Text>
      <StepButton
        text="+"
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
        accessibilityLabel={`More ${label}`}
      />
    </View>
  );
}

type StepButtonProps = {
  text: string;
  disabled: boolean;
  onPress: () => void;
  accessibilityLabel: string;
};

function StepButton({ text, disabled, onPress, accessibilityLabel }: StepButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, disabled && styles.disabled, pressed && styles.pressed]}>
      <Text style={styles.buttonText}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  button: {
    width: 48,
    height: 48,
    borderRadius: Radius.pill,
    backgroundColor: Colors.chip,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.35,
  },
  pressed: {
    opacity: 0.7,
  },
  buttonText: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.primary,
    lineHeight: 30,
  },
  value: {
    minWidth: 40,
    textAlign: 'center',
    fontSize: FontSize.large,
    fontWeight: '800',
    color: Colors.text,
  },
});
