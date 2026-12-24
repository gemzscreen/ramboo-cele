// Line of sight between two peaks over a hill, with curvature and refraction 0.0675 d1 d2.
//   a, b, h  elevations of the peaks and the hill, m;  d1, d2  distances of the hill from them, km
// Pure function. z, elevation of the straight line at the hill, u, drop for curvature and refraction, c, height of the sight above the hill, m.
export function sightHill({ a, b, h, d1, d2 }) {
  if (!([a, b, h, d1, d2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const z = a + ((b - a) * d1) / (d1 + d2); const u = 0.0675 * d1 * d2; return { z, u, c: z - u - h };
}
