// Straight drill hole between two points with known coordinates.
//   E, N  distances to the east and to the north, z  fall, m
// Pure function. h, level distance, L, length, m;  q, angle below the horizontal, degrees.
export function drillHole({ E, N, z }) {
  if (!([E, N, z].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const h = Math.hypot(E, N); return { h, L: Math.hypot(h, z), q: (Math.atan2(z, h) * 180) / Math.PI };
}
