import { getMenuItem } from '@/data/menu';
import { OrderItem, PreOrder } from '@/models/types';
import { minutesOf, timeOf, toDateTime } from '@/utils/format';

// Functions of OrderItem and PreOrder from the class diagram.

// Pre-orders close 2 hours before the booking (Malika's rule).
export const PRE_ORDER_DEADLINE_MINUTES = 120;

// OrderItem.subtotal() = quantity × price
export function subtotal(item: OrderItem): number {
  const menuItem = getMenuItem(item.menuItemId);
  return menuItem ? menuItem.price * item.quantity : 0;
}

// PreOrder.total() = sum of all subtotals
export function total(preOrder: PreOrder): number {
  return preOrder.items.reduce((sum, item) => sum + subtotal(item), 0);
}

// PreOrder.maxPrepTime() = cooking time of the slowest dish
export function maxPrepTime(preOrder: PreOrder): number {
  let max = 0;
  for (const item of preOrder.items) {
    const menuItem = getMenuItem(item.menuItemId);
    if (menuItem && menuItem.prepTime > max) max = menuItem.prepTime;
  }
  return max;
}

// PreOrder.cookingStartTime(): booking time − the slowest dish. "19:00" + plov (60) -> "18:00"
export function cookingStartTime(bookingTime: string, preOrder: PreOrder): string {
  return timeOf(minutesOf(bookingTime) - maxPrepTime(preOrder));
}

// Number of dishes: 1 plov + 2 salads = 3
export function itemCount(preOrder: PreOrder): number {
  return preOrder.items.reduce((sum, item) => sum + item.quantity, 0);
}

// Is the booking at least 2 hours away?
export function canPreOrder(date: string, time: string, now: Date = new Date()): boolean {
  const minutesLeft = (toDateTime(date, time).getTime() - now.getTime()) / 60000;
  return minutesLeft >= PRE_ORDER_DEADLINE_MINUTES;
}
