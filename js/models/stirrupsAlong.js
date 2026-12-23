// Vertical stirrups along a uniformly loaded beam, NSCP 2015 (normal-weight concrete, no axial load, φ = 0.75).
//   ln  clear span, m;  w  factored load, kN/m;  b, d  mm;  fc, fy  MPa;  Av  area of all legs, mm^2;  s  spacing, mm
// Pure function. Vu(x), kN, x in m from the face;  Vud, at d;  Vc, Vs, kN;  phiVn;  sStrength, sCode, sMin, sOk, mm;  small, true when the section is too small;  legs, stirrups across a 45 degree crack.
export function stirrupsAlong({ ln, w, b, d, fc, fy, Av, s }) {
  if (!([ln, w, b, d, fc, fy, Av, s].every((q) => Number.isFinite(q) && q > 0) && d / 1000 < ln / 2)) throw new RangeError('inputs out of range');
  const root = Math.sqrt(fc); const Vu = (x) => w * (ln / 2 - x); const Vud = Vu(d / 1000); const Vc = (0.17 * root * b * d) / 1000; const top = (0.66 * root * b * d) / 1000;
  const Vs = Math.min((Av * fy * d) / s / 1000, top); const need = Math.max(0, Vud / 0.75 - Vc); const small = need > top; const close = need > (0.33 * root * b * d) / 1000;
  const sStrength = need > 0 ? (Av * fy * d) / 1000 / need : Infinity; const sCode = close ? Math.min(d / 4, 300) : Math.min(d / 2, 600); const sMin = (Av * fy) / (b * Math.max(0.062 * root, 0.35));
  return { Vu, Vud, Vc, Vs, need, phiVc: 0.75 * Vc, phiVn: 0.75 * (Vc + Vs), sStrength, sCode, sMin, sOk: Math.min(sStrength, sCode, sMin), small, close, legs: d / s };
}
