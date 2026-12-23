// Test statistic of a sample mean against a stated mean.
//   mean, s, n  of the sample;  mu  stated mean
// Pure function. se, standard error;  t, size of the statistic.
export function oneSampleT({ mean, s, n, mu }) {
  if (!([mean, s, n, mu].every((x) => Number.isFinite(x) && x > 0) && n > 1)) throw new RangeError('inputs out of range');
  const se = s / Math.sqrt(n); return { se, t: Math.abs(mean - mu) / se };
}
