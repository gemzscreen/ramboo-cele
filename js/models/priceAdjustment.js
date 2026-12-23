// Price adjustment of a payment from price indices. Fixed part 0.15, labor 0.25, materials 0.45, fuel 0.15.
//   C  value of the work, million pesos;  L, M, F  index now as a percent of the index at the bidding
// Pure function. K;  up, added payment, thousand pesos.
export function priceAdjustment({ C, L, M, F }) {
  if (!([C, L, M, F].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const K = 0.15 + (0.25 * L + 0.45 * M + 0.15 * F) / 100; return { K, up: 1000 * C * (K - 1) };
}
