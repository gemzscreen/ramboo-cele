// Level pipe that widens suddenly (Borda).
//   a, b  diameters before and after, mm;  Q  flow, L/s;  p  pressure before, kPa
// Pure function. V, v, speeds, m/s;  h, head lost, m;  P, pressure after, kPa;  N, power lost, kW.
export function suddenWide({ a, b, Q, p }) {
  if (!([a, b, Q, p].every((x) => Number.isFinite(x) && x > 0) && a < b)) throw new RangeError('inputs out of range');
  const V = Q / 1000 / ((Math.PI * (a / 1000) ** 2) / 4); const v = V * (a / b) ** 2; const h = (V - v) ** 2 / 19.62; return { V, v, h, P: p + (V * V - v * v) / 2 - 9.81 * h, N: (9.81 * Q * h) / 1000 };
}
