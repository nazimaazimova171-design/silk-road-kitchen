import AsyncStorage from '@react-native-async-storage/async-storage';

import { Booking, Customer } from '@/models/types';

// Saves the guest's bookings and name/phone on the phone (see specs/2026-12-15-my-bookings).

const KEY = 'srk.state.v1';

export type SavedState = {
  bookings: Booking[];
  customer: Customer;
};

export async function loadState(): Promise<SavedState | null> {
  try {
    const json = await AsyncStorage.getItem(KEY);
    return json ? (JSON.parse(json) as SavedState) : null;
  } catch (error) {
    console.warn('Could not read saved bookings', error);
    return null;
  }
}

export async function saveState(state: SavedState): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(state));
  } catch (error) {
    console.warn('Could not save bookings', error);
  }
}
