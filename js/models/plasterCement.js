// Cement for plastering both faces of a wall.
//   L, H  wall, m;  Ao  opening, m^2;  t  plaster, mm;  q  bags for a cubic meter of mortar;  w  waste, percent
// Pure function. A, area of both faces, m^2;  V, mortar with waste, m^3;  bags, before rounding up.
export function plasterCement({ L, H, Ao, t, q, w }) {
  if (!([L, H, t, q].every((x) => Number.isFinite(x) && x > 0) && Ao >= 0 && w >= 0 && Ao < L * H)) throw new RangeError('inputs out of range');
  const A = 2 * (L * H - Ao); const V = (A * t * (1 + w / 100)) / 1000; return { A, V, bags: V * q };
}
