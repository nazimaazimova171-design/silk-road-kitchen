// The Kitchen of the sequence diagram (mock). A real app would send the pre-order to
// a screen in the kitchen; here we keep a list and write it to the console.

import { getMenuItem } from '@/data/menu';
import { Booking } from '@/models/types';

const received: { booking: Booking; startTime: string }[] = [];

// Message 11: sendPreOrder(preOrder, cookingStartTime) -> "accepted"
export function sendPreOrder(booking: Booking, startTime: string): 'accepted' {
  received.push({ booking, startTime });
  const dishes = (booking.preOrder?.items ?? [])
    .map((item) => `${item.quantity} × ${getMenuItem(item.menuItemId)?.name ?? item.menuItemId}`)
    .join(', ');
  console.log(
    `[Kitchen] ${booking.date} ${booking.time}, table ${booking.tableNumber}: ${dishes}. Start cooking at ${startTime}.`,
  );
  return 'accepted';
}
