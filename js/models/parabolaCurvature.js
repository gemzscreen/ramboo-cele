// Radius of curvature of y = a x^2 at x.
// Pure function. R = [1 + (y')^2]^(3/2) / |y''|.
export function parabolaCurvature({ a, x }) {
  if (!(Number.isFinite(a) && a > 0 && Number.isFinite(x))) throw new RangeError('invalid parabola');
  const d1 = 2 * a * x; const d2 = 2 * a;
  return { d1, d2, R: (1 + d1 * d1) ** 1.5 / d2 };
}
