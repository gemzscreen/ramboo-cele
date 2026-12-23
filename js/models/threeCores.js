// Three cores drilled from doubtful concrete: mean at least 85% and each at least 75% of the specified strength.
//   d  diameter, mm;  k  correction for the length;  P1, P2, P3  kN;  fc  MPa
// Pure function. f1, corrected strength of core 1, MPa;  mean, MPa;  pct, mean in percent of fc;  f3, least strength of core 3 with the first two as tested, MPa;  P3min, kN;  each, true when the limit for one core governs.
export function threeCores({ d, k, P1, P2, P3, fc }) {
  if (!([d, k, P1, P2, P3, fc].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = (Math.PI * d * d) / 4; const s = (P) => (1000 * k * P) / A; const mean = (s(P1) + s(P2) + s(P3)) / 3; const byMean = 2.55 * fc - s(P1) - s(P2); const f3 = Math.max(0.75 * fc, byMean); return { A, f1: s(P1), f2: s(P2), mean, pct: (100 * mean) / fc, byMean, f3, P3min: (f3 * A) / (1000 * k), each: byMean <= 0.75 * fc };
}
