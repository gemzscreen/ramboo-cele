// Accident frequency rates of two projects put together, each weighted by its hours.
//   f1, f2  injuries per million hours;  H1, H2  thousand hours
// Pure function. n1, n2, injuries;  F, rate of both, per million hours.
export function pooledRate({ f1, f2, H1, H2 }) {
  if (!([f1, f2, H1, H2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const n1 = (f1 * H1) / 1000; const n2 = (f2 * H2) / 1000; return { n1, n2, F: (1000 * (n1 + n2)) / (H1 + H2) };
}
