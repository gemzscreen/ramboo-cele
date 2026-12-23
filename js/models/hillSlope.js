// Steepest slope of the ground z = h - x^2/a - y^2/b at a point.
//   a, b  m;  x, y  m
// Pure function. zx, zy, slopes along x and y;  G, steepest slope, percent.
export function hillSlope({ a, b, x, y }) {
  if (!([a, b, x, y].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const zx = (-2 * x) / a; const zy = (-2 * y) / b; return { zx, zy, G: 100 * Math.hypot(zx, zy) };
}
