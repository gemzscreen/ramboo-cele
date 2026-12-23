// Timber post, both ends held, by the column stability factor (0.3 and c = 0.8, visually graded sawn wood).
//   b, d  sides, b the smaller, mm;  L  m;  E  GPa;  Fc  allowable compression with no buckling, MPa
// Pure function. s, slenderness;  Fe, MPa;  Cp;  F, allowable stress, MPa;  P, kN.
export function woodColumn({ b, d, L, E, Fc }) {
  if (!([b, d, L, E, Fc].every((x) => Number.isFinite(x) && x > 0) && b <= d)) throw new RangeError('inputs out of range');
  const s = (1000 * L) / b; if (s > 50) throw new RangeError('too slender'); const Fe = (300 * E) / (s * s); const z = Fe / Fc; const m = (1 + z) / 1.6; const Cp = m - Math.sqrt(m * m - z / 0.8); return { s, Fe, Cp, F: Cp * Fc, P: (Cp * Fc * b * d) / 1000 };
}
