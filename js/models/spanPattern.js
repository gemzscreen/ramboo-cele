// Continuous beam over three spans L1, L2, L1, constant EI, with one load on both outer spans and another on the center span (three-moment equation).
//   L1, L2  m;  wo, wc  loads on the outer spans and the center span, kN/m
// Pure function. M, moment over an inner support (top in tension);  mid, moment in the middle of the center span;  out, largest moment in an outer span, kN m;  A, B, outer and inner reactions, kN.
export function spanPattern({ L1, L2, wo, wc }) {
  if (![L1, L2, wo, wc].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs out of range');
  const M = (wo * L1 ** 3 + wc * L2 ** 3) / (4 * (2 * L1 + 3 * L2)); const A = (wo * L1) / 2 - M / L1; return { M, mid: (wc * L2 * L2) / 8 - M, A, B: wo * L1 - A + (wc * L2) / 2, out: A > 0 ? (A * A) / (2 * wo) : 0 };
}
