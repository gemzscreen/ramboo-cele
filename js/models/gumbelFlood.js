// Flood of a return period by the Gumbel distribution with a long record.
//   m  mean, s  standard deviation of the yearly largest floods, m^3/s;  T  return period, years
// Pure function. K, frequency factor;  Q, flood, m^3/s.
export function gumbelFlood({ m, s, T }) {
  if (!([m, s, T].every((x) => Number.isFinite(x) && x > 0) && T > 1)) throw new RangeError('inputs out of range');
  const K = -(Math.sqrt(6) / Math.PI) * (0.5772 + Math.log(Math.log(T / (T - 1)))); return { K, Q: m + K * s };
}
