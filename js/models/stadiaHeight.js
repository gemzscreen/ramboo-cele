// Difference in elevation by stadia, upward sight, K = 100, C = 0, rod held plumb.
//   i  height of the instrument, m;  s  intercept, m;  a  vertical angle, degrees;  R  middle reading, m
// Pure function. V, vertical leg, m;  H, horizontal distance, m;  d, difference in elevation, m.
export function stadiaHeight({ i, s, a, R }) {
  if (!([i, s, a, R].every((x) => Number.isFinite(x) && x > 0) && a < 45)) throw new RangeError('inputs out of range');
  const t = (a * Math.PI) / 180; const V = 50 * s * Math.sin(2 * t); return { V, H: 100 * s * Math.cos(t) ** 2, d: i + V - R };
}
