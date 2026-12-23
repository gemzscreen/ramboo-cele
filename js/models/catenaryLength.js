// Length of a cable that hangs as y = c cosh(x/c), between two points at one level.
//   L  span, m;  c  parameter, m
// Pure function. S, length, m;  sag, m.
export function catenaryLength({ L, c }) {
  if (!([L, c].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { S: 2 * c * Math.sinh(L / 2 / c), sag: c * (Math.cosh(L / 2 / c) - 1) };
}
