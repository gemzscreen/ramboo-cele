// Chance of at least one flood of a given return period in the life of a structure.
//   T  return period, n  life, years
// Pure function. p, percent;  safe, chance of none, percent.
export function floodRisk({ T, n }) {
  if (!([T, n].every((x) => Number.isFinite(x) && x > 0) && T > 1)) throw new RangeError('inputs out of range');
  const safe = 100 * (1 - 1 / T) ** n; return { safe, p: 100 - safe };
}
