// Paired comparison: the same samples measured by two methods.
//   d  mean difference, s  standard deviation of the differences;  n  pairs
// Pure function. se, standard error;  t, test value with n - 1 degrees of freedom.
export function pairedTest({ d, s, n }) {
  if (!([d, s, n].every((x) => Number.isFinite(x) && x > 0) && Number.isInteger(n) && n > 1)) throw new RangeError('inputs out of range');
  const se = s / Math.sqrt(n); return { se, t: d / se };
}
