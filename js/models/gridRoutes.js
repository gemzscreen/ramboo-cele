// Shortest routes on a street grid, all equally likely, that pass a given corner.
//   a, b  blocks east and north to the corner;  W, H  blocks east and north to the end
// Pure function. n1, n2, routes before and after the corner;  N, all;  P, chance, %.
export function gridRoutes({ a, b, W, H }) {
  if (!([a, b, W, H].every((x) => Number.isInteger(x) && x >= 0 && x <= 12) && a <= W && b <= H)) throw new RangeError('inputs out of range');
  const c = W - a; const d = H - b; const ways = (n, k) => { let w = 1; for (let i = 1; i <= k; i++) w = (w * (n - k + i)) / i; return Math.round(w); }; const n1 = ways(a + b, a); const n2 = ways(c + d, c); const N = ways(a + b + c + d, a + c); return { c, d, n1, n2, N, P: (100 * n1 * n2) / N };
}
