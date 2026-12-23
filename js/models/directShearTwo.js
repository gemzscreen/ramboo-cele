// Direct shear tests on two specimens of one soil.
//   s1, t1, s2, t2  normal and shear stress at failure in each test (kPa)   s  normal stress on a plane in the field (kPa)
// Pure function. Straight strength line t = c + s tan(phi) through the two points.
export function directShearTwo({ s1, t1, s2, t2, s }) {
  if (![s1, t1, s2, t2, s].every((x) => Number.isFinite(x) && x > 0) || s2 <= s1 || t2 <= t1) throw new RangeError('invalid shear test input');
  const m = (t2 - t1) / (s2 - s1); const c = t1 - s1 * m;
  return { m, phi: (Math.atan(m) * 180) / Math.PI, c, tf: c + s * m };
}
