// Spring that serves a village up to the day of largest use.
//   Q  steady yield, L/s;  q  mean use, liters a person a day;  km  largest day over mean day;  P0  people now;  r  growth, percent a year;  kp  use in the busy hours over the mean of that day;  th  busy hours in a row
// Pure function. N, people the spring can serve;  n, years until then;  S, storage for the busy hours at that time, m^3.
export function springSource({ Q, q, km, P0, r, kp, th }) {
  if (!([Q, q, km, P0, r, th].every((x) => Number.isFinite(x) && x > 0) && kp > 1)) throw new RangeError('inputs out of range');
  const N = (86400 * Q) / (km * q); if (!(N > P0)) throw new RangeError('too many people already'); return { N, n: Math.log(N / P0) / Math.log(1 + r / 100), S: (kp - 1) * Q * 3.6 * th };
}
