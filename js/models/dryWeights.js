// Relative density of a sand fill from dry unit weights.
//   a, b  dry unit weight of the loosest and densest state, g  moist unit weight in the fill, kN/m^3;  w  water content, D  wanted relative density, percent
// Pure function. d, dry unit weight in the fill, t, dry unit weight wanted, kN/m^3;  R, relative density, C, share of the densest state, percent.
export function dryWeights({ a, b, g, w, D }) {
  if (!([a, b, g, w, D].every((x) => Number.isFinite(x) && x > 0) && a < b)) throw new RangeError('inputs out of range');
  const d = g / (1 + w / 100); if (d < a || d > b) throw new RangeError('outside the two states'); return { d, R: (100 * b * (d - a)) / (d * (b - a)), C: (100 * d) / b, t: (a * b) / (b - (D / 100) * (b - a)) };
}
