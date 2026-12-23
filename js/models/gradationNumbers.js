// Numbers used to classify a clean coarse-grained soil in the Unified system.
//   D10, D30, D60  grain sizes, mm;  F4, F200  percent passing the No. 4 and No. 200 sieves;  C  Hazen coefficient
// Pure function. Cu, Cc; gravel is the part of the coarse fraction kept on the No. 4 sieve, %; symbol for less than 5% fines; k in cm/s (Hazen).
export function gradationNumbers({ D10, D30, D60, F4, F200, C }) {
  if (![D10, D30, D60, F4, F200, C].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(D10 <= D30 && D30 <= D60 && F200 < F4 && F4 <= 100)) throw new RangeError('sizes and percentages must be in order');
  const Cu = D60 / D10; const Cc = (D30 * D30) / (D10 * D60); const gravel = (100 * (100 - F4)) / (100 - F200);
  const isGravel = gravel > 50; const well = Cu >= (isGravel ? 4 : 6) && Cc >= 1 && Cc <= 3;
  return { Cu, Cc, k: C * D10 * D10, gravel, isGravel, well, symbol: (isGravel ? 'G' : 'S') + (well ? 'W' : 'P') };
}
