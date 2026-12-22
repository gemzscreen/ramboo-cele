// Cable with supports at the same level and a load uniform along the horizontal.
//   L  span (m)   s  sag at midspan (m)   w  load (kN per horizontal metre)
// Pure function.
export function parabolicCable({ L, s, w }) {
  if (![L, s, w].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const H = (w * L * L) / (8 * s); const V = (w * L) / 2;
  return { H, V, T: Math.hypot(H, V), angle: (Math.atan(V / H) * 180) / Math.PI };
}
