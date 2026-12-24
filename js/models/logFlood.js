// Yearly floods whose logarithms (base 10) follow a normal distribution.
//   a  mean, s  standard deviation of the logarithms of the flow in m^3/s;  z  normal value
// Pure function. Q, flow, m^3/s;  m, median flow, m^3/s.
export function logFlood({ a, s, z }) {
  if (!([a, s, z].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { Q: 10 ** (a + z * s), m: 10 ** a };
}
