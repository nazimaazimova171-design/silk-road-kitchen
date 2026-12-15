import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { DishPicture } from '@/components/dish-picture';
import { Screen } from '@/components/screen';
import { Stepper } from '@/components/stepper';
import { Card, SectionLabel } from '@/components/ui';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { CATEGORIES, MENU } from '@/data/menu';
import { cookingStartTime, itemCount, total } from '@/models/pre-order';
import { PreOrder } from '@/models/types';
import { createBooking } from '@/services/booking-service';
import { quantityIn, useBookings } from '@/state/booking-context';
import { formatDateShort, formatPrice } from '@/utils/format';

// Pre-order, as in docs/wireframes/05-pre-order.png (loop "for each dish" in the sequence diagram)
export default function PreOrderScreen() {
  const { draft, setQuantity, addBooking, clearDraft } = useBookings();

  if (!draft) {
    return (
      <Screen>
        <Text style={styles.muted}>First choose a date and time for your table.</Text>
        <BigButton title="Book a table" onPress={() => router.replace('/book')} />
      </Screen>
    );
  }

  const preOrder: PreOrder = { items: draft.items, createdAt: '' };
  const count = itemCount(preOrder);

  // Message 7: confirm()
  function confirmBooking() {
    if (!draft) return;
    const booking = createBooking(
      draft.customer,
      draft.table,
      draft.date,
      draft.time,
      draft.guests,
      draft.items,
    );
    addBooking(booking);
    clearDraft();
    // Close this screen and replace "Book a table" with the confirmation,
    // so that "back" does not return to the forms.
    router.dismiss();
    router.replace({ pathname: '/confirmed', params: { id: booking.id } });
  }

  return (
    <Screen
      footer={
        <>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>
              Total{count > 0 ? ` · ${count} ${count === 1 ? 'dish' : 'dishes'}` : ''}
            </Text>
            <Text style={styles.total}>{formatPrice(total(preOrder))}</Text>
          </View>
          {count > 0 ? (
            <Text style={styles.kitchen}>
              The kitchen starts cooking at {cookingStartTime(draft.time, preOrder)}, so your food
              is ready at {draft.time}.
            </Text>
          ) : null}
          <BigButton
            title={count > 0 ? 'Confirm booking' : 'Confirm without dishes'}
            onPress={confirmBooking}
          />
        </>
      }>
      <Card style={styles.summary}>
        <Text style={styles.summaryTitle}>
          {formatDateShort(draft.date)} · {draft.time} · {draft.guests}{' '}
          {draft.guests === 1 ? 'guest' : 'guests'} · Table {draft.table.number}
        </Text>
        <Text style={styles.muted}>Order now: your food is ready when you arrive.</Text>
      </Card>

      {CATEGORIES.map((category) => (
        <View key={category} style={styles.section}>
          <SectionLabel>{category}</SectionLabel>
          {MENU.filter((item) => item.category === category).map((item) => (
            <View key={item.id} style={styles.dish}>
              <DishPicture item={item} size={56} />
              <View style={styles.dishText}>
                <Text style={styles.dishName}>{item.name}</Text>
                <Text style={styles.dishPrice}>{formatPrice(item.price)}</Text>
              </View>
              <Stepper
                value={quantityIn(draft, item.id)}
                min={0}
                max={20}
                label={item.name}
                onChange={(q) => setQuantity(item.id, q)}
              />
            </View>
          ))}
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: {
    backgroundColor: Colors.chip,
    borderColor: Colors.chip,
  },
  summaryTitle: {
    fontSize: FontSize.body,
    fontWeight: '800',
    color: Colors.text,
  },
  muted: {
    fontSize: FontSize.small,
    color: Colors.textMuted,
  },
  section: {
    gap: Spacing.sm,
  },
  dish: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 4,
    paddingVertical: Spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingBottom: Spacing.sm,
  },
  dishText: {
    flex: 1,
  },
  dishName: {
    fontSize: FontSize.body - 1,
    fontWeight: '700',
    color: Colors.text,
  },
  dishPrice: {
    fontSize: FontSize.small,
    color: Colors.textMuted,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  totalLabel: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
  total: {
    fontSize: FontSize.large,
    fontWeight: '800',
    color: Colors.accent,
  },
  kitchen: {
    fontSize: FontSize.small,
    color: Colors.turquoise,
    fontWeight: '600',
  },
});
