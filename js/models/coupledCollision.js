// Moving wagon hits one at rest and couples with it.
//   m1, m2  masses, kg (m1 moves);  v1  speed, m/s
// Pure function. v, common speed, m/s;  lost, kinetic energy lost, kJ.
export function coupledCollision({ m1, m2, v1 }) {
  if (!([m1, m2, v1].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const v = (m1 * v1) / (m1 + m2); const before = (m1 * v1 * v1) / 2000; const after = ((m1 + m2) * v * v) / 2000; return { v, before, after, lost: before - after };
}
