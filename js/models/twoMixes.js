// Two dry mixes made from the same cement in the same mixer: output of a day with the largest profit (linear programming).
//   c1, c2  cement, kg per tonne;  t1, t2  mixer time, minutes per tonne;  C  cement of a day, tonnes;  H  mixer hours of a day;  p1, p2  profit, pesos per tonne
// Pure function. x, y, tonnes where both limits are met;  corners, profit with each corner, pesos;  Z, largest profit, pesos.
export function twoMixes({ c1, c2, t1, t2, C, H, p1, p2 }) {
  if (!([c1, c2, t1, t2, C, H, p1, p2].every((x) => Number.isFinite(x) && x > 0) && c1 * t2 !== c2 * t1)) throw new RangeError('inputs out of range');
  const K = 1000 * C; const M = 60 * H; const D = c1 * t2 - c2 * t1; const x = (K * t2 - c2 * M) / D; const y = (c1 * M - K * t1) / D; const A = Math.min(K / c1, M / t1) * p1; const B = Math.min(K / c2, M / t2) * p2; const E = x >= 0 && y >= 0 ? x * p1 + y * p2 : 0; return { K, M, x, y, A, B, E, Z: Math.max(A, B, E) };
}
