// Repeated substitution for x^2 = a + b x, written as x = sqrt(a + b x).
//   a, b  constants;  x0  first value
// Pure function. x1, x2, x3, values after one, two and three rounds;  root, the exact positive root.
export function fixedPoint({ a, b, x0 }) {
  if (!([a, b, x0].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const f = (x) => Math.sqrt(a + b * x); const x1 = f(x0); const x2 = f(x1); return { x1, x2, x3: f(x2), root: (b + Math.sqrt(b * b + 4 * a)) / 2 };
}
