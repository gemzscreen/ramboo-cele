// Hydraulic fill: sand pumped with fresh water, all sand stays, the voids of the fill stay full of water.
//   r  density of the mix, d  dry density of the fill, t/m^3;  G  specific gravity of the grains;  V  fill, m^3;  q  pump, m^3 of mix an hour
// Pure function. s, dry sand in 1 m^3 of mix, kg;  m, mix pumped, m^3;  t, time, h;  w, water that runs off, thousand m^3.
export function dredgedFill({ r, G, d, V, q }) {
  if (!([r, G, d, V, q].every((x) => Number.isFinite(x) && x > 0) && G > 1 && r > 1 && r < 1 + d * (1 - 1 / G))) throw new RangeError('inputs out of range');
  const s = (1000 * (r - 1) * G) / (G - 1); const m = (1000 * V * d) / s; return { s, m, t: m / q, w: (m - V) / 1000 };
}
