// Cost with a triangular distribution, for any budget.
//   a, c, b  lowest, most likely and highest cost, x  budget, million
// Pure function. m, mean, x80, budget that is enough in 80% of the cases, million;  p, chance that the cost passes the budget, %;  h(x), height of the triangle.
export function costRisk({ a, c, b, x }) {
  if (!([a, c, b, x].every((y) => Number.isFinite(y) && y > 0) && c > a && b > c)) throw new RangeError('inputs out of range');
  const w = b - a; const p = x <= a ? 100 : x >= b ? 0 : x < c ? 100 - (100 * (x - a) ** 2) / (w * (c - a)) : (100 * (b - x) ** 2) / (w * (b - c));
  return { m: (a + b + c) / 3, p, x80: c - a >= 0.8 * w ? a + Math.sqrt(0.8 * w * (c - a)) : b - Math.sqrt(0.2 * w * (b - c)), h: (y) => (y <= a || y >= b ? 0 : y < c ? (2 * (y - a)) / (w * (c - a)) : (2 * (b - y)) / (w * (b - c))) };
}
