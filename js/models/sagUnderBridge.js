// Equal-tangent sag curve that passes under a bridge at the station of the point of intersection.
//   g1  grade down, g2  grade up, percent, both given as positive;  zi  elevation of the intersection, zb  underside of the bridge, m;  c  clearance, m
// Pure function. A, percent;  e, height of the curve over the intersection, m;  L, longest curve, m.
export function sagUnderBridge({ g1, g2, zi, zb, c }) {
  if (!([g1, g2, zi, zb, c].every((x) => Number.isFinite(x) && x > 0) && zb - c > zi)) throw new RangeError('inputs out of range');
  const A = g1 + g2; const e = zb - c - zi; return { A, e, L: (800 * e) / A };
}
