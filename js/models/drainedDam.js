// Uplift below a dam with a line of drains, no water on the dry side.
//   H  water depth, B  base, d  distance of the drains from the heel, m;  k  pressure left at the drains, percent of that at the heel;  W  weight of the dam, kN per m;  f  friction
// Pure function. U, uplift without drains, D, with drains, E, push of the water, kN per m;  S, safety against sliding with drains, Z, without.
export function drainedDam({ H, B, d, k, W, f }) {
  if (!([H, B, d, k, W, f].every((x) => Number.isFinite(x) && x > 0) && d < B && k < 100)) throw new RangeError('inputs out of range');
  const p = 9.81 * H; const U = (p * B) / 2; const D = (p * (d + (k / 100) * B)) / 2; const E = (p * H) / 2; return { p, U, D, E, S: (f * (W - D)) / E, Z: (f * (W - U)) / E };
}
