// Uniform flow in a concrete-lined trapezoidal channel, Manning n = 0.015.
//   b  bottom, m;  y  depth, m;  z  side slope, horizontal to one vertical;  S  bed slope, m per km
// Pure function. A, P, Rh, T (top width), V, Q, Fr;  least, the wetted perimeter of the best shape with this area and side slope, m.
export function trapezoidFlow({ b, y, z, S }) {
  if (!([b, y, S].every((x) => Number.isFinite(x) && x > 0) && z >= 0)) throw new RangeError('inputs out of range');
  const k = Math.sqrt(1 + z * z); const A = (b + z * y) * y; const P = b + 2 * y * k; const Rh = A / P; const V = (Rh ** (2 / 3) * Math.sqrt(S / 1000)) / 0.015; const T = b + 2 * z * y;
  return { A, P, Rh, T, V, Q: A * V, Fr: V / Math.sqrt((9.81 * A) / T), least: 2 * Math.sqrt(A * (2 * k - z)) };
}
