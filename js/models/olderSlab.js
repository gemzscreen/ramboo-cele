// Concrete pavement thickness by the Older theory.
//   W  wheel load (kN)    f  allowable flexural tension in the concrete (MPa)
// Pure function. Corner without dowels: the corner acts as a cantilever, t = sqrt(3W/f).
export function olderSlab({ W, f }) {
  if (![W, f].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('load and stress must be positive');
  const N = W * 1000;
  return { N, t: Math.sqrt((3 * N) / f), tDowel: Math.sqrt((3 * N) / (2 * f)), tInterior: Math.sqrt((3 * N) / (4 * f)) };
}
