// Upright trapezoidal plate with its longer side in the water surface.
//   a  width at the surface, b  at the bottom, h  depth, m
// Pure function. F, water force, kN;  z, its depth, m;  B, force on a support along the bottom edge when the top edge is held too, kN.
export function trapezoidBulkhead({ a, b, h }) {
  if (!([a, b, h].every((x) => Number.isFinite(x) && x > 0) && b <= a)) throw new RangeError('inputs out of range');
  const F = (9.81 * h * h * (a + 2 * b)) / 6; const z = (h * (a + 3 * b)) / (2 * (a + 2 * b)); return { A: ((a + b) * h) / 2, c: (h * (a + 2 * b)) / (3 * (a + b)), F, z, B: (F * z) / h };
}
