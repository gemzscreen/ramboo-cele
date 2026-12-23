// Settlement with time of a clay layer between two sand layers.
//   H  thickness, m;  cv  m^2 a year;  Sc  final settlement, mm;  t  years;  s  a settlement to wait for, mm
// Pure function. Tv, U (percent), St  at the time t, mm;  t90, ts  years. Only for U up to 60% at t and at s.
export function claySettleTime({ H, cv, Sc, t, s }) {
  if (!([H, cv, Sc, t, s].every((x) => Number.isFinite(x) && x > 0) && s <= 0.6 * Sc)) throw new RangeError('inputs out of range');
  const d = H / 2; const Tv = (cv * t) / (d * d); const U = Math.sqrt((4 * Tv) / Math.PI); if (U > 0.6) throw new RangeError('more than 60% consolidated'); const u = s / Sc; const Ts = (Math.PI * u * u) / 4; return { d, Tv, U: 100 * U, St: Sc * U, t90: (0.848 * d * d) / cv, Ts, ts: (Ts * d * d) / cv };
}
