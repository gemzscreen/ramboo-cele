// Rectangular crane barge in sea water (10.05 kN/m^3) with a load that hangs from the tip of the boom.
//   L, B  m;  W  barge with crane, kN;  KG  its center of gravity above the bottom, m;  w  load, kN;  z  tip of the boom above the bottom, x  its distance from the center line, m
// Pure function. T, draft with the load, GM, m;  q, heel, degrees (small angles).
export function craneBarge({ L, B, W, KG, w, z, x }) {
  if (!([L, B, W, KG, w, z, x].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const T = (W + w) / (10.05 * L * B); const KB = T / 2; const BM = (B * B) / (12 * T); const G = (W * KG + w * z) / (W + w); const GM = KB + BM - G; if (GM <= 0) throw new RangeError('the barge is not stable'); return { T, KB, BM, G, GM, q: (Math.atan((w * x) / ((W + w) * GM)) * 180) / Math.PI };
}
