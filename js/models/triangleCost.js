// Cost with a triangular distribution: lowest a, most likely c, highest b.
//   a, c, b  million;  x  budget, million, not below c
// Pure function. m, mean;  p, chance that the cost passes the budget, %.
export function triangleCost({ a, c, b, x }) {
  if (!([a, c, b, x].every((x) => Number.isFinite(x) && x > 0) && c > a && b > c && x >= c && x <= b)) throw new RangeError('inputs out of range');
  return { m: (a + b + c) / 3, p: (100 * (b - x) ** 2) / ((b - a) * (b - c)) };
}
