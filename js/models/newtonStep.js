// One Newton-Raphson step for f(x) = x^3 - p x - q from x0.
// Pure function.
export function newtonStep({ p, q, x0 }) {
  if (![p, q, x0].every(Number.isFinite)) throw new RangeError('inputs must be finite');
  const fx = x0 ** 3 - p * x0 - q;
  const slope = 3 * x0 ** 2 - p;
  if (slope === 0) throw new RangeError('zero slope: the step is undefined');
  return { fx, slope, x1: x0 - fx / slope };
}
