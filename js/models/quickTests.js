// Quick triaxial tests on saturated clay without drainage.
//   s, t, p  cell pressures of tests 1, 2 and 3, q, r  added axial stresses at failure of tests 1 and 2, kPa;  g  unit weight, kN/m^3
// Pure function. c, undrained shear strength, kPa;  A, total axial stress at failure in test 3, kPa;  H, largest height of an upright cut by Rankine, m.
export function quickTests({ s, q, t, r, p, g }) {
  if (!([s, q, t, r, p, g].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const c = (q + r) / 4; return { c, A: p + 2 * c, H: (4 * c) / g };
}
