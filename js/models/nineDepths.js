// Volume under nine depths on a rectangle, Simpson one-third rule in both directions.
//   L, B  sides of the pit, a  depth at the corners, b  at the middle of the sides, c  at the center, m
// Pure function. V, volume, m^3.
export function nineDepths({ L, B, a, b, c }) {
  if (!([L, B, a, b, c].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { V: (L * B * (a + 4 * b + 4 * c)) / 9 };
}
