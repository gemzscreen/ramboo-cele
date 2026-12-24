// Two boats on courses at right angles: A starts at the crossing point of the courses, B starts d away from it and comes toward it.
//   d  km;  u  speed of A, w  speed of B, km/h
// Pure function. t, time of the least distance, h;  D, that distance, km.
export function closestShips({ d, u, w }) {
  if (!([d, u, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const s = u * u + w * w; return { t: (d * w) / s, D: (d * u) / Math.sqrt(s) };
}
