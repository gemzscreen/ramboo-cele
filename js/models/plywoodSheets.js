// Plywood for square columns, forms used more than once.
//   n  columns, b  side, mm, H  height, m;  k  uses;  w  waste, percent. Sheets of 1.2 by 2.4 m; forms as wide as the column on all four faces.
// Pure function. A, contact area, m^2;  N, sheets to buy;  x, before rounding.
export function plywoodSheets({ n, b, H, k, w }) {
  if (!([n, b, H, k].every((x) => Number.isFinite(x) && x > 0) && w >= 0)) throw new RangeError('inputs out of range');
  const A = (n * 4 * b * H) / 1000; const x = ((A / k) * (1 + w / 100)) / 2.88; return { A, x, N: Math.ceil(x - 1e-9) };
}
