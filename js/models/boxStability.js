// Stability of a box-shaped hull floating upright.
//   B  beam (m)   d  draft (m)   KG  height of the centre of gravity above the keel (m)
// Pure function. Heights in m above the keel; GM > 0 means that the hull is stable.
export function boxStability({ B, d, KG }) {
  if (![B, d, KG].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid hull input');
  const KB = d / 2; const BM = (B * B) / (12 * d); const KM = KB + BM;
  return { KB, BM, KM, GM: KM - KG };
}
