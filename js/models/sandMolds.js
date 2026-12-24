// Relative density of sand from its loosest and densest state in one mold.
//   V  mold, cm^3;  ml, md  dry sand that fills it loose and dense, kg;  G  specific gravity;  g  moist unit weight in the field, kN/m^3;  w  water content, %
// Pure function. ex, en, void ratios loose and dense;  gd, dry unit weight in the field, kN/m^3;  e, void ratio in the field;  D, relative density, %.
export function sandMolds({ V, ml, md, G, g, w }) {
  if (!([V, ml, md, G, g, w].every((x) => Number.isFinite(x) && x > 0) && ml < md)) throw new RangeError('inputs out of range');
  const e0 = (m) => (G * V) / (1000 * m) - 1; const ex = e0(ml); const en = e0(md); const gd = g / (1 + w / 100); const e = (G * 9.81) / gd - 1; return { ex, en, gd, e, D: (100 * (ex - e)) / (ex - en) };
}
