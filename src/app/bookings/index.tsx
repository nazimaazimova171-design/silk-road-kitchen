import { router } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { BigButton } from '@/components/big-button';
import { BookingCard } from '@/components/booking-card';
import { Screen } from '@/components/screen';
import { SectionLabel } from '@/components/ui';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { Booking } from '@/models/types';
import { useBookings } from '@/state/booking-context';
import { toDateTime } from '@/utils/format';

function startsAt(b: Booking): number {
  return toDateTime(b.date, b.time).getTime();
}

// My bookings, as in docs/wireframes/07-my-bookings.png
export default function MyBookingsScreen() {
  const { loaded, bookings, cancelBooking } = useBookings();

  if (!loaded) {
    return (
      <Screen>
        <Text style={styles.empty}>Loading…</Text>
      </Screen>
    );
  }

  if (bookings.length === 0) {
    return (
      <Screen>
        <Text style={styles.emptyTitle}>You have no bookings yet</Text>
        <Text style={styles.empty}>Book a table and order your plov in advance.</Text>
        <BigButton title="Book a table" onPress={() => router.navigate('/book')} />
      </Screen>
    );
  }

  const now = Date.now();
  // Upcoming: soonest first. Past and cancelled: newest first.
  const upcoming = bookings
    .filter((b) => b.status !== 'cancelled' && startsAt(b) > now)
    .sort((a, b) => startsAt(a) - startsAt(b));
  const past = bookings
    .filter((b) => b.status === 'cancelled' || startsAt(b) <= now)
    .sort((a, b) => startsAt(b) - startsAt(a));

  return (
    <Screen>
      <SectionLabel>Upcoming</SectionLabel>
      {upcoming.length === 0 ? <Text style={styles.empty}>No upcoming bookings.</Text> : null}
      {upcoming.map((b) => (
        <BookingCard key={b.id} booking={b} canCancel onCancel={() => cancelBooking(b.id)} />
      ))}

      {past.length > 0 ? (
        <>
          <SectionLabel>Past and cancelled</SectionLabel>
          {past.map((b) => (
            <BookingCard key={b.id} booking={b} canCancel={false} onCancel={() => {}} />
          ))}
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  emptyTitle: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.text,
    textAlign: 'center',
    marginTop: Spacing.xl,
  },
  empty: {
    fontSize: FontSize.body,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
