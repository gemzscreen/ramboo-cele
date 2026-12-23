// Tensile tests of concrete: beam with third-point loading, and splitting of a cylinder.
//   b, d  beam width and depth, mm;  L  span, mm;  P  total load at failure, kN (break in the middle third)
//   D, H  cylinder diameter and length, mm;  Ps  load at splitting, kN
// Pure function. Stresses in MPa; Pc is the midspan load that gives the same bending stress, kN.
export function concreteTension({ b, d, L, P, D, H, Ps }) {
  if (![b, d, L, P, D, H, Ps].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const fr = (P * 1000 * L) / (b * d * d);
  return { fr, fct: (2 * Ps * 1000) / (Math.PI * H * D), Pc: (2 * b * d * d * fr) / (3 * L) / 1000 };
}
