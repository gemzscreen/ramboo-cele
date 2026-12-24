// Barge that coasts against a drag that grows with the square of the speed.
//   m  mass, t;  k  drag, kN at 1 m/s;  v0, v1  speeds, m/s
// Pure function. x, distance, m;  t, time, s.
export function coastingBarge({ m, k, v0, v1 }) {
  if (!([m, k, v0, v1].every((x) => Number.isFinite(x) && x > 0) && v1 < v0)) throw new RangeError('inputs out of range');
  return { x: (m / k) * Math.log(v0 / v1), t: (m / k) * (1 / v1 - 1 / v0) };
}
