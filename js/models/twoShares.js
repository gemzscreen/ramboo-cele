// Test of the difference between two shares with a pooled share.
//   n, m  blocks tested;  a, b  weak blocks
// Pure function. p, pooled share;  d, difference of the shares;  z, test value.
export function twoShares({ n, a, m, b }) {
  if (!([n, a, m, b].every((x) => Number.isFinite(x) && x > 0) && a < n && b < m && a / n > b / m)) throw new RangeError('inputs out of range');
  const p = (a + b) / (n + m); const d = a / n - b / m; return { p, d, z: d / Math.sqrt(p * (1 - p) * (1 / n + 1 / m)) };
}
