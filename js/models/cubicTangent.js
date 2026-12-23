// Curve y = x^3/6 - 3x/2, its tangent at x = a, and the secant from a to a + h.
// Pure function. slope of the tangent and of the secant;  cut, y of the tangent at x = 0.
export function cubicTangent({ a, h }) {
  if (!(Number.isFinite(a) && Number.isFinite(h) && h > 0)) throw new RangeError('inputs out of range');
  const f = (x) => x ** 3 / 6 - 1.5 * x; const slope = a * a / 2 - 1.5; const secant = (f(a + h) - f(a)) / h; return { f, y: f(a), y2: f(a + h), slope, secant, gap: secant - slope, cut: f(a) - slope * a };
}
