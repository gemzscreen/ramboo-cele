// Signal approach: capacity and degree of saturation.
//   s  saturation flow, veh/h of green for each lane;  n  lanes;  g  effective green, C  cycle, s;  q  volume, veh/h
// Pure function. c, capacity, veh/h;  X, volume to capacity;  gm, green for X = 0.90, s.
export function approachSaturation({ s, n, g, C, q }) {
  if (!([s, n, g, C, q].every((x) => Number.isFinite(x) && x > 0) && g < C)) throw new RangeError('inputs out of range');
  const c = (s * n * g) / C; return { c, X: q / c, gm: (q * C) / (0.9 * s * n) };
}
