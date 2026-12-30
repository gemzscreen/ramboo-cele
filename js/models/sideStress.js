// Level stress in a sand before and after its top layer is dug away. K0 = (1 - sin f) OCR^(sin f).
//   w  depth of the water table, z  depth of the point, e  depth dug away, m;  g, s  unit weights above and below the water table, kN/m^3;  f  friction angle, degrees
// Pure function. v0, v1, effective vertical stress before and after, h0, total level stress before, h1, effective level stress after, kPa;  O, overconsolidation ratio.
export function sideStress({ w, z, e, g, s, f }) {
  if (!([w, z, e, g, s, f].every((x) => Number.isFinite(x) && x > 0) && e <= w && w < z && f < 90)) throw new RangeError('inputs out of range');
  const k = Math.sin((f * Math.PI) / 180); const u = 9.81 * (z - w); const v0 = g * w + (s - 9.81) * (z - w); const v1 = v0 - g * e; if (!(v1 > 0)) throw new RangeError('nothing left'); const K = 1 - k; const O = v0 / v1; const K1 = K * O ** k; return { k, u, v0, v1, K, K1, O, h0: K * v0 + u, h1: K1 * v1 };
}
