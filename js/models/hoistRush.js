// Site hoist that brings all workers up in the morning. The hoist waits at the bottom at the start.
//   N  workers, n  places;  H  height, m;  s  speed, m/min;  a  loading and unloading for each trip, min
// Pure function. k, trips up, o, minutes of travel one way, T, minutes until the last worker is up.
export function hoistRush({ N, n, H, s, a }) {
  if (!([N, n, H, s, a].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k = Math.ceil(N / n - 1e-9); const o = H / s; return { k, o, T: k * (o + a) + (k - 1) * o };
}
