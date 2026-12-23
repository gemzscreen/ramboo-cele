// Vertical curve made of two parabolas that meet under or over the point of intersection of the grades.
//   g1, g2  grades, percent;  L1, L2  lengths before and after, m;  E  elevation of the point of intersection, m (0 when left out)
// Pure function. h, distance of the curve from the point of intersection, below it on a crest, m;  y, elevation of the curve there, m.
export function unequalCurve({ g1, g2, L1, L2, E = 0 }) {
  if (!([L1, L2].every((x) => Number.isFinite(x) && x > 0) && Number.isFinite(g1) && Number.isFinite(g2) && Number.isFinite(E))) throw new RangeError('inputs out of range');
  const h = (L1 * L2 * (g1 - g2)) / (200 * (L1 + L2)); return { h, y: E - h };
}
