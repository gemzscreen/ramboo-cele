// Least-squares line through (1, y1) ... (4, y4), evaluated at x = 6.
// Pure function.
export function lineFit4({ y1, y2, y3, y4 }) {
  const y = [y1, y2, y3, y4];
  if (!y.every(Number.isFinite)) throw new RangeError('readings must be finite');
  const xMean = 2.5; const yMean = (y1 + y2 + y3 + y4) / 4;
  const Sxy = y.reduce((s, yi, i) => s + (i + 1 - xMean) * (yi - yMean), 0);
  const slope = Sxy / 5;                   // Sxx = 5 for x = 1, 2, 3, 4
  const intercept = yMean - slope * xMean;
  return { yMean, Sxy, slope, intercept, y6: intercept + 6 * slope };
}
