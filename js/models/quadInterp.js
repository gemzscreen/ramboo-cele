// Second-degree interpolation through (1, y1), (2, y2), (3, y3), read at x = 2.5.
// Pure function. Newton forward-difference form.
export function quadInterp({ y1, y2, y3 }) {
  if (![y1, y2, y3].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const d1 = y2 - y1; const dd = y3 - 2 * y2 + y1; const p = 1.5;
  return { d1, dd, y: y1 + p * d1 + ((p * (p - 1)) / 2) * dd, linear: (y2 + y3) / 2 };
}
