// Pit measured on two equal squares side by side; b and e are the corners shared by both.
//   s  side, m;  a, b, c  depths along one edge, d, e, f  along the other, m
// Pure function. V, m^3;  sum, weighted sum of depths, m.
export function gridPit({ s, a, b, c, d, e, f }) {
  if (!([s, a, b, c, d, e, f].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const sum = a + c + d + f + 2 * (b + e); return { sum, V: (s * s * sum) / 4 };
}
