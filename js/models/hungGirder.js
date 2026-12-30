// Parabolic cable with a stiffening girder that has a hinge at mid-span; one load on the girder.
//   L  span, d  dip of the cable, a  distance of the load from A (at most L/2), m;  P  load, kN
// Pure function. H, level pull of the cable, kN;  q, pull of the hangers, kN/m;  M, moment in the girder under the load, kN m;  T, largest pull of the cable, kN.
export function hungGirder({ L, d, a, P }) {
  if (!([L, d, a, P].every((x) => Number.isFinite(x) && x > 0) && a <= L / 2)) throw new RangeError('inputs out of range');
  const H = (P * a) / (2 * d); const S = (P * a * (L - a)) / L; return { H, q: (8 * H * d) / (L * L), S, M: S * (1 - (2 * a) / L), T: H * Math.hypot(1, (4 * d) / L) };
}
