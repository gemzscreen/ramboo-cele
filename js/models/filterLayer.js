// Filter behind a wall: D15 of the filter at most 4 D85 and at least 4 D15 of the soil. Hazen, k = 0.01 D10^2 with k in m/s and D10 in mm.
//   D85, D15  of the soil, mm;  D10  of the filter, mm;  t  layer, mm;  i  hydraulic gradient
// Pure function. top, low, limits of D15 of the filter, mm;  k, m/s;  q, m^3 a day for each meter of the layer.
export function filterLayer({ D85, D15, D10, t, i }) {
  if (!([D85, D15, D10, t, i].every((x) => Number.isFinite(x) && x > 0) && D85 > D15)) throw new RangeError('inputs out of range');
  const k = 0.01 * D10 * D10; return { top: 4 * D85, low: 4 * D15, k, q: (86400 * k * i * t) / 1000 };
}
