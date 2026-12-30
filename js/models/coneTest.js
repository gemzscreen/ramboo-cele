// Liquid limit by the falling cone: the water content at which the cone sinks 20 mm, straight line between two trials.
//   p, q  depths, mm;  w, z  water contents, P  plastic limit, c  water content in the ground, percent
// Pure function. L, liquid limit, I, plasticity index, percent;  j, liquidity index;  g, slope of the line, percent for one mm.
export function coneTest({ p, w, q, z, P, c }) {
  if (!([p, w, q, z, P, c].every((x) => Number.isFinite(x) && x > 0) && p < 20 && q > 20 && w < z)) throw new RangeError('inputs out of range');
  const g = (z - w) / (q - p); const L = w + g * (20 - p); return { g, L, I: L - P, j: (c - P) / (L - P) };
}
