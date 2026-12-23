// Factored loads of a roof beam in the NSCP 2015 strength combinations with roof live load and wind.
//   s  spacing, m;  L  span, m;  D, Lr, kPa;  W  wind pressing down, U  wind lifting, kPa, both at strength level
// Pure function. c1 = 1.4D, c2 = 1.2D + 1.6Lr + 0.5W, c3 = 1.2D + 1.0W + 0.5Lr, kPa;  w, governing, kN/m;  M, kN m;  up, net uplift 1.0U - 0.9D, kN/m.
export function roofBeamLoads({ s, L, D, Lr, W, U }) {
  if (!([s, L, D, Lr, W, U].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const c1 = 1.4 * D; const c2 = 1.2 * D + 1.6 * Lr + 0.5 * W; const c3 = 1.2 * D + W + 0.5 * Lr; const w = s * Math.max(c1, c2, c3); return { c1, c2, c3, w, M: (w * L * L) / 8, up: s * (U - 0.9 * D) };
}
