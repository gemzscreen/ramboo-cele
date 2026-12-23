// Head-on impact of two carts on a level track, the second at rest.
//   m1, m2  kg;  v1  speed of the first, m/s;  e  coefficient of restitution
// Pure function. a, b, velocities after the impact, forward positive;  lost, energy, J.
export function cartBounce({ m1, m2, v1, e }) {
  if (!([m1, m2, v1].every((x) => Number.isFinite(x) && x > 0) && e >= 0 && e <= 1)) throw new RangeError('inputs out of range');
  const b = (m1 * v1 * (1 + e)) / (m1 + m2); const a = b - e * v1; return { a, b, lost: (m1 * v1 * v1) / 2 - (m1 * a * a) / 2 - (m2 * b * b) / 2 };
}
