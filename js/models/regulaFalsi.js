// First step of the method of false position for x^3 + p x = q between two whole numbers.
//   p, q  constants;  n  lower whole number, the upper one is n + 1
// Pure function. lo, hi, f at the ends;  x, where the chord crosses zero;  fx, f there.
export function regulaFalsi({ p, q, n }) {
  if (!([p, q].every((x) => Number.isFinite(x) && x > 0) && n >= 0)) throw new RangeError('inputs out of range');
  const f = (x) => x ** 3 + p * x - q; const lo = f(n); const hi = f(n + 1); if (!(lo < 0 && hi > 0)) throw new RangeError('no change of sign'); const x = n - lo / (hi - lo); return { lo, hi, x, fx: f(x) };
}
