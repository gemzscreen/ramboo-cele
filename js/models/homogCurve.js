// Solution of dy/dx = y/x + a x/y through (1, b), with y positive.
//   a  factor in the equation, b  value at x = 1, x  place wanted, 1 or more
// Pure function. u, y/x;  y, value at x.
export function homogCurve({ a, b, x }) {
  if (!([a, b, x].every((x) => Number.isFinite(x) && x > 0) && x >= 1)) throw new RangeError('inputs out of range');
  const u = Math.sqrt(b * b + 2 * a * Math.log(x)); return { u, y: u * x };
}
