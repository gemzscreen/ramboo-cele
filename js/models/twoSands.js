// Active push of two layers of dry sand on a smooth vertical wall (Rankine).
//   H1, H2  m;  g1, g2  kN/m^3;  q1, q2  degrees, upper and lower layer
// Pure function. p1, p2, pressure just above and just below the boundary, p3, at the base, kPa;  P  kN per m;  x, height of the push above the base, m.
export function twoSands({ H1, H2, g1, g2, q1, q2 }) {
  if (!([H1, H2, g1, g2, q1, q2].every((x) => Number.isFinite(x) && x > 0) && q1 < 60 && q2 < 60)) throw new RangeError('inputs out of range');
  const K = (q) => Math.tan(((45 - q / 2) * Math.PI) / 180) ** 2; const K1 = K(q1); const K2 = K(q2); const s = g1 * H1; const p1 = K1 * s; const p2 = K2 * s; const p3 = K2 * (s + g2 * H2); const A = (p1 * H1) / 2; const B = p2 * H2; const C = ((p3 - p2) * H2) / 2; const P = A + B + C;
  return { K1, K2, s, p1, p2, p3, A, B, C, P, x: (A * (H2 + H1 / 3) + (B * H2) / 2 + (C * H2) / 3) / P };
}
