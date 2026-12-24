// Shortest time between two trains that stop at the same platform.
//   L  length of a train, m;  a, d  speeding up and braking, m/s^2;  V  speed of arriving trains, km/h;  w  stop, m  safety margin, s
// Pure function. tl, time to clear the platform, tb, braking time, h, time between trains, s;  N, trains per hour.
export function trainGap({ L, a, d, V, w, m }) {
  if (!([L, a, d, V, w, m].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const tl = Math.sqrt((2 * L) / a); const tb = V / 3.6 / d; const h = w + tl + m + tb; return { tl, tb, h, N: 3600 / h };
}
