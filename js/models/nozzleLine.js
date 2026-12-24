// Pipe from a reservoir that ends in a nozzle.
//   H  reservoir above the nozzle, m;  L, m, D, mm, f  pipe;  d  tip of the nozzle, mm;  k  loss in the nozzle as a share of the velocity head of the jet
// Pure function. m, friction as a multiple of that velocity head;  V, jet, m/s;  Q, L/s;  hv, velocity head of the jet, m;  P, power of the jet, kW.
export function nozzleLine({ H, L, D, f, d, k }) {
  if (!([H, L, D, f, d].every((x) => Number.isFinite(x) && x > 0) && k >= 0 && d < D)) throw new RangeError('inputs out of range');
  const m = ((1000 * f * L) / D) * (d / D) ** 4; const hv = H / (1 + k + m); const V = Math.sqrt(2 * 9.81 * hv); const Q = (Math.PI / 4) * (d / 1000) ** 2 * V; return { m, hv, V, Q: 1000 * Q, P: 9.81 * Q * hv };
}
