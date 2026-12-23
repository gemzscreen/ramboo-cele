// Total of a rate that rises and then dies away: A t e^(-kt), from 0 to T (integration by parts).
//   A  kg/h^2;  k  per hour;  T  hours
// Pure function. total, kg;  all, the limit for a very long time, kg;  e, e^(-kT).
export function risingDecay({ A, k, T }) {
  if (!([A, k, T].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const e = Math.exp(-k * T); return { e, all: A / (k * k), total: (A * (1 - (1 + k * T) * e)) / (k * k) };
}
