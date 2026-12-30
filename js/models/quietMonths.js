// Chance of no lost-time injury when injuries come at random with a known rate.
//   f  injuries per million hours;  N  workers;  h  hours a day;  d  days
// Pure function. H, thousand hours;  m, injuries to expect;  P, chance of none, percent.
export function quietMonths({ f, N, h, d }) {
  if (!([f, N, h, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const H = (N * h * d) / 1000; const m = (f * H) / 1000; return { H, m, P: 100 * Math.exp(-m) };
}
