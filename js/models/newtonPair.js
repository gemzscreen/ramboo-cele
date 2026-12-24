// One step of Newton's method for x^2 + y^2 = c^2, x y = S.
//   c  diagonal, m;  S  area, m^2;  x0, y0  first guess, m
// Pure function. e1, e2, what is missing;  det;  x, y, second guess, m.
export function newtonPair({ c, S, x0, y0 }) {
  if (!([c, S, x0, y0].every((x) => Number.isFinite(x) && x > 0) && x0 !== y0)) throw new RangeError('inputs out of range');
  const e1 = c * c - x0 * x0 - y0 * y0; const e2 = S - x0 * y0; const det = 2 * (x0 * x0 - y0 * y0); return { e1, e2, det, x: x0 + (x0 * e1 - 2 * y0 * e2) / det, y: y0 + (2 * x0 * e2 - y0 * e1) / det };
}
