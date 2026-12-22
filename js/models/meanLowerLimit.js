// Two-sided confidence interval for a mean, large sample.
//   m, s  sample mean and standard deviation   n  sample size   z  normal value for the confidence level
// Pure function.
export function meanLowerLimit({ m, s, n, z }) {
  if (![m, s, n, z].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const se = s / Math.sqrt(n); const half = z * se;
  return { se, half, lower: m - half, upper: m + half };
}
