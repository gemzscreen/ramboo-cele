// Flow of a stream from a curve Q = a h^b through two gaugings.
//   h1, h2, h3  depths, m;  Q1, Q2  flows, m^3/s
// Pure function. b, a;  Q, flow at h3, m^3/s.
export function ratingCurve({ h1, Q1, h2, Q2, h3 }) {
  if (!([h1, Q1, h2, Q2, h3].every((x) => Number.isFinite(x) && x > 0) && h2 > h1 && Q2 > Q1)) throw new RangeError('inputs out of range');
  const b = Math.log(Q2 / Q1) / Math.log(h2 / h1); const a = Q1 / h1 ** b; return { a, b, Q: a * h3 ** b };
}
