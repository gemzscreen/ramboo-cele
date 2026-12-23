// Commercial bars to buy when equal pieces are cut from them.
//   S  commercial length, m;  c  piece, m;  n  pieces needed
// Pure function. each, pieces from one bar;  N, bars;  waste, percent of the steel bought that is not used in the n pieces.
export function cutBars({ S, c, n }) {
  if (!([S, c, n].every((x) => Number.isFinite(x) && x > 0) && c <= S)) throw new RangeError('inputs out of range');
  const each = Math.floor(S / c + 1e-9); const N = Math.ceil(n / each - 1e-9); return { each, N, waste: 100 * (1 - (n * c) / (N * S)) };
}
