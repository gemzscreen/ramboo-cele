// Area of a four-sided lot from coordinates, corner 1 at the origin, corners in order counterclockwise.
//   x2 to y4  coordinates of corners 2, 3 and 4, m
// Pure function. Area in square meters; the two sums of cross products are given too.
export function lotArea({ x2, y2, x3, y3, x4, y4 }) {
  if (![x2, y2, x3, y3, x4, y4].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const down = x2 * y3 + x3 * y4; const up = y2 * x3 + y3 * x4; if (!(down > up)) throw new RangeError('corners must run counterclockwise');
  return { down, up, area: (down - up) / 2 };
}
