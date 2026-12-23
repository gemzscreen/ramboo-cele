// Two carts on one level track that meet head on or one behind the other.
//   m1, m2  masses, kg;  v1, v2  speeds to the right, m/s;  e  coefficient of restitution
// Pure function. meet, whether they touch at all;  u1, u2, speeds after, u, speed of the center of mass, m/s;  before, after, lost, energies of motion, J;  J, impulse, N.s.
export function twoCarts({ m1, m2, v1, v2, e }) {
  if (!([m1, m2].every((x) => Number.isFinite(x) && x > 0) && [v1, v2, e].every(Number.isFinite) && e >= 0 && e <= 1)) throw new RangeError('inputs out of range');
  const u = (m1 * v1 + m2 * v2) / (m1 + m2); const meet = v1 > v2; const J = meet ? ((1 + e) * m1 * m2 * (v1 - v2)) / (m1 + m2) : 0; const u1 = v1 - J / m1; const u2 = v2 + J / m2; const energy = (a, b) => (m1 * a * a + m2 * b * b) / 2; const before = energy(v1, v2); const after = energy(u1, u2); return { meet, u, u1, u2, J, before, after, lost: Math.max(0, before - after) };
}
