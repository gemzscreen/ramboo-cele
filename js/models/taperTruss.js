// Truss of six equal panels with equal loads at its five lower joints; diagonals run down toward the middle.
//   P  load at a joint, kN;  p  panel, m;  h1, h2  posts over L1 and L2, m
// Pure function. B, bottom chord L1L2, T, top chord U1U2 (compression), D, diagonal U1L2 (tension), kN;  c, d, lengths of U1U2 and U1L2, m.
export function taperTruss({ P, p, h1, h2 }) {
  if (!([P, p, h1, h2].every((x) => Number.isFinite(x) && x > 0) && h2 >= h1)) throw new RangeError('inputs out of range');
  const c = Math.hypot(p, h2 - h1); const d = Math.hypot(p, h1); const B = (2.5 * P * p) / h1; const H = (4 * P * p) / h2; return { c, d, B, H, T: (H * c) / p, X: H - B, D: ((H - B) * d) / p };
}
