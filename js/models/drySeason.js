// Storage behind an intake dam for three dry months of 30 days.
//   D  town, e  flow that must stay in the river, q1, q2, q3  river in the dry months, q4  river after them, m^3/s
// Pure function. a, worst month, S, all three, million m^3;  d, days to fill it again.
export function drySeason({ D, e, q1, q2, q3, q4 }) {
  if (!([D, e, q1, q2, q3, q4].every((x) => Number.isFinite(x) && x > 0) && Math.max(q1, q2, q3) < D + e && q4 > D + e)) throw new RangeError('inputs out of range');
  const N = D + e; const M = 2.592; return { N, a: M * (N - Math.min(q1, q2, q3)), S: M * (3 * N - q1 - q2 - q3), d: (30 * (3 * N - q1 - q2 - q3)) / (q4 - N) };
}
