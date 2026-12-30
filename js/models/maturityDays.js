// Concrete that hardens at another temperature (maturity counted from -10 degrees Celsius).
//   t  days at 20 degrees Celsius, T  mean temperature of the concrete on the site
// Pure function. M, maturity, degree Celsius days;  D, days on the site.
export function maturityDays({ t, T }) {
  if (!(Number.isFinite(t) && Number.isFinite(T) && t > 0 && T > -10)) throw new RangeError('inputs out of range');
  const M = 30 * t; return { M, D: M / (T + 10) };
}
