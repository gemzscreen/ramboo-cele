// Bucket of water swung in a vertical circle at a steady speed, open side to the center, rho = 1 t/m^3.
//   a  radius of the water surface, h  depth of the water, m;  n  speed, rpm
// Pure function. m, least speed that holds the water at the top, rpm;  w, rad/s;  s, pressure from the rotation, p and q, pressure on the bottom at the lowest and at the highest point, kPa.
export function swungBucket({ a, h, n }) {
  if (!([a, h, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const w = (n * Math.PI) / 30; const s = (w * w * ((a + h) ** 2 - a * a)) / 2; return { m: (30 / Math.PI) * Math.sqrt(9.81 / a), w, s, p: s + 9.81 * h, q: s - 9.81 * h };
}
