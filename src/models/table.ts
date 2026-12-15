import { BusySlot } from '@/data/tables';
import { Table } from '@/models/types';
import { minutesOf } from '@/utils/format';

// One visit takes 2 hours.
export const VISIT_MINUTES = 120;

// Table.fits(guests) from the class diagram
export function fits(table: Table, guests: number): boolean {
  return table.seats >= guests;
}

// Table.isFree(date, time) from the class diagram.
// The table is busy if another booking on that day starts less than 2 hours before or after.
export function isFree(table: Table, date: string, time: string, bookings: BusySlot[]): boolean {
  const start = minutesOf(time);
  return !bookings.some(
    (b) =>
      b.tableNumber === table.number &&
      b.date === date &&
      Math.abs(minutesOf(b.time) - start) < VISIT_MINUTES,
  );
}
