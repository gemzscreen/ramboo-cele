// Steepness of the ellipse x^2/a^2 + y^2/b^2 = 1 (upper half) at x.
// Pure function. |dy/dx| = b^2 x / (a^2 y).
export function ellipseSlope({ a, b, x }) {
  if (![a, b, x].every((x) => Number.isFinite(x) && x > 0) || x >= a) throw new RangeError('invalid input');
  const y = b * Math.sqrt(1 - (x / a) ** 2);
  return { y, slope: (b * b * x) / (a * a * y) };
}
