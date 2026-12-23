// One step of the secant method for x^3 + a x - b = 0.
//   x0, x1  first two estimates
// Pure function. f0, f1;  x2.
export function secantStep({ a, b, x0, x1 }) {
  if (!([a, b, x0, x1].every((x) => Number.isFinite(x) && x > 0) && x0 !== x1)) throw new RangeError('inputs out of range');
  const f = (x) => x ** 3 + a * x - b; const f0 = f(x0); const f1 = f(x1); return { f, f0, f1, x2: x1 - (f1 * (x1 - x0)) / (f1 - f0) };
}
