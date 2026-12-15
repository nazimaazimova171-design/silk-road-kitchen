import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { cancel } from '@/models/booking';
import { Booking, Customer, OrderItem, Table } from '@/models/types';
import { loadState, saveState } from '@/state/storage';

// Shared state of the app:
// - bookings: the guest's bookings
// - customer: the guest's name and phone
// - draft: the booking the guest is making now (before "Confirm booking"), with its dishes
// Bookings and customer are saved on the phone (src/state/storage.ts).

export type Draft = {
  date: string;
  time: string;
  guests: number;
  table: Table;
  customer: Customer;
  items: OrderItem[];
};

type BookingState = {
  loaded: boolean; // true when the saved bookings have been read
  bookings: Booking[];
  customer: Customer;
  draft: Draft | null;
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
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
  const [loaded, setLoaded] = useState(false);

  // Read the saved bookings once, when the app starts.
  useEffect(() => {
    loadState().then((saved) => {
      if (saved) {
        setBookings(saved.bookings);
        setCustomer(saved.customer);
      }
      setLoaded(true);
    });
  }, []);

  // Save after every change (but not before the saved data was read).
  useEffect(() => {
    if (loaded) {
      saveState({ bookings, customer });
    }
  }, [loaded, bookings, customer]);

  function addBooking(booking: Booking) {
    setBookings((old) => [...old, booking]);
  }

  function cancelBooking(id: string) {
    setBookings((old) => old.map((b) => (b.id === id ? cancel(b) : b)));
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
        loaded,
        bookings,
        customer,
        draft,
        addBooking,
        cancelBooking,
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
