// Correlation coefficient of five readings taken at x = 1, 2, 3, 4, 5.
// Pure function. Sxy, Sxx = 10, Syy, sums of products of deviations;  r;  b, slope of the least-squares line.
export function fiveCorrelation({ y1, y2, y3, y4, y5 }) {
  if (!([y1, y2, y3, y4, y5].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const y = [y1, y2, y3, y4, y5]; const m = y.reduce((p, q) => p + q) / 5; const Sxy = y.reduce((p, q, i) => p + (i - 2) * (q - m), 0); const Syy = y.reduce((p, q) => p + (q - m) ** 2, 0); if (!(Syy > 0)) throw new RangeError('all readings are equal');
  return { m, Sxy, Syy, r: Sxy / Math.sqrt(10 * Syy), b: Sxy / 10 };
}
