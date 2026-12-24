// Critical crash rate of a road section (rate quality control).
//   A  average rate of similar roads per 100 million vehicle-km;  Q  vehicles per day;  L  km;  y  years;  K = 1.645 for 95 percent
// Pure function. M, travel, 100 million vehicle-km;  R, critical rate.
export function criticalRate({ A, Q, L, y }) {
  if (!([A, Q, L, y].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const M = (Q * L * 365 * y) / 1e8; return { M, R: A + 1.645 * Math.sqrt(A / M) + 1 / (2 * M) };
}
