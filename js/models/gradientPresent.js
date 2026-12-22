// Present worth of a yearly cost that starts at A and grows by G each year.
//   n  years   i  rate (%)
// Pure function. End-of-year payments.
export function gradientPresent({ A, G, n, i }) {
  if (![A, G, n, i].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const k = i / 100; const q = (1 + k) ** n;
  const pa = (q - 1) / (k * q); const pg = (pa - n / q) / k;
  return { pa, pg, fromA: A * pa, fromG: G * pg, P: A * pa + G * pg };
}
