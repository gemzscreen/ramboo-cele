// L-shaped flood barrier with its base on the wet side, uplift from the full pressure at the wet end to zero below the plate.
//   H  depth of the water, B  length of the base, m;  G  weight of the barrier, kN/m;  u  friction factor
// Pure function. F, push of the water, kN/m;  S, safety against sliding;  b, base for a safety of 1.5, m.
export function floodPanel({ H, B, G, u }) {
  if (!([H, B, G, u].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const F = 4.905 * H * H; return { F, S: (u * (4.905 * H * B + G)) / F, b: ((1.5 * F) / u - G) / (4.905 * H) };
}
