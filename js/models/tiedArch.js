// Parabolic arch with a tie between its ends and a deck on hangers, uniform load. The shortening of the arch and the stretch of the tie are left out.
//   L  span, h  rise, s  spacing of the hangers, m;  w  kN/m
// Pure function. Th, hanger, H, tie, V, support, C, push in the arch at its end, kN.
export function tiedArch({ L, h, w, s }) {
  if (!([L, h, w, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const H = (w * L * L) / (8 * h); const V = (w * L) / 2; return { Th: w * s, H, V, C: Math.hypot(H, V) };
}
