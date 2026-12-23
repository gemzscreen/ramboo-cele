// Two groups of results put together: mean and sample standard deviation of all of them.
//   n1, n2  counts;  m1, m2  means;  s1, s2  sample standard deviations
// Pure function. m, s.
export function mergedSpread({ n1, n2, m1, m2, s1, s2 }) {
  if (!([n1, n2, m1, m2, s1, s2].every((x) => Number.isFinite(x) && x > 0) && n1 > 1 && n2 > 1)) throw new RangeError('inputs out of range');
  const m = (n1 * m1 + n2 * m2) / (n1 + n2); const between = n1 * (m1 - m) ** 2 + n2 * (m2 - m) ** 2; const inside = (n1 - 1) * s1 * s1 + (n2 - 1) * s2 * s2; return { m, between, inside, s: Math.sqrt((inside + between) / (n1 + n2 - 1)) };
}
