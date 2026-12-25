// Undrained triaxial test on a consolidated sample, pore pressure by the coefficients A and B.
//   s  rise of the cell pressure, u  rise of the pore pressure, t  cell pressure of the consolidation, q  deviator stress at failure, kPa;  A  coefficient at failure
// Pure function. B, coefficient B;  w, pore pressure at failure, e, effective minor principal stress, kPa.
export function skemptonPore({ s, u, t, q, A }) {
  if (!([s, u, t, q, A].every((x) => Number.isFinite(x) && x > 0) && u <= s)) throw new RangeError('inputs out of range');
  const B = u / s; const w = B * (s + A * q); return { B, w, e: t + s - w };
}
