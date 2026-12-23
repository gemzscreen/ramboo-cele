// Prestressed rectangular beam on a simple span, its tendon straight to two bends and level between them.
//   L  span, a  from each support to the bend, m;  P  prestress, kN;  e  below the centroid between the bends, mm;  w  whole load, kN/m;  b, h  mm
// Pure function. U, push at each bend, kN;  V, shear in the concrete at the support, kN;  M, net moment at midspan, kN.m;  top, compression at the top there, MPa.
export function doubleHarped({ L, a, P, e, w, b, h }) {
  if (!([L, a, P, e, w, b, h].every((x) => Number.isFinite(x) && x > 0) && 2 * a < L)) throw new RangeError('inputs out of range');
  const U = (P * e) / 1000 / a; const M = (w * L * L) / 8 - (P * e) / 1000; const fa = (1000 * P) / (b * h); const fb = (6e6 * M) / (b * h * h); return { U, V: (w * L) / 2 - U, M, fa, fb, top: fa + fb };
}
