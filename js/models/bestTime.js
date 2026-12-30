// Length of a job with the least total cost, when a job that is x days shorter costs k x^2 more.
//   T  usual length, days;  k  thousand pesos for each day squared;  c  cost of the site for each day, thousand pesos
// Pure function. x, days to save;  B, best length, days;  S, saving, thousand pesos.
export function bestTime({ T, k, c }) {
  if (!([T, k, c].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const x = c / (2 * k); if (x >= T) throw new RangeError('no time left'); return { x, B: T - x, S: (c * c) / (4 * k) };
}
