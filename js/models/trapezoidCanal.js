// Uniform flow in a trapezoidal canal by Manning's formula.
//   b  bottom, y  depth, m;  z  horizontal run of the sides for 1 vertical;  S  slope;  n  roughness;  g = 9.81
// Pure function. A, m^2;  P, wetted perimeter, R, hydraulic radius, T, surface width, m;  v, m/s;  Q, m^3/s;  Fr, Froude number.
export function trapezoidCanal({ b, y, z, S, n }) {
  if (!([b, y, z, S, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = (b + z * y) * y; const P = b + 2 * y * Math.hypot(1, z); const R = A / P; const T = b + 2 * z * y; const v = (R ** (2 / 3) * Math.sqrt(S)) / n; return { A, P, R, T, v, Q: A * v, Fr: v / Math.sqrt((9.81 * A) / T) };
}
