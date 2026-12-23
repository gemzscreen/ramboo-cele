// Impulse wheel: a jet that turns back on moving buckets without friction; the whole jet meets the wheel.
//   H  head at the nozzle, m;  c  coefficient of velocity;  d  jet, mm;  u  speed of the buckets, m/s;  a  angle through which the water turns, degrees
// Pure function. V, m/s;  Q, m^3/s;  F, kN;  P, kW;  eff, percent of the power of the jet.
export function bucketWheel({ H, c, d, u, a }) {
  if (!([H, c, d, u, a].every((x) => Number.isFinite(x) && x > 0) && c <= 1 && a <= 180)) throw new RangeError('inputs out of range');
  const V = c * Math.sqrt(19.62 * H); if (V <= u) throw new RangeError('the jet does not catch the buckets'); const Q = (Math.PI * (d / 1000) ** 2 * V) / 4; const t = 1 - Math.cos((a * Math.PI) / 180); const F = Q * (V - u) * t; return { V, Q, F, P: F * u, jet: (Q * V * V) / 2, eff: (200 * (V - u) * t * u) / (V * V) };
}
