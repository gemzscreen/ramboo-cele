// Truss of six equal panels, a load at each of the five inner lower joints, crossed diagonals in the inner panels. Panel 2.
//   p  panel, h  height, m;  P  load at a joint, kN
// Pure function. V, shear in panel 2, T, diagonal when only the pulled one works, U, upper chord then, B, lower chord then, C, both chords when both diagonals share the shear equally, kN;  l, length of a diagonal, m.
export function crossPanel({ p, h, P }) {
  if (!([p, h, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const l = Math.hypot(p, h); const V = 1.5 * P; return { l, V, T: (V * l) / h, U: (4 * P * p) / h, B: (2.5 * P * p) / h, C: (3.25 * P * p) / h };
}
