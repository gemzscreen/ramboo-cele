// Road that is cut when either of two rivers floods, over several years.
//   T1, T2  return periods, years;  c  chance that river 2 also floods in a year when river 1 floods, percent;  n  years
// Pure function. p, chance in one year;  P, chance of at least one cut in n years, percent.
export function twoRivers({ T1, T2, c, n }) {
  if (!([T1, T2, c, n].every((x) => Number.isFinite(x) && x > 0) && c <= 100 && T1 > 1 && T2 > 1 && c / 100 / T1 <= 1 / T2)) throw new RangeError('inputs out of range');
  const p = 1 / T1 + 1 / T2 - c / 100 / T1; return { both: c / 100 / T1, p, P: 100 * (1 - (1 - p) ** n) };
}
