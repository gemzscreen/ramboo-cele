// One loop of a water network, one Hardy Cross correction with h = K Q^2.
//   Qin  flow entering at A and leaving at C, L/s;  Qa  assumed flow by way of B, L/s;  K1, K2  of the paths ABC and ADC, s^2/m^5
// Pure function. net, size of the head loss left around the loop, m;  dQ, size of the correction, and Qb, corrected flow through B, L/s.
export function pipeLoop({ Qin, Qa, K1, K2 }) {
  if (!([Qin, Qa, K1, K2].every((x) => Number.isFinite(x) && x > 0) && Qa < Qin)) throw new RangeError('inputs out of range');
  const a = Qa / 1000; const c = (Qin - Qa) / 1000; const h1 = K1 * a * a; const h2 = K2 * c * c; const slope = 2 * (K1 * a + K2 * c); const signed = (-1000 * (h1 - h2)) / slope;
  return { h1, h2, slope, net: Math.abs(h1 - h2), dQ: Math.abs(signed), Qb: Qa + signed, exact: Qin / (1 + Math.sqrt(K1 / K2)) };
}
