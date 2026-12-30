// Dike of sandbags with equal side slopes, a plastic sheet on the wet side, no uplift.
//   b, B  widths at the top and the base, H  height, y  water depth, m;  g  unit weight of the bags, kN/m^3;  f  friction at the base
// Pure function, for one meter. E, push of the water, W, weight of the bags, Y, weight of the water on the slope, V, all downward, kN;  k, safety against sliding;  x, distance of the resultant from the dry toe, m.
export function bagDike({ b, B, H, y, g, f }) {
  if (!([b, B, H, y, g, f].every((x) => Number.isFinite(x) && x > 0) && b < B && y <= H)) throw new RangeError('inputs out of range');
  const n = (B - b) / 2 / H; const E = (9.81 * y * y) / 2; const W = (g * H * (b + B)) / 2; const Y = E * n; const V = W + Y; const M = (W * B) / 2 + Y * (B - (n * y) / 3) - (E * y) / 3; return { n, E, W, Y, V, k: (f * V) / E, x: M / V };
}
