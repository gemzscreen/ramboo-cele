// Least-squares line through the origin, y = kx, for three readings of a spring.
//   x1, x2, x3  stretch, mm;  y1, y2, y3  pull, N
// Pure function. a, sum of xy, b, sum of x^2;  k, N/mm;  o, slope of the ordinary line, N/mm.
export function springLine({ x1, x2, x3, y1, y2, y3 }) {
  if (!([x1, x2, x3, y1, y2, y3].every((x) => Number.isFinite(x) && x > 0) && x1 < x2 && x2 < x3)) throw new RangeError('inputs out of range');
  const a = x1 * y1 + x2 * y2 + x3 * y3; const b = x1 * x1 + x2 * x2 + x3 * x3; const sx = x1 + x2 + x3; const sy = y1 + y2 + y3; return { a, b, k: a / b, o: (3 * a - sx * sy) / (3 * b - sx * sx) };
}
