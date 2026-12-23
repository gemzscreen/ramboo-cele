// Larger eigenvalue of the matrix [a b; c d].
// Pure function. tr, trace;  det;  big, small, eigenvalues.
export function eigenLarger({ a, b, c, d }) {
  if (!([a, b, c, d].every(Number.isFinite) && (a - d) ** 2 + 4 * b * c >= 0)) throw new RangeError('inputs out of range');
  const tr = a + d; const det = a * d - b * c; const root = Math.sqrt(tr * tr - 4 * det); return { tr, det, root, big: (tr + root) / 2, small: (tr - root) / 2 };
}
