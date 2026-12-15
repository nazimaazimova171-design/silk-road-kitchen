import { ReactNode } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native';

import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';

// Small building blocks used by several screens.

// Grey capital label above a part of a form: "DATE", "TIME", "GUESTS"
export function SectionLabel({ children }: { children: string }) {
  return <Text style={styles.sectionLabel}>{children.toUpperCase()}</Text>;
}

// White rounded box
export function Card({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

// One row "Date ........ Fri 18 Dec" inside a card
export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

type FieldProps = TextInputProps & {
  label: string;
  error?: string;
};

// Label + big text input + red error message
export function Field({ label, error, ...inputProps }: FieldProps) {
  return (
    <View style={styles.field}>
      <SectionLabel>{label}</SectionLabel>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor="#B3A595"
        style={[styles.input, error ? styles.inputError : null]}
        {...inputProps}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    fontSize: FontSize.small,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: Colors.textMuted,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  infoLabel: {
    fontSize: FontSize.body,
    color: Colors.textMuted,
  },
  infoValue: {
    flexShrink: 1,
    textAlign: 'right',
    fontSize: FontSize.body,
    fontWeight: '700',
    color: Colors.text,
  },
  field: {
    gap: Spacing.xs + 2,
  },
  input: {
    minHeight: 56,
    borderRadius: Radius.sm,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.md,
    fontSize: FontSize.body,
    color: Colors.text,
  },
  inputError: {
    borderColor: Colors.danger,
  },
  error: {
    fontSize: FontSize.small,
    color: Colors.danger,
    fontWeight: '600',
  },
});
