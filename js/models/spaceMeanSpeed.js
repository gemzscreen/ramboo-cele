// Space mean speed: the harmonic mean of the spot speeds.
// Pure function; speeds in any one unit.
export function spaceMeanSpeed({ v1, v2, v3, v4 }) {
  const s = [v1, v2, v3, v4];
  if (!s.every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('speeds must be positive');
  const sumInverse = s.reduce((a, x) => a + 1 / x, 0);
  return { sumInverse, sms: 4 / sumInverse, tms: s.reduce((a, x) => a + x, 0) / 4, sorted: s.sort((a, b) => a - b) };
}
