// Square box column of welded plates, Fy = 248 MPa, E = 200 GPa. NSCP 2015 Section 505.3.
//   B  outer side, t  wall, mm;  L  effective length, m
// Pure function. A, mm^2;  r, radius of gyration, mm;  k, slenderness;  e, elastic stress, c, critical stress, MPa;  P, design strength, kN;  q, slenderness of a wall.
export function boxColumn({ B, t, L }) {
  if (!([B, t, L].every((x) => Number.isFinite(x) && x > 0) && 2 * t < B)) throw new RangeError('inputs out of range');
  const b = B - 2 * t; const A = B * B - b * b; const r = Math.sqrt((B * B + b * b) / 12); const k = (1000 * L) / r; const e = (Math.PI ** 2 * 200000) / (k * k); const c = 248 / e <= 2.25 ? 248 * 0.658 ** (248 / e) : 0.877 * e; return { b, A, r, k, e, c, P: (0.9 * c * A) / 1000, q: b / t };
}
