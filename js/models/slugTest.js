// Falling water level in a standpipe with a long filter in the ground (Hvorslev).
//   d  standpipe, D  hole, mm;  L  filter, m;  h0  first height of the water above the rest level, h  height after t, cm;  t  min
// Pure function. T, basic time lag, min;  k, 10^-6 m/s;  t9, time until one tenth of h0 is left, min.
export function slugTest({ d, D, L, h0, h, t }) {
  if (!([d, D, L, h0, h, t].every((x) => Number.isFinite(x) && x > 0) && h < h0 && 2000 * L > 8 * D)) throw new RangeError('inputs out of range');
  const T = t / Math.log(h0 / h); const r = d / 2000; const lg = Math.log((2000 * L) / D); return { T, lg, k: (1e6 * r * r * lg) / (2 * L * 60 * T), t9: T * Math.LN10 };
}
