// Reservoir emptying over a sharp-crested weir as long as the channel is wide (no end contractions), Q = 1.84 L H^1.5.
//   L  length of the crest, m;  H1, H2  first and last head, m;  A  surface area of the reservoir, m^2
// Pure function. Q1 in m^3/s;  Hv, head on a 90 degree V-notch (Q = 1.4 H^2.5) with the same flow, m;  t, minutes with no inflow.
export function weirDrawdown({ L, H1, H2, A }) {
  if (!([L, H1, H2, A].every((x) => Number.isFinite(x) && x > 0) && H2 < H1)) throw new RangeError('inputs out of range');
  const Q1 = 1.84 * L * H1 ** 1.5; return { Q1, Hv: (Q1 / 1.4) ** 0.4, t: ((2 * A) / (1.84 * L)) * (1 / Math.sqrt(H2) - 1 / Math.sqrt(H1)) / 60 };
}
