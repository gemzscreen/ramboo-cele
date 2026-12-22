// Peak runoff by the rational method for two surfaces.
//   A1, c1 and A2, c2  areas (ha) and runoff coefficients   i  rainfall intensity (mm/h)
// Pure function. Q = sum(cA) i / 360, m3/s.
export function roadRunoff({ A1, c1, A2, c2, i }) {
  if (![A1, c1, A2, c2, i].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const ca = A1 * c1 + A2 * c2;
  return { ca, c: ca / (A1 + A2), Q: (ca * i) / 360 };
}
