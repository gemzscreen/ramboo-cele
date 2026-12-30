// Beam fixed at A, on a roller at B, with one load.
//   L  span, a  distance of the load from A, m;  P  load, kN
// Pure function. R, reaction at B, kN;  A, fixed-end moment, C, moment under the load, kN m;  b, distance of the load from B, m.
export function proppedPoint({ L, a, P }) {
  if (!([L, a, P].every((x) => Number.isFinite(x) && x > 0) && a < L)) throw new RangeError('inputs out of range');
  const b = L - a; const R = (P * a * a * (3 * L - a)) / (2 * L ** 3); return { b, R, A: (P * a * b * (L + b)) / (2 * L * L), C: R * b };
}
