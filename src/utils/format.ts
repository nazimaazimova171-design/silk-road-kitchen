// Small helpers for prices. Dates and times are added in phase 3.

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
