import { Booking } from '@/models/types';

// Booking.confirm() and Booking.cancel() from the class diagram.
// They return a new object instead of changing the old one (React state likes that).

export function confirm(booking: Booking): Booking {
  return { ...booking, status: 'confirmed' };
}

export function cancel(booking: Booking): Booking {
  return { ...booking, status: 'cancelled' };
}
