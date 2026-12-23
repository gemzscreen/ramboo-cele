// Value read between the lines of a table for widths of 5 and 10 m and covers of 2 and 4 m, linear both ways.
//   A, B  values at 2 m of cover for 5 and 10 m, C, D  at 4 m of cover;  w  width, c  cover, m
// Pure function. p, q, parts of the way in width and in cover;  top, low, values at 2 and 4 m of cover;  z.
export function twoWayTable({ A, B, C, D, w, c }) {
  if (!([A, B, C, D].every((x) => Number.isFinite(x) && x > 0) && w >= 5 && w <= 10 && c >= 2 && c <= 4)) throw new RangeError('inputs out of range');
  const p = (w - 5) / 5; const q = (c - 2) / 2; const top = A + p * (B - A); const low = C + p * (D - C); return { p, q, top, low, z: top + q * (low - top) };
}
