// Monthly cost of two ways to do the same work.
//   F1, F2  fixed costs, thousand pesos;  c1, c2  cost of a unit, pesos;  n  units
// Pure function. A, B  costs at n, thousand pesos;  even, units at which they are equal, or null.
export function twoCostLines({ F1, c1, F2, c2, n }) {
  if (!([F1, c1, F2, c2].every((x) => Number.isFinite(x) && x > 0) && n >= 0)) throw new RangeError('inputs out of range');
  const even = Math.abs(c1 - c2) < 1e-9 ? null : (1000 * (F2 - F1)) / (c1 - c2); return { A: F1 + (c1 * n) / 1000, B: F2 + (c2 * n) / 1000, even: even !== null && even > 0 ? even : null };
}
