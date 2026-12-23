// Crashes avoided each year by two improvements at one place.
//   N  crashes a year now;  a, b  reduction of each one alone, percent;  g  growth of the traffic, percent
// Pure function. both, reduction together, percent;  saved, crashes a year.
export function crashSavings({ N, a, b, g }) {
  if (!([N, a, b].every((x) => Number.isFinite(x) && x > 0) && a < 100 && b < 100 && g >= 0)) throw new RangeError('inputs out of range');
  const both = 100 * (1 - (1 - a / 100) * (1 - b / 100)); return { both, grown: N * (1 + g / 100), saved: (N * (1 + g / 100) * both) / 100 };
}
