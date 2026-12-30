// Rubber pad below the end of a bridge girder that is held at its other end.
//   L  length, m;  T  rise of temperature, deg C;  a, b  sides of the pad, t  thickness, mm;  G  shear modulus, MPa;  F  force that the pier may get, kN
// Steel: 11.7 x 10^-6 per deg C. Pure function. e, movement, mm;  H, force on the pier, kN;  k, thickness for the force F, mm.
export function rubberPad({ L, T, a, b, t, G, F }) {
  if (!([L, T, a, b, t, G, F].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const e = 11.7e-3 * L * T; const H = (G * a * b * e) / t / 1000; return { e, H, k: (t * H) / F };
}
