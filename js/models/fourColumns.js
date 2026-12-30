// Four equal column loads at the corners of a square, Boussinesq.
//   a  side of the square, z  depth, m;  P  one load, kN
// Pure function. o, stress below a column from its own load, A, from all four, below a column, M, from all four, below the center, kPa.
export function fourColumns({ a, P, z }) {
  if (!([a, P, z].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = (r) => (3 * P) / (2 * Math.PI * z * z * (1 + (r / z) ** 2) ** 2.5); const o = q(0); const s = q(a); const d = q(a * Math.SQRT2); return { o, s, d, A: o + 2 * s + d, M: 4 * q(a / Math.SQRT2) };
}
