// Crash rate of a road section.
//   n  crashes in the period   Q  average daily traffic (veh/day)   L  length (km)   y  years
// Pure function. Crashes per 100 million vehicle-kilometres.
export function crashRate({ n, Q, L, y }) {
  if (![n, Q, L, y].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const vkm = Q * 365 * y * L;
  return { vkm, rate: (n * 1e8) / vkm };
}
