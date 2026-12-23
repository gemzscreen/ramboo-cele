// Area shaped like an L: an upright leg and a level leg of one thickness.
//   a  height, mm;  b  width, mm;  t  thickness, mm
// Pure function. x, y, centroid from the outer upright edge and from the bottom, mm;  Ix, about the level centroidal axis, 10^6 mm^4.
export function angleArea({ a, b, t }) {
  if (!([a, b, t].every((x) => Number.isFinite(x) && x > 0) && t < a && t < b)) throw new RangeError('inputs out of range');
  const A1 = a * t; const A2 = (b - t) * t; const A = A1 + A2; const x = ((A1 * t) / 2 + (A2 * (b + t)) / 2) / A; const y = ((A1 * a) / 2 + (A2 * t) / 2) / A;
  return { A1, A2, A, x, y, Ix: ((t * a ** 3) / 12 + A1 * (a / 2 - y) ** 2 + ((b - t) * t ** 3) / 12 + A2 * (y - t / 2) ** 2) / 1e6 };
}
