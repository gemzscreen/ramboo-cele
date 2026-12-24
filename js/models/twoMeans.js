// Time mean speed from the space mean speed and the spread of speeds over the road (Wardrop).
//   vs  space mean speed, s  standard deviation of the speeds over the road, km/h
// Pure function. vt, km/h.
export function twoMeans({ vs, s }) {
  if (!([vs, s].every((x) => Number.isFinite(x) && x > 0) && s < vs)) throw new RangeError('inputs out of range');
  return { vt: vs + (s * s) / vs };
}
