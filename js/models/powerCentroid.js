// Area under y = h(x/b)^n from 0 to b.
//   b, h  m;  n
// Pure function. A, m^2;  xc, yc, centroid, m.
export function powerCentroid({ b, h, n }) {
  if (!([b, h, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { A: (b * h) / (n + 1), xc: (b * (n + 1)) / (n + 2), yc: (h * (n + 1)) / (4 * n + 2) };
}
