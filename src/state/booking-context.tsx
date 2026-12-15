import { createContext, ReactNode, useContext, useState } from 'react';

import { Booking, Customer, OrderItem, Table } from '@/models/types';

// Shared state of the app:
// - bookings: the guest's bookings
// - customer: the guest's name and phone
// - draft: the booking the guest is making now (before "Confirm booking"), with its dishes

export type Draft = {
  date: string;
  time: string;
  guests: number;
  table: Table;
  customer: Customer;
  items: OrderItem[];
};

type BookingState = {
  bookings: Booking[];
  customer: Customer;
  draft: Draft | null;
  addBooking: (booking: Booking) => void;
  setCustomer: (customer: Customer) => void;
  startDraft: (draft: Omit<Draft, 'items'>) => void;
  setQuantity: (menuItemId: string, quantity: number) => void;
  clearDraft: () => void;
};

const BookingContext = createContext<BookingState | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [customer, setCustomer] = useState<Customer>({ name: '', phone: '' });
  const [draft, setDraft] = useState<Draft | null>(null);

  function addBooking(booking: Booking) {
    setBookings((old) => [...old, booking]);
  }

  // Keeps the dishes already chosen, so the guest can go back and change the time.
  function startDraft(newDraft: Omit<Draft, 'items'>) {
    setDraft((old) => ({ ...newDraft, items: old ? old.items : [] }));
  }

  function setQuantity(menuItemId: string, quantity: number) {
    setDraft((old) => {
      if (!old) return old;
      const exists = old.items.some((item) => item.menuItemId === menuItemId);
      let items = exists
        ? old.items.map((item) => (item.menuItemId === menuItemId ? { menuItemId, quantity } : item))
        : [...old.items, { menuItemId, quantity }];
      items = items.filter((item) => item.quantity > 0);
      return { ...old, items };
    });
  }

  function clearDraft() {
    setDraft(null);
  }

  return (
    <BookingContext.Provider
      value={{
        bookings,
        customer,
        draft,
        addBooking,
        setCustomer,
        startDraft,
        setQuantity,
        clearDraft,
      }}>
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

// How many of this dish are in the draft pre-order
export function quantityIn(draft: Draft | null, menuItemId: string): number {
  return draft?.items.find((item) => item.menuItemId === menuItemId)?.quantity ?? 0;
}
