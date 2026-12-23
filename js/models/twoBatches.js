// Two batches of tests put together as one sample.
//   n1, m1, s1  number, mean, sample standard deviation of the first;  n2, m2, s2  second
// Pure function. m, mean and s, sample standard deviation of all;  sp, pooled within the batches.
export function twoBatches({ n1, m1, s1, n2, m2, s2 }) {
  if (!([s1, s2, m1, m2].every((x) => Number.isFinite(x) && x > 0) && n1 > 1 && n2 > 1)) throw new RangeError('inputs out of range');
  const n = n1 + n2; const m = (n1 * m1 + n2 * m2) / n; const within = (n1 - 1) * s1 * s1 + (n2 - 1) * s2 * s2; return { m, s: Math.sqrt((within + n1 * (m1 - m) ** 2 + n2 * (m2 - m) ** 2) / (n - 1)), sp: Math.sqrt(within / (n - 2)) };
}
