import { Table } from '@/models/types';
import { timeOf, weekday } from '@/utils/format';

// The tables of the restaurant (mock data, see specs/2026-12-15-book-a-table/requirements.md).
export const TABLES: Table[] = [
  { number: 1, seats: 2 },
  { number: 2, seats: 2 },
  { number: 3, seats: 4 },
  { number: 4, seats: 4 },
  { number: 5, seats: 4 },
  { number: 6, seats: 6 },
  { number: 7, seats: 4 },
  { number: 8, seats: 6 },
  { number: 9, seats: 6 },
  { number: 10, seats: 8 },
];

// A booking of another guest: only what we need to know if a table is busy.
export type BusySlot = {
  tableNumber: number;
  date: string;
  time: string;
};

// Mock bookings of other guests, so that busy evenings look busy.
// There is no server yet, so they are made up from the day of the week.
export function otherGuestsBookings(date: string): BusySlot[] {
  const day = weekday(date);
  const slots: BusySlot[] = [];

  if (day === 6) {
    // Saturday: every table is taken at 19:00 (busy from 17:30 to 20:30)
    for (const table of TABLES) {
      slots.push({ tableNumber: table.number, date, time: '19:00' });
    }
    // and the big tables also at lunch
    slots.push({ tableNumber: 10, date, time: timeOf(13 * 60) });
  } else if (day === 5) {
    // Friday: every table except table 7 is taken at 19:00
    for (const table of TABLES) {
      if (table.number === 7) continue;
      slots.push({ tableNumber: table.number, date, time: '19:00' });
    }
  } else {
    // Other days: a few lunch and dinner bookings
    slots.push({ tableNumber: 3, date, time: '13:00' });
    slots.push({ tableNumber: 6, date, time: '19:00' });
    slots.push({ tableNumber: 10, date, time: '19:30' });
  }
  return slots;
}
