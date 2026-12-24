// Lintel over an opening that carries a triangle of wall with 45 degree sides, and its own uniform load.
//   L  span, m;  t  wall, d  effective depth, mm;  g  wall, kN/m^3;  w0  own weight, kN/m;  fs  allowable steel stress, MPa;  j = 0.9
// Pure function. W, weight of the triangle, kN;  M, largest moment, kN m;  As, steel, mm^2.
export function masonryLintel({ L, t, g, w0, d, fs }) {
  if (!([L, t, g, w0, d, fs].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const W = (g * (t / 1000) * L * L) / 4; const M1 = (W * L) / 6; const M2 = (w0 * L * L) / 8; return { W, M1, M2, M: M1 + M2, As: (1e6 * (M1 + M2)) / (0.9 * fs * d) };
}
