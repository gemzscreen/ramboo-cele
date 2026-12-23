// Chi-square statistic for three counts that should be equal.
// Pure function. E, expected count;  X, statistic.
export function evenCounts({ a, b, c }) {
  if (!([a, b, c].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const E = (a + b + c) / 3; const q = (o) => (o - E) ** 2 / E; return { E, qa: q(a), qb: q(b), qc: q(c), X: q(a) + q(b) + q(c) };
}
