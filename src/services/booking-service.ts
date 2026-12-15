// The BookingService of the sequence diagram (docs/uml/sequence-diagram.png).
// There is no server yet: tables and other guests' bookings come from src/data/.

import { BusySlot, otherGuestsBookings, TABLES } from '@/data/tables';
import { confirm } from '@/models/booking';
import { cookingStartTime } from '@/models/pre-order';
import { fits, isFree } from '@/models/table';
import { Booking, Customer, OrderItem, Table } from '@/models/types';
import { sendPreOrder } from '@/services/kitchen';
import { minutesOf, timeSlots } from '@/utils/format';

// Bookings of other guests + our own bookings that are not cancelled.
function busySlots(date: string, ourBookings: Booking[]): BusySlot[] {
  const ours = ourBookings
    .filter((b) => b.status !== 'cancelled' && b.date === date)
    .map((b) => ({ tableNumber: b.tableNumber, date: b.date, time: b.time }));
  return [...otherGuestsBookings(date), ...ours];
}

// Message 2: findFreeTable(date, time, guests).
// Asks every table that fits (message 3: isFree) and returns the smallest free one, or null.
export function findFreeTable(
  date: string,
  time: string,
  guests: number,
  ourBookings: Booking[],
): Table | null {
  const busy = busySlots(date, ourBookings);
  const candidates = TABLES.filter((t) => fits(t, guests)).sort((a, b) => a.seats - b.seats);
  for (const table of candidates) {
    if (isFree(table, date, time, busy)) {
      return table;
    }
  }
  return null;
}

// Message 5: suggestTimes(date, guests) — up to 4 free times on the same day,
// the nearest to the wanted time first.
export function suggestTimes(
  date: string,
  wantedTime: string,
  guests: number,
  ourBookings: Booking[],
): string[] {
  const wanted = minutesOf(wantedTime);
  return timeSlots(date)
    .filter((t) => t !== wantedTime && findFreeTable(date, t, guests, ourBookings) !== null)
    .sort((a, b) => Math.abs(minutesOf(a) - wanted) - Math.abs(minutesOf(b) - wanted))
    .slice(0, 4)
    .sort((a, b) => minutesOf(a) - minutesOf(b));
}

// "SRK-" + 4 digits
export function makeConfirmationNumber(): string {
  return 'SRK-' + String(1000 + Math.floor(Math.random() * 9000));
}

// Message 8: createBooking(customer, table, date, time, guests, dishes).
// 9: the booking is created as "requested"; 10: its pre-order is added (only if there are dishes);
// 11: the pre-order is sent to the kitchen; 12: the booking is confirmed.
export function createBooking(
  customer: Customer,
  table: Table,
  date: string,
  time: string,
  guests: number,
  items: OrderItem[] = [],
): Booking {
  const booking: Booking = {
    id: String(Date.now()),
    confirmationNo: makeConfirmationNumber(),
    customer,
    tableNumber: table.number,
    date,
    time,
    guests,
    status: 'requested',
  };

  const dishes = items.filter((item) => item.quantity > 0);
  if (dishes.length > 0) {
    booking.preOrder = { items: dishes, createdAt: new Date().toISOString() };
    sendPreOrder(booking, cookingStartTime(time, booking.preOrder));
  }

  return confirm(booking);
}
