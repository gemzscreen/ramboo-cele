// Shear strength of a beam with stirrups that slope toward the support. f'c = 28 MPa, fyt = 275 MPa. NSCP 2015 Section 422.5.
//   b  width, d  effective depth, mm;  A  area of the legs of one stirrup, mm^2;  s  spacing along the beam, mm;  a  angle with the axis, degrees
// Pure function. Vc, concrete, Vs, stirrups, V, design strength, C, design strength of the concrete alone, kN;  u, spacing of upright stirrups of the same strength, mm.
export function slopedStirrups({ b, d, A, s, a }) {
  if (!([b, d, A, s, a].every((x) => Number.isFinite(x) && x > 0) && a >= 45 && a <= 90)) throw new RangeError('inputs out of range');
  const f = Math.sin((a * Math.PI) / 180) + Math.cos((a * Math.PI) / 180); const Vc = (0.17 * Math.sqrt(28) * b * d) / 1000; const Vs = (A * 275 * f * d) / (1000 * s); const lim = (0.66 * Math.sqrt(28) * b * d) / 1000; if (Vs > lim) throw new RangeError('section too small'); return { f, Vc, Vs, lim, C: 0.75 * Vc, V: 0.75 * (Vc + Vs), u: s / f };
}
