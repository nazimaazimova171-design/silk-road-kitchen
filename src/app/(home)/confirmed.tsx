import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { Screen } from '@/components/screen';
import { Card, InfoRow } from '@/components/ui';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { getMenuItem } from '@/data/menu';
import { cookingStartTime, subtotal, total } from '@/models/pre-order';
import { useBookings } from '@/state/booking-context';
import { formatDateLong, formatPrice } from '@/utils/format';

// Booking confirmed, as in docs/wireframes/06-booking-confirmed.png
export default function BookingConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bookings } = useBookings();
  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return (
      <Screen>
        <Text style={styles.text}>Booking not found.</Text>
        <BigButton title="Back to home" onPress={() => router.replace('/')} />
      </Screen>
    );
  }

  return (
    <Screen
      footer={
        <>
          <BigButton title="My bookings" onPress={() => router.navigate('/bookings')} />
          <BigButton title="Back to home" variant="secondary" onPress={() => router.replace('/')} />
        </>
      }>
      <View style={styles.top}>
        <View style={styles.circle}>
          <Text style={styles.check}>✓</Text>
        </View>
        <Text style={styles.title}>Your table is booked!</Text>
        <Text style={styles.number}>Confirmation No. {booking.confirmationNo}</Text>
        <Text style={styles.text}>Please show this number when you arrive.</Text>
      </View>

      <Card>
        <InfoRow label="Name" value={booking.customer.name} />
        <InfoRow label="Date" value={formatDateLong(booking.date)} />
        <InfoRow label="Time" value={booking.time} />
        <InfoRow label="Guests" value={`${booking.guests} · Table ${booking.tableNumber}`} />
      </Card>

      {booking.preOrder ? (
        <Card>
          <Text style={styles.cardTitle}>Your pre-order</Text>
          {booking.preOrder.items.map((item) => (
            <InfoRow
              key={item.menuItemId}
              label={`${item.quantity} × ${getMenuItem(item.menuItemId)?.name ?? ''}`}
              value={formatPrice(subtotal(item))}
            />
          ))}
          <View style={styles.line} />
          <InfoRow label="Total" value={formatPrice(total(booking.preOrder))} />
          <Text style={styles.kitchen}>
            The kitchen starts cooking at {cookingStartTime(booking.time, booking.preOrder)}.
            You pay in the restaurant.
          </Text>
        </Card>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: {
    alignItems: 'center',
    gap: Spacing.sm,
    marginVertical: Spacing.md,
  },
  circle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.turquoise,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    fontSize: 52,
    color: Colors.white,
    fontWeight: '800',
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.text,
    textAlign: 'center',
  },
  number: {
    fontSize: FontSize.large,
    fontWeight: '800',
    color: Colors.primary,
  },
  cardTitle: {
    fontSize: FontSize.large,
    fontWeight: '800',
    color: Colors.text,
  },
  line: {
    height: 1,
    backgroundColor: Colors.border,
  },
  kitchen: {
    fontSize: FontSize.small,
    fontWeight: '600',
    color: Colors.turquoise,
  },
  text: {
    fontSize: FontSize.body,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
