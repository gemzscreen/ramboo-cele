// Simple beam AB that goes on past B to a free end. A uniform load may cover any parts, and one load may stand anywhere.
//   L  span AB, c  overhang, m;  w  kN/m;  P  kN
// Pure function. RB, largest reaction at B, kN;  up, largest uplift at A, kN;  Mp, largest positive moment at the middle of AB, Mn, largest negative moment at B, kN.m.
export function loadedOverhang({ L, c, w, P }) {
  if (!([L, c, w, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { RB: (w * (L + c) ** 2) / (2 * L) + (P * (L + c)) / L, up: (w * c * c) / (2 * L) + (P * c) / L, Mp: (w * L * L) / 8 + (P * L) / 4, Mn: (w * c * c) / 2 + P * c };
}
