import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { Card } from '@/components/ui';
import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';
import { getMenuItem } from '@/data/menu';
import { itemCount, total } from '@/models/pre-order';
import { Booking, BookingStatus } from '@/models/types';
import { formatDateShort, formatPrice } from '@/utils/format';

type Props = {
  booking: Booking;
  canCancel: boolean;
  onCancel: () => void;
};

// One booking in My bookings, as in docs/wireframes/07-my-bookings.png
export function BookingCard({ booking, canCancel, onCancel }: Props) {
  // Cancelling takes two taps: "Cancel booking", then "Yes, cancel".
  const [asking, setAsking] = useState(false);
  const preOrder = booking.preOrder;

  return (
    <Card style={booking.status === 'cancelled' ? styles.cancelledCard : undefined}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {formatDateShort(booking.date)} · {booking.time}
        </Text>
        <StatusBadge status={booking.status} />
      </View>

      <Text style={styles.line}>
        {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'} · Table {booking.tableNumber}
      </Text>
      <Text style={styles.muted}>No. {booking.confirmationNo}</Text>

      {preOrder ? (
        <View style={styles.preOrder}>
          <Text style={styles.line}>
            {itemCount(preOrder)} {itemCount(preOrder) === 1 ? 'dish' : 'dishes'} ·{' '}
            {formatPrice(total(preOrder))}
          </Text>
          <Text style={styles.muted}>
            {preOrder.items
              .map((item) => `${item.quantity} × ${getMenuItem(item.menuItemId)?.name ?? ''}`)
              .join(', ')}
          </Text>
        </View>
      ) : (
        <Text style={styles.muted}>No pre-order</Text>
      )}

      {canCancel && !asking ? (
        <BigButton title="Cancel booking" variant="danger" onPress={() => setAsking(true)} />
      ) : null}

      {canCancel && asking ? (
        <View style={styles.ask}>
          <Text style={styles.askText}>Cancel this booking?</Text>
          <View style={styles.askButtons}>
            <BigButton title="Keep it" variant="secondary" style={styles.flex} onPress={() => setAsking(false)} />
            <BigButton
              title="Yes, cancel"
              variant="danger"
              style={styles.flex}
              onPress={() => {
                setAsking(false);
                onCancel();
              }}
            />
          </View>
        </View>
      ) : null}
    </Card>
  );
}

const BADGE: Record<BookingStatus, { label: string; color: string; background: string }> = {
  requested: { label: 'Requested', color: Colors.accent, background: '#FBEBD8' },
  confirmed: { label: 'Confirmed', color: Colors.turquoise, background: '#DDF1EF' },
  cancelled: { label: 'Cancelled', color: Colors.danger, background: '#F8E0DE' },
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  const badge = BADGE[status];
  return (
    <View style={[styles.badge, { backgroundColor: badge.background }]}>
      <Text style={[styles.badgeText, { color: badge.color }]}>{badge.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cancelledCard: {
    opacity: 0.75,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  title: {
    flexShrink: 1,
    fontSize: FontSize.large,
    fontWeight: '800',
    color: Colors.text,
  },
  line: {
    fontSize: FontSize.body,
    fontWeight: '600',
    color: Colors.text,
  },
  muted: {
    fontSize: FontSize.small,
    color: Colors.textMuted,
  },
  preOrder: {
    gap: 2,
    paddingTop: Spacing.xs,
  },
  badge: {
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: 6,
    borderRadius: Radius.pill,
  },
  badgeText: {
    fontSize: FontSize.small,
    fontWeight: '800',
  },
  ask: {
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  askText: {
    fontSize: FontSize.body,
    fontWeight: '700',
    color: Colors.danger,
  },
  askButtons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  flex: {
    flex: 1,
    paddingHorizontal: Spacing.sm,
  },
});
