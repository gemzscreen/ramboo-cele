// Least number of samples for a 95% confidence interval of a mean with a wanted half-width.
//   s  standard deviation;  E  half-width, same unit
// Pure function. exact = (1.96 s/E)^2 and count, rounded up.
export function sampleSize({ s, E }) {
  if (!([s, E].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const exact = ((1.96 * s) / E) ** 2; return { exact, count: Math.ceil(exact - 1e-9) };
}
