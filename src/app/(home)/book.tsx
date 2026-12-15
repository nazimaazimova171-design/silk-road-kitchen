import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { Chip } from '@/components/chip';
import { Screen } from '@/components/screen';
import { Stepper } from '@/components/stepper';
import { Field, SectionLabel } from '@/components/ui';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { canPreOrder } from '@/models/pre-order';
import { Table } from '@/models/types';
import { createBooking, findFreeTable, suggestTimes } from '@/services/booking-service';
import { useBookings } from '@/state/booking-context';
import { bookableDates, dayChipLabels, digitsOnly, formatDateShort, timeSlots } from '@/utils/format';

// The answer of "Check availability": the decision in the user flow.
type Availability = { kind: 'free'; table: Table } | { kind: 'none'; times: string[] } | null;

// Book a table, as in docs/wireframes/04-book-a-table.png and 08-no-free-table.png
export default function BookTableScreen() {
  const { bookings, customer, draft, setCustomer, addBooking, startDraft, clearDraft } = useBookings();

  // Today if there are still times left, otherwise tomorrow.
  const dates = bookableDates().filter((d) => timeSlots(d).length > 0);
  // If the guest comes back from the pre-order, start from the draft.
  const [date, setDate] = useState(draft && dates.includes(draft.date) ? draft.date : dates[0]);
  const slots = timeSlots(date);
  const [time, setTime] = useState(
    draft && slots.includes(draft.time) ? draft.time : slots.includes('19:00') ? '19:00' : slots[0],
  );
  const [guests, setGuests] = useState(draft ? draft.guests : 2);
  const [name, setName] = useState(customer.name);
  const [phone, setPhone] = useState(customer.phone);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [availability, setAvailability] = useState<Availability>(null);

  function chooseDate(newDate: string) {
    setDate(newDate);
    const newSlots = timeSlots(newDate);
    if (!newSlots.includes(time)) setTime(newSlots[0]);
    setAvailability(null);
  }

  function chooseTime(newTime: string) {
    setTime(newTime);
    setAvailability(null);
  }

  function chooseGuests(n: number) {
    setGuests(n);
    setAvailability(null);
  }

  // Messages 1–5 of the sequence diagram
  function checkAvailability() {
    const newErrors: { name?: string; phone?: string } = {};
    if (name.trim().length === 0) newErrors.name = 'Please write your name.';
    if (digitsOnly(phone).length < 9) newErrors.phone = 'Please write your phone number.';
    setErrors(newErrors);
    if (newErrors.name || newErrors.phone) return;

    setCustomer({ name: name.trim(), phone: phone.trim() });
    const table = findFreeTable(date, time, guests, bookings);
    if (table) {
      setAvailability({ kind: 'free', table });
    } else {
      setAvailability({ kind: 'none', times: suggestTimes(date, time, guests, bookings) });
    }
  }

  // A suggested time: select it and check again at once
  function chooseSuggestedTime(newTime: string) {
    setTime(newTime);
    const table = findFreeTable(date, newTime, guests, bookings);
    setAvailability(table ? { kind: 'free', table } : null);
  }

  // Table is free -> go on to the pre-order (Phase 4)
  function continueToPreOrder(table: Table) {
    startDraft({ date, time, guests, table, customer: { name: name.trim(), phone: phone.trim() } });
    router.push('/pre-order');
  }

  // Booking without dishes
  function confirmBooking(table: Table) {
    const booking = createBooking({ name: name.trim(), phone: phone.trim() }, table, date, time, guests);
    addBooking(booking);
    clearDraft();
    // replace: "back" must not return to the filled form
    router.replace({ pathname: '/confirmed', params: { id: booking.id } });
  }

  return (
    <Screen
      footer={
        <AvailabilityFooter
          availability={availability}
          date={date}
          time={time}
          guests={guests}
          onCheck={checkAvailability}
          onConfirm={confirmBooking}
          onPreOrder={continueToPreOrder}
          onSuggestedTime={chooseSuggestedTime}
        />
      }>
      <SectionLabel>Date</SectionLabel>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {dates.map((d) => {
          const labels = dayChipLabels(d);
          return (
            <Chip
              key={d}
              sublabel={labels.top}
              label={labels.bottom}
              selected={d === date}
              onPress={() => chooseDate(d)}
            />
          );
        })}
      </ScrollView>

      <SectionLabel>Time</SectionLabel>
      <View style={styles.wrap}>
        {slots.map((t) => (
          <Chip key={t} label={t} selected={t === time} onPress={() => chooseTime(t)} />
        ))}
      </View>

      <SectionLabel>Guests</SectionLabel>
      <View style={styles.guests}>
        <Stepper value={guests} min={1} max={10} onChange={chooseGuests} label="guests" />
        <Text style={styles.people}>{guests === 1 ? 'person' : 'people'}</Text>
      </View>

      <Field
        label="Your name"
        value={name}
        onChangeText={setName}
        placeholder="For example, Aziz"
        autoComplete="name"
        error={errors.name}
      />
      <Field
        label="Phone"
        value={phone}
        onChangeText={setPhone}
        placeholder="+998 90 123 45 67"
        keyboardType="phone-pad"
        autoComplete="tel"
        error={errors.phone}
      />
    </Screen>
  );
}

type FooterProps = {
  availability: Availability;
  date: string;
  time: string;
  guests: number;
  onCheck: () => void;
  onConfirm: (table: Table) => void;
  onPreOrder: (table: Table) => void;
  onSuggestedTime: (time: string) => void;
};

// The bottom of the screen: the button, or the answer of the restaurant.
function AvailabilityFooter(props: FooterProps) {
  const { availability, date, time, guests } = props;

  if (availability === null) {
    return <BigButton title="Check availability" onPress={props.onCheck} />;
  }

  if (availability.kind === 'free') {
    return (
      <>
        <Text style={styles.free}>
          ✓ Table {availability.table.number} is free at {time}
        </Text>
        <Text style={styles.summary}>
          {formatDateShort(date)} · {time} · {guests} {guests === 1 ? 'guest' : 'guests'}
        </Text>
        {canPreOrder(date, time) ? (
          <>
            <BigButton
              title="Continue to pre-order"
              onPress={() => props.onPreOrder(availability.table)}
            />
            <BigButton
              title="Book without pre-order"
              variant="secondary"
              onPress={() => props.onConfirm(availability.table)}
            />
          </>
        ) : (
          <>
            <Text style={styles.summary}>Pre-orders close 2 hours before your visit.</Text>
            <BigButton title="Confirm booking" onPress={() => props.onConfirm(availability.table)} />
          </>
        )}
      </>
    );
  }

  return (
    <>
      <Text style={styles.none}>No free table at {time}</Text>
      <Text style={styles.summary}>
        for {guests} {guests === 1 ? 'guest' : 'guests'} on {formatDateShort(date)}.{' '}
        {availability.times.length > 0 ? 'Free times nearby:' : 'Please choose another day.'}
      </Text>
      {availability.times.length > 0 ? (
        <View style={styles.wrap}>
          {availability.times.map((t) => (
            <Chip key={t} label={t} onPress={() => props.onSuggestedTime(t)} />
          ))}
        </View>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: Spacing.sm,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  guests: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  people: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
  free: {
    fontSize: FontSize.large,
    fontWeight: '800',
    color: Colors.turquoise,
  },
  none: {
    fontSize: FontSize.large,
    fontWeight: '800',
    color: Colors.danger,
  },
  summary: {
    fontSize: FontSize.body,
    color: Colors.textMuted,
  },
});
