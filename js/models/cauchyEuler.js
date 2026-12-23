// x^2 y'' + a x y' + b y = 0 with y(1) = y0 and y'(1) = s, two different real powers.
//   a, b, y0, s;  x  point, over 0
// Pure function. m1, m2, powers, m1 larger;  c1, c2;  y.
export function cauchyEuler({ a, b, y0, s, x }) {
  if (!([a, b, y0, s].every(Number.isFinite) && x > 0 && (a - 1) ** 2 - 4 * b > 0)) throw new RangeError('inputs out of range');
  const root = Math.sqrt((a - 1) ** 2 - 4 * b); const m1 = (1 - a + root) / 2; const m2 = (1 - a - root) / 2; const c1 = (s - m2 * y0) / (m1 - m2); const c2 = y0 - c1; return { m1, m2, c1, c2, y: c1 * x ** m1 + c2 * x ** m2 };
}
