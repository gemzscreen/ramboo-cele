// Web-shear strength of a prestressed beam with a parabolic tendon (NSCP 2015, 422.5.8.3.2): Vcw = (0.29 sqrt(fc) + 0.3 fpc) bw dp + Vp, phi = 0.75.
//   P  effective prestress, kN;  A  area, mm^2;  L  span, x  section from the support, m;  a  sag of the tendon, bw, dp  mm;  fc  MPa
// Pure function. fpc, stress at the centroid, MPa;  Vp, vertical part of the prestress, V, design strength, kN.
export function webShear({ P, A, L, x, a, bw, dp, fc }) {
  if (!([P, A, L, x, a, bw, dp, fc].every((x) => Number.isFinite(x) && x > 0) && x < L / 2)) throw new RangeError('inputs out of range');
  const s = ((4 * a) / (1000 * L)) * (1 - (2 * x) / L); const Vp = P * Math.sin(Math.atan(s)); const fpc = (1000 * P) / A; const Vw = ((0.29 * Math.sqrt(fc) + 0.3 * fpc) * bw * dp) / 1000; return { s, fpc, Vp, Vw, V: 0.75 * (Vw + Vp) };
}
