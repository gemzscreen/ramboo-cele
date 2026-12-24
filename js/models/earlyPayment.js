// Yearly rate hidden in a discount for early payment.
//   d  discount, %;  n1  last day for the discount;  n2  last day for the full price
// Pure function. r, interest for the days gained, %;  k, such periods in a year;  e, effective yearly rate, s, simple yearly rate, %.
export function earlyPayment({ d, n1, n2 }) {
  if (!([d, n1, n2].every((x) => Number.isFinite(x) && x > 0) && d < 100 && n2 > n1)) throw new RangeError('inputs out of range');
  const r = (100 * d) / (100 - d); const k = 365 / (n2 - n1); return { r, k, e: 100 * ((1 + r / 100) ** k - 1), s: r * k };
}
