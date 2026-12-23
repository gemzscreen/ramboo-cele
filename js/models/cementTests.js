// Cement: density from a Le Chatelier flask and strength from three 50 mm mortar cubes.
//   V1, V2  flask readings before and after 64 g of cement, mL;  P1, P2, P3  crushing loads, kN
// Pure function. density in g/mL; mean strength in MPa; range, spread of the three strengths in percent of the mean.
export function cementTests({ V1, V2, P1, P2, P3 }) {
  if (!([V2, P1, P2, P3].every((x) => Number.isFinite(x) && x > 0) && V1 >= 0 && V2 > V1)) throw new RangeError('inputs out of range');
  const P = [P1, P2, P3]; const mean = (P1 + P2 + P3) / 3 / 2.5; const spread = (Math.max(...P) - Math.min(...P)) / 2.5;
  return { density: 64 / (V2 - V1), mean, high: Math.max(...P) / 2.5, low: Math.min(...P) / 2.5, spread, range: (100 * spread) / mean };
}
