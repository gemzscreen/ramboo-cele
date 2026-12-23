// Simple beam with two-leg 10 mm stirrups at one spacing, fyt = 275 MPa, normal-weight concrete, uniform load.
//   b, d  web and effective depth, mm;  s  spacing, mm;  Ln  clear span, m;  fc  MPa
// Pure function. Vc, Vs, kN;  phiVn, kN;  wu, factored load when Vu at d from the face equals phiVn, kN/m;  x, from the face to Vu = 0.5 phi Vc under that load, m.
export function stirrupStrength({ b, d, s, Ln, fc }) {
  if (!([b, d, s, Ln, fc].every((x) => Number.isFinite(x) && x > 0) && s <= d / 2 && Ln > d / 250)) throw new RangeError('inputs out of range');
  const bd = (b * d) / 1000; const Vc = 0.17 * Math.sqrt(fc) * bd; const Av = 50 * Math.PI; const Vs = (Av * 275 * d) / s / 1000; if (Vs > 0.33 * Math.sqrt(fc) * bd || Av * 275 < Math.max(0.35, 0.062 * Math.sqrt(fc)) * b * s) throw new RangeError('outside the limits for stirrups');
  const phiVn = 0.75 * (Vc + Vs); const wu = phiVn / (Ln / 2 - d / 1000); return { Vc, Vs, phiVn, wu, x: Ln / 2 - (0.375 * Vc) / wu };
}
