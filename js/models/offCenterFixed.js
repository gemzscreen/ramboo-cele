// Beam with fixed ends and one load that is not at the middle.
//   L  span, a  distance of the load from the left end, m;  P  load, kN
// Pure function. A, B, end moments, C, moment under the load, kN m;  R, reaction at the left end, kN.
export function offCenterFixed({ L, a, P }) {
  if (!([L, a, P].every((x) => Number.isFinite(x) && x > 0) && a < L)) throw new RangeError('inputs out of range');
  const b = L - a; return { b, A: (P * a * b * b) / (L * L), B: (P * a * a * b) / (L * L), C: (2 * P * a * a * b * b) / L ** 3, R: (P * b * b * (3 * a + b)) / L ** 3 };
}
