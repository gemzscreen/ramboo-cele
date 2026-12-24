// Round steel shaft held against turning at both ends, with a torque between them. G = 80 GPa.
//   T  kN m;  a, b  distances from the torque to the ends A and B, m;  d  mm
// Pure function. TA, TB, end torques, kN m;  s, largest shear stress, MPa;  q, turn of the section where the torque acts, degrees.
export function fixedShaft({ T, a, b, d }) {
  if (!([T, a, b, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const TA = (T * b) / (a + b); const TB = (T * a) / (a + b); const J = (Math.PI * d ** 4) / 32; return { TA, TB, J, s: (Math.max(TA, TB) * 1e6 * d) / (2 * J), q: (((TA * 1e6 * a * 1000) / (80000 * J)) * 180) / Math.PI };
}
