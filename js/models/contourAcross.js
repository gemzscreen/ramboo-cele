// Curve that crosses every parabola y = k x^2 at a right angle, through the point (a, b).
//   a, b  coordinates of the point, m
// Pure function. K = y^2 + x^2/2 on the curve;  Y, where it meets the y-axis, X, the x-axis, m.
export function contourAcross({ a, b }) {
  if (!([a, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const K = b * b + (a * a) / 2; return { K, Y: Math.sqrt(K), X: Math.sqrt(2 * K) };
}
