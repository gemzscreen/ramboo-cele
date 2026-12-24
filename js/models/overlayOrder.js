// Hot mix to order for a new layer over an old rutted road.
//   L  km;  W  m;  t  new layer, r  average fill of the ruts, mm;  d  density in place, t/m^3;  w  waste, percent
// Pure function. A, area, m^2;  V, volume in place, m^3;  T, tonnes to order.
export function overlayOrder({ L, W, t, r, d, w }) {
  if (!([L, W, t, r, d, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = 1000 * L * W; const V = (A * (t + r)) / 1000; return { A, V, T: V * d * (1 + w / 100) };
}
