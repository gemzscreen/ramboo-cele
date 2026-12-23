// Test of two means with equal but unknown spread.
//   n1, n2  counts;  m1, m2  means;  s1, s2  sample standard deviations
// Pure function. sp, pooled standard deviation;  se, standard error;  t;  df.
export function pooledT({ n1, n2, m1, m2, s1, s2 }) {
  if (!([n1, n2].every((x) => x >= 2) && s1 > 0 && s2 > 0 && Number.isFinite(m1 - m2))) throw new RangeError('inputs out of range');
  const df = n1 + n2 - 2; const sp = Math.sqrt(((n1 - 1) * s1 * s1 + (n2 - 1) * s2 * s2) / df); const se = sp * Math.sqrt(1 / n1 + 1 / n2); return { df, sp, se, t: Math.abs(m1 - m2) / se };
}
