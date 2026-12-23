// Three-hinged parabolic arch, supports level, uniform load over the span and a point load left of the crown.
//   L  span   h  rise   a  distance of the point load from A (m)   w  (kN/m of span)   P  (kN)
// Pure function. M is the bending moment under the point load, sagging positive.
export function threeHingedArch({ L, h, a, w, P }) {
  if (![L, h, a, w, P].every((x) => Number.isFinite(x) && x > 0) || a >= L / 2) throw new RangeError('invalid arch input');
  const RA = (w * L) / 2 + (P * (L - a)) / L; const half = L / 2;
  const Mc = RA * half - (w * half * half) / 2 - P * (half - a); const H = Mc / h;
  const y = (4 * h * a * (L - a)) / (L * L); const M0 = RA * a - (w * a * a) / 2;
  return { RA, RB: w * L + P - RA, Mc, H, y, M0, M: M0 - H * y };
}
