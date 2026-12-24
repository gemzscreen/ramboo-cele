// Laminated (leaf) spring on two ends with a load in the middle, treated as a beam of uniform strength. E = 200 GPa.
//   L  span, b  width, t  thickness of a leaf, mm;  n  leaves;  P  load, kN
// Pure function. s, bending stress, MPa;  y, deflection, mm;  R, radius to which the leaves must be curved to be flat under the load, m.
export function leafSpring({ L, b, t, n, P }) {
  if (!([L, b, t, n, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const M = (P * L) / 4; const S = (n * b * t * t) / 6; const I = (n * b * t ** 3) / 12; const s = (1000 * M) / S; return { M, S, I, s, y: (1000 * M * L * L) / (8 * 200000 * I), R: (200000 * t) / (2 * s) / 1000 };
}
