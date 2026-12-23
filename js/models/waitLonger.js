// Exponential life: chance that a part lasts longer than t.
//   T  mean life, t  time, same unit
// Pure function. p, percent that last longer;  half, median life.
export function waitLonger({ T, t }) {
  if (!([T, t].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { p: 100 * Math.exp(-t / T), half: T * Math.LN2 };
}
