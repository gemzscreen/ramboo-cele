// Full-size joist tested to failure with two equal loads at the third points.
//   b, d  mm;  L  span, m;  P1  total load, kN, and y1  midspan deflection, mm, in the elastic range;  Pm  total load at failure, kN
// Pure function. R, modulus of rupture, MPa;  E, GPa;  tau, largest shear stress at failure, MPa.
export function joistTest({ b, d, L, P1, y1, Pm }) {
  if (!([b, d, L, P1, y1, Pm].every((x) => Number.isFinite(x) && x > 0) && P1 < Pm)) throw new RangeError('inputs out of range');
  const l = 1000 * L; return { M: (Pm * L) / 6, R: (1000 * Pm * l) / (b * d * d), E: (23 * P1 * l ** 3) / (108 * b * d ** 3 * y1), tau: (750 * Pm) / (b * d) };
}
