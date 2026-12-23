// Effective yearly rate of a nominal rate.
//   r  nominal rate, %;  m  compounding periods in a year
// Pure function. eff in %.
export function effectiveRate({ r, m }) {
  if (!([r, m].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { eff: 100 * ((1 + r / (100 * m)) ** m - 1), cont: 100 * (Math.exp(r / 100) - 1) };
}
