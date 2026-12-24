// Natural cubic spline through three points at equal distances: value halfway in the first interval.
//   y0, y1, y2  levels, h  distance between the points, m
// Pure function. D = y0 - 2 y1 + y2, m;  M, second derivative at the middle point, 1/m;  mean, of the first two, y, level, m.
export function naturalSpline({ y0, y1, y2, h }) {
  if (!([y0, y1, y2, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const D = y0 - 2 * y1 + y2; const M = (3 * D) / (2 * h * h); const mean = (y0 + y1) / 2; return { D, M, mean, y: mean - (M * h * h) / 16 };
}
