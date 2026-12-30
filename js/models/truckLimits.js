// Truck trips for excavated soil when both the space and the payload are limited.
//   V  soil in the ground, m^3;  d  its density in the ground, t/m^3;  s  swell, percent;  B  heaped body, m^3;  P  payload, t
// Pure function. v, trips by space, w, trips by mass, N, the larger, n, the same as a whole number.
export function truckLimits({ V, d, s, B, P }) {
  if (!([V, d, s, B, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const v = (V * (1 + s / 100)) / B; const w = (V * d) / P; const N = Math.max(v, w); return { v, w, N, n: Math.ceil(N - 1e-9), loose: d / (1 + s / 100) };
}
