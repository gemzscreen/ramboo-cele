// Steady movement of an undamped machine on springs under a force F sin(wt), slower than its natural frequency.
//   m  kg;  k  kN/m;  F  N;  w  rad/s
// Pure function. wn, rad/s;  st, deflection under the steady force F, mm;  X, amplitude, mm.
export function forcedSteady({ m, k, F, w }) {
  if (!([m, k, F, w].every((x) => Number.isFinite(x) && x > 0) && w * w < (1000 * k) / m)) throw new RangeError('inputs out of range');
  const wn = Math.sqrt((1000 * k) / m); const st = F / k; return { wn, st, X: F / (k - (m * w * w) / 1000) };
}
