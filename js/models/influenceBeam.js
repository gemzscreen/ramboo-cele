// Influence lines of a simply supported beam for one section.
//   L  span, m;  a  section from the left support, m;  x  position of the load, m;  P  load, kN
// Pure function. Ordinates are for a unit load; RA, V and M are for the load P.
// At x = a the shear jumps, and the value just right of the section is given.
export function influenceBeam({ L, a, x, P }) {
  if (![L, a, x, P].every(Number.isFinite)) throw new RangeError('all inputs must be finite numbers');
  if (!(L > 0 && a > 0 && a < L && x >= 0 && x <= L && P > 0)) throw new RangeError('the section and the load must be on the span');
  const ra = (s) => 1 - s / L;
  const v = (s) => (s < a ? -s / L : 1 - s / L);
  const m = (s) => (s <= a ? (s * (L - a)) / L : (a * (L - s)) / L);
  return { ra, v, m, RA: P * ra(x), V: P * v(x), M: P * m(x), peak: (a * (L - a)) / L, Mmax: (P * a * (L - a)) / L, vLeft: -a / L, vRight: 1 - a / L };
}
