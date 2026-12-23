// Lot with two parallel sides, cut by a line parallel to them so that one part has a given share.
//   a, b  parallel sides, m;  h  distance between them, m;  p  share next to side a, percent
// Pure function. A, whole area, m^2;  w, length of the cut, m;  y, its distance from side a, m.
export function cutLot({ a, b, h, p }) {
  if (!([a, b, h, p].every((x) => Number.isFinite(x) && x > 0) && p < 100 && a !== b)) throw new RangeError('inputs out of range');
  const w = Math.sqrt(a * a + (p / 100) * (b * b - a * a)); return { A: ((a + b) * h) / 2, w, y: (h * (w - a)) / (b - a) };
}
