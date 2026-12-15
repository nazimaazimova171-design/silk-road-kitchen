import { createContext, ReactNode, useContext, useState } from 'react';

import { Booking, Customer } from '@/models/types';

// Shared state of the app: the guest's bookings and their name and phone.

type BookingState = {
  bookings: Booking[];
  customer: Customer;
  addBooking: (booking: Booking) => void;
  setCustomer: (customer: Customer) => void;
};

const BookingContext = createContext<BookingState | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [customer, setCustomer] = useState<Customer>({ name: '', phone: '' });

  function addBooking(booking: Booking) {
    setBookings((old) => [...old, booking]);
  }

  return (
    <BookingContext.Provider value={{ bookings, customer, addBooking, setCustomer }}>
      {children}
    </BookingContext.Provider>
  );
}

// Use this in a screen: const { bookings, addBooking } = useBookings();
export function useBookings(): BookingState {
  const state = useContext(BookingContext);
  if (!state) {
    throw new Error('useBookings must be used inside <BookingProvider>');
  }
  return state;
}
