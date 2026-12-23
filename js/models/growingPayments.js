// Present worth of yearly payments that grow by a fixed percentage.
//   A  first payment, end of year 1, pesos;  g  growth, i  interest, percent;  n  years
// Pure function. P, present worth;  last, payment in year n.
export function growingPayments({ A, g, i, n }) {
  if (!([A, i].every((x) => Number.isFinite(x) && x > 0) && n >= 1 && g >= 0 && g !== i)) throw new RangeError('inputs out of range');
  const k = (1 + g / 100) / (1 + i / 100); return { P: (A * (1 - k ** n)) / ((i - g) / 100), last: A * (1 + g / 100) ** (n - 1) };
}
