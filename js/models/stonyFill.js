// Fill with stones that were left out of the laboratory compaction test.
//   p  stones, % of the dry mass;  gf  largest dry unit weight of the finer part, kN/m^3, wf  its best water content, %;  G  specific gravity, ws  water content of the stones, %;  gd  dry unit weight in the field, kN/m^3
// Pure function. g, largest dry unit weight with the stones, kN/m^3;  w, best water content with them, R, relative compaction, %.
export function stonyFill({ p, gf, wf, G, ws, gd }) {
  if (!([p, gf, wf, G, ws, gd].every((x) => Number.isFinite(x) && x > 0) && p < 60 && gf < 9.81 * G)) throw new RangeError('inputs out of range');
  const g = 100 / (p / (9.81 * G) + (100 - p) / gf); return { g, w: (p * ws + (100 - p) * wf) / 100, R: (100 * gd) / g };
}
