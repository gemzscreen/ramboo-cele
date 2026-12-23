// Sieve test of a coarse soil with plastic fines, for the Unified system.
//   Mt  dry mass of the sample, g;  M4  retained on the No. 4 sieve, g;  M2  passing it and retained on the No. 200 sieve, g;  LL  liquid limit of the fines, percent
// Pure function. fines, coarse, gravel, sand, percent of the sample;  share, gravel in the coarse part, percent;  pA, plasticity index on the A-line.
export function coarseSoil({ Mt, M4, M2, LL }) {
  if (!([Mt, M4, M2, LL].every((x) => Number.isFinite(x) && x > 0) && M4 + M2 < Mt && LL > 20)) throw new RangeError('inputs out of range');
  const c = M4 + M2; return { fines: (100 * (Mt - c)) / Mt, coarse: (100 * c) / Mt, gravel: (100 * M4) / Mt, sand: (100 * M2) / Mt, share: (100 * M4) / c, pA: 0.73 * (LL - 20) };
}
