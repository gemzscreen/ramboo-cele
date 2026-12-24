// Simpson's three-eighths rule on one group of three strips.
//   L  whole length, m;  y0, y1, y2, y3  ordinates, m
// Pure function. A, area, trap, by trapezoids, m^2.
export function threeEighths({ L, y0, y1, y2, y3 }) {
  if (!([L, y0, y1, y2, y3].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { A: (L * (y0 + 3 * y1 + 3 * y2 + y3)) / 8, trap: (L * (y0 + 2 * y1 + 2 * y2 + y3)) / 6 };
}
