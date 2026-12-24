// Higher dike or lower dike: damage of one flood at which both cost the same.
//   C  extra cost of the higher dike, m  extra upkeep a year, million pesos;  i  percent;  n  years;  T1, T2  return periods of the floods that pass the dikes, years
// Pure function. A, extra cost a year, D, damage of one flood, million pesos.
export function dikeChoice({ C, m, i, n, T1, T2 }) {
  if (!([C, m, i, n, T1, T2].every((x) => Number.isFinite(x) && x > 0) && T2 > T1)) throw new RangeError('inputs out of range');
  const k = i / 100; const cr = k / (1 - (1 + k) ** -n); const A = C * cr + m; const p = 1 / T1 - 1 / T2; return { cr, A, p, D: A / p };
}
