// Chance that a station works: power is on, and at least one of two pumps runs.
//   g  chance that power is on (%)   p  chance that a pump runs (%)
// Pure function; independent events.
export function pumpReliability({ g, p }) {
  if (![g, p].every((x) => Number.isFinite(x) && x > 0) || g > 100 || p > 100) throw new RangeError('invalid input');
  const bothFail = (1 - p / 100) ** 2; const pumps = 1 - bothFail;
  return { bothFail, pumps, works: (g / 100) * pumps };
}
