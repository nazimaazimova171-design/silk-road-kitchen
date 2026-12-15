// Small helpers for prices, dates and times.
// Dates are strings "YYYY-MM-DD" and times are strings "HH:MM" (see tech-stack.md).

// 65000 -> "65 000 UZS"
export function formatPrice(sum: number): string {
  const digits = String(Math.round(sum));
  let result = '';
  for (let i = 0; i < digits.length; i++) {
    const fromEnd = digits.length - i;
    result += digits[i];
    if (fromEnd > 1 && (fromEnd - 1) % 3 === 0) {
      result += ' ';
    }
  }
  return result + ' UZS';
}

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function pad(n: number): string {
  return n < 10 ? '0' + n : String(n);
}

// Date object (local time) -> "2026-12-18"
export function toISODate(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayISO(): string {
  return toISODate(new Date());
}

// "2026-12-18" + "19:00" -> Date (local time)
export function toDateTime(date: string, time: string): Date {
  const [y, m, d] = date.split('-').map(Number);
  const [h, min] = time.split(':').map(Number);
  return new Date(y, m - 1, d, h, min);
}

export function addDays(date: string, days: number): string {
  const d = toDateTime(date, '12:00');
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

// 0 = Sunday … 5 = Friday, 6 = Saturday
export function weekday(date: string): number {
  return toDateTime(date, '12:00').getDay();
}

// "19:00" -> 1140 minutes after midnight
export function minutesOf(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

// 1140 -> "19:00"
export function timeOf(minutes: number): string {
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

// Today and the next 13 days.
export function bookableDates(): string[] {
  const today = todayISO();
  const dates: string[] = [];
  for (let i = 0; i < 14; i++) {
    dates.push(addDays(today, i));
  }
  return dates;
}

// Every 30 minutes from 11:00 to 21:00. For today only times at least 30 minutes from now.
export function timeSlots(date: string, now: Date = new Date()): string[] {
  const slots: string[] = [];
  for (let m = 11 * 60; m <= 21 * 60; m += 30) {
    const time = timeOf(m);
    if (toDateTime(date, time).getTime() - now.getTime() >= 30 * 60 * 1000) {
      slots.push(time);
    }
  }
  return slots;
}

// "2026-12-18" -> "Friday, 18 December"
export function formatDateLong(date: string): string {
  const d = toDateTime(date, '12:00');
  return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

// "2026-12-18" -> "Fri 18 Dec"
export function formatDateShort(date: string): string {
  const d = toDateTime(date, '12:00');
  return `${DAYS[d.getDay()].slice(0, 3)} ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`;
}

// Two lines for a date chip: "Today" / "15 Dec", "Fri" / "18 Dec"
export function dayChipLabels(date: string): { top: string; bottom: string } {
  const d = toDateTime(date, '12:00');
  const today = todayISO();
  let top = DAYS[d.getDay()].slice(0, 3);
  if (date === today) top = 'Today';
  if (date === addDays(today, 1)) top = 'Tomorrow';
  return { top, bottom: `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}` };
}

// Keeps only digits: "+998 90 123-45-67" -> "998901234567"
export function digitsOnly(text: string): string {
  return text.replace(/\D/g, '');
}
