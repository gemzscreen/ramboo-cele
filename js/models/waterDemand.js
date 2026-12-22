// Geometric population growth from two counts ten years apart, then demand and storage.
//   P1, P2  counts at year 0 and year 10   n  years after the second count
//   q  use per person (L/day)   kd  maximum-day factor   s  storage, percent of maximum-day demand
// Pure function.
export function waterDemand({ P1, P2, n, q, kd, s }) {
  if (![P1, P2, n, q, kd, s].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const ratio = P2 / P1; const rate = ratio ** 0.1 - 1;
  const P = P2 * (1 + rate) ** n;
  const avg = (P * q) / 1000; const maxDay = kd * avg;
  return { ratio, rate, P, avg, maxDay, storage: (s / 100) * maxDay, linear: P2 + ((P2 - P1) * n) / 10 };
}
