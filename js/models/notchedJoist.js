// Timber joist notched on its bottom face at the supports. Safe reaction (2/3) Fv b d1 (d1/d)^2, with d1 the depth left.
//   b, d, n  width, depth, notch, mm;  Fv  MPa;  L  span, m;  w  uniform load for the second question, kN/m
// Pure function. d1, mm;  R, kN;  wn, safe uniform load with this notch, kN/m;  dn, depth that must stay under w, deep, deepest notch, mm.
export function notchedJoist({ b, d, n, Fv, L, w }) {
  if (!([b, d, n, Fv, L, w].every((x) => Number.isFinite(x) && x > 0) && n < d)) throw new RangeError('inputs out of range');
  const d1 = d - n; const R = (2 * Fv * b * d1 ** 3) / (3000 * d * d); const dn = Math.cbrt((750 * w * L * d * d) / (Fv * b)); if (!(dn < d)) throw new RangeError('too much load'); return { d1, R, wn: (2 * R) / L, dn, deep: d - dn };
}
