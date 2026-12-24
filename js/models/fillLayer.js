// Layer of fill that comes loose on trucks and is rolled.
//   t  rolled layer, mm;  gm  largest dry unit weight in the laboratory, gl  dry unit weight on the truck and when spread, kN/m^3;  R  relative compaction, %;  w  strip, m;  V  load, m^3;  w1, w2  water content now and wanted, %
// Pure function. gd, dry unit weight wanted, kN/m^3;  tl, loose layer, mm;  s, spacing of the loads, m;  L, water for a load, litres.
export function fillLayer({ t, gm, gl, R, w, V, w1, w2 }) {
  if (!([t, gm, gl, R, w, V, w1, w2].every((x) => Number.isFinite(x) && x > 0) && w2 > w1)) throw new RangeError('inputs out of range');
  const gd = (R * gm) / 100; const tl = (t * gd) / gl; const Wd = gl * V; return { gd, tl, s: (1000 * V) / (w * tl), Wd, L: ((w2 - w1) * Wd * 10) / 9.81 };
}
