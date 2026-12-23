// Least-squares line through five points at x = 1, 2, 3, 4 and 5.
//   p1 to p5  the values of y
// Pure function. b slope, a intercept, sse sum of the squared errors, r correlation (null when every y is the same), at(x) the line.
export function lineFive({ p1, p2, p3, p4, p5 }) {
  if (!([p1, p2, p3, p4, p5].every(Number.isFinite))) throw new RangeError('inputs out of range');
  const ys = [p1, p2, p3, p4, p5]; const mean = ys.reduce((s, y) => s + y, 0) / 5; const Sxy = ys.reduce((s, y, i) => s + (i - 2) * y, 0); const Syy = ys.reduce((s, y) => s + (y - mean) ** 2, 0); const b = Sxy / 10; const a = mean - 3 * b; const at = (x) => a + b * x;
  return { ys, mean, b, a, at, sse: ys.reduce((s, y, i) => s + (y - at(i + 1)) ** 2, 0), r: Syy < 1e-12 ? null : Math.max(-1, Math.min(1, Sxy / Math.sqrt(10 * Syy))) };
}
