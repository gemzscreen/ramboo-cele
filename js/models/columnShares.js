// Stiff floor on three equal columns with fixed ends: two long ones and a short one.
//   H, h  heights, m;  F  level force, kN;  B  bending stiffness EI of a column, kN m^2
// Pure function. V, shear in the short column, U, in a long one, kN;  d, sideways movement, mm;  M, end moment of the short column, N, of a long one, kN m.
export function columnShares({ H, h, F, B }) {
  if (!([H, h, F, B].every((x) => Number.isFinite(x) && x > 0) && h < H)) throw new RangeError('inputs out of range');
  const q = (H / h) ** 3; const U = F / (2 + q); const V = q * U; return { q, U, V, d: (1000 * U * H ** 3) / (12 * B), M: (V * h) / 2, N: (U * H) / 2 };
}
