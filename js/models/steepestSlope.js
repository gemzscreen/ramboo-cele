// Ground surface z = H - a x^2 - b x y - c y^2 (m): slope at a point.
//   a, b, c  1/m;  x, y  m
// Pure function. zx, zy;  G, slope of the steepest direction;  deg, its angle, degrees.
export function steepestSlope({ a, b, c, x, y }) {
  if (!([a, b, c, x, y].every(Number.isFinite))) throw new RangeError('inputs out of range');
  const zx = -(2 * a * x + b * y); const zy = -(b * x + 2 * c * y); const G = Math.hypot(zx, zy); return { zx, zy, G, deg: (Math.atan(G) * 180) / Math.PI };
}
