// Uniform flow in a rectangular channel (Manning, SI units).
//   b  width (m)   y  depth (m)   S  bed slope in metres per 1000 m   n  roughness coefficient
// Pure function.
export function rectChannel({ b, y, S, n }) {
  if (![b, y, S, n].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid channel input');
  const A = b * y; const P = b + 2 * y; const R = A / P;
  const V = (R ** (2 / 3) * Math.sqrt(S / 1000)) / n; const Q = A * V; const q = Q / b;
  return { A, P, R, V, Q, q, yc: Math.cbrt((q * q) / 9.81), Fr: V / Math.sqrt(9.81 * y) };
}
