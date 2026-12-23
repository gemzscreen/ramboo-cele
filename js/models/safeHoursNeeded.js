// Hours without a lost-time injury that bring the frequency rate down to a target (rate per 1,000,000 hours).
//   n  injuries so far;  H  hours so far, thousands;  F  target rate;  w  workers;  d  hours a day
// Pure function. now, rate now;  T, total hours, thousands;  more, hours still needed, thousands;  x, days;  days, whole days.
export function safeHoursNeeded({ n, H, F, w, d }) {
  if (!([n, H, F, w, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const now = (1000 * n) / H; const T = (1000 * n) / F; if (!(T > H)) throw new RangeError('the target is met already'); const more = T - H; const x = (1000 * more) / (w * d); return { now, T, more, x, days: Math.ceil(x - 1e-9) };
}
