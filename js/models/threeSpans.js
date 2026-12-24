// Continuous beam over three spans L1, L2, L1 with constant EI (three-moment equation).
//   L1, L2  m;  D  dead, W  live load, kN/m
// Pure function. M, moment over an inner support, A, outer reaction, both with all loads on all spans;  mid, moment in the middle of the center span with live load on that span only, kN m, kN.
export function threeSpans({ L1, L2, D, W }) {
  if (!([L1, L2, D, W].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const w = D + W; const k = 4 * (2 * L1 + 3 * L2); const M = (w * (L1 ** 3 + L2 ** 3)) / k; const Mc = (D * L1 ** 3 + w * L2 ** 3) / k; return { w, k, M, A: (w * L1) / 2 - M / L1, Mc, mid: (w * L2 * L2) / 8 - Mc };
}
