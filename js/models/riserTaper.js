// Water that rises in an upright pipe which narrows.
//   Q  flow, L/s;  D, d  diameters below and above, mm;  z  height between the gauges, m;  p  gauge pressure below, kPa;  K  loss, as a share of the velocity head above
// Pure function. V, v, speeds below and above, m/s;  l, head lost, m;  P, pressure above, S, pressure above with no flow, kPa.
export function riserTaper({ Q, D, d, z, p, K }) {
  if (!([Q, D, d, z, p, K].every((x) => Number.isFinite(x) && x > 0) && d < D)) throw new RangeError('inputs out of range');
  const V = Q / 1000 / ((Math.PI * (D / 1000) ** 2) / 4); const v = V * (D / d) ** 2; const l = (K * v * v) / 19.62; return { V, v, l, S: p - 9.81 * z, P: p - 9.81 * z - (v * v - V * V) / 2 - 9.81 * l };
}
