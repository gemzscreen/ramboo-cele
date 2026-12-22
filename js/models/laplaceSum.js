// Laplace transform of f(t) = A e^(-a t) + B t, evaluated at s.
// Pure function. F(s) = A/(s + a) + B/s^2.
export function laplaceSum({ A, a, B, s }) {
  if (![A, a, B, s].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const F1 = A / (s + a); const F2 = B / (s * s);
  return { F1, F2, F: F1 + F2 };
}
