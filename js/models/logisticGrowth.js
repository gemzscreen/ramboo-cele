// Logistic growth dP/dt = k P (1 - P/M).
//   P0  first number, M  limit, same unit;  k  1/year;  t  years
// Pure function. A;  P;  free, growth with no limit.
export function logisticGrowth({ P0, M, k, t }) {
  if (!([P0, M, k, t].every((x) => Number.isFinite(x) && x > 0) && P0 < M)) throw new RangeError('inputs out of range');
  const A = (M - P0) / P0; return { A, P: M / (1 + A * Math.exp(-k * t)), free: P0 * Math.exp(k * t) };
}
