// Runway length corrected in turn for elevation, temperature and slope.
//   L0  basic length, h  elevation, m;  T  reference temperature, degrees C;  S  effective slope, %
// 7% for each 300 m; 1% for each degree above the standard temperature 15 - 0.0065h; 10% for each 1% of slope.
// Pure function. L1, L2, L3, lengths after each step, m;  Ts, standard temperature, degrees C.
export function runwayLength({ L0, h, T, S }) {
  if (!([L0, h, T, S].every((x) => Number.isFinite(x) && x > 0) && T > 15 - 0.0065 * h)) throw new RangeError('inputs out of range');
  const Ts = 15 - 0.0065 * h; const L1 = L0 * (1 + (0.07 * h) / 300); const L2 = L1 * (1 + 0.01 * (T - Ts)); return { Ts, L1, L2, L3: L2 * (1 + 0.1 * S) };
}
