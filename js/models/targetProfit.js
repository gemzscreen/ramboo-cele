// Output that gives a wanted profit after tax.
//   F  fixed cost, thousand pesos a month;  p, c  price and variable cost of a piece, pesos;  G  profit after tax, thousand pesos a month;  t  tax on profit, percent
// Pure function. before, profit before tax, thousand pesos;  n, pieces a month;  n0, break-even pieces.
export function targetProfit({ F, p, c, G, t }) {
  if (!([F, p, c, G, t].every((x) => Number.isFinite(x) && x > 0) && p > c && t < 100)) throw new RangeError('inputs out of range');
  const before = G / (1 - t / 100); return { before, n: (1000 * (F + before)) / (p - c), n0: (1000 * F) / (p - c) };
}
