// Exact equation (2xy + a)dx + (x^2 + cy)dy = 0: x^2 y + ax + (c/2)y^2 stays constant.
//   a, c;  the curve passes (0, y0);  x1
// Pure function. C, constant;  y, positive value at x1.
export function exactCurve({ a, c, y0, x1 }) {
  if (!([a, c, y0, x1].every((x) => Number.isFinite(x) && x > 0) && a * x1 < (c / 2) * y0 * y0)) throw new RangeError('inputs out of range');
  const b = c / 2; const C = b * y0 * y0; const q = x1 * x1; return { C, y: (-q + Math.sqrt(q * q + 4 * b * (C - a * x1))) / (2 * b) };
}
