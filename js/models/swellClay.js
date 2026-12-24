// Saturated clay that takes up water and swells, still saturated.
//   Gs;  w1, w2  water content before and after, %
// Pure function. e1, e2, void ratios;  dV, growth of the volume, %;  g1, g2, unit weights, kN/m^3 (water 9.81).
export function swellClay({ Gs, w1, w2 }) {
  if (!([Gs, w1, w2].every((x) => Number.isFinite(x) && x > 0) && w2 > w1)) throw new RangeError('inputs out of range');
  const e1 = (Gs * w1) / 100; const e2 = (Gs * w2) / 100; const g = (e) => ((Gs + e) * 9.81) / (1 + e); return { e1, e2, dV: (100 * (e2 - e1)) / (1 + e1), g1: g(e1), g2: g(e2) };
}
