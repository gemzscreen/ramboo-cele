// Depth of a crack at the surface of concrete from the travel time of a sound pulse.
//   x  distance of each probe from the crack, mm;  tc  time across the crack, ts  time over the same distance in sound concrete, microseconds
// Pure function. h, depth of the crack, mm;  v, speed of the pulse, km/s.
export function crackPulse({ x, tc, ts }) {
  if (!([x, tc, ts].every((x) => Number.isFinite(x) && x > 0) && tc > ts)) throw new RangeError('inputs out of range');
  return { h: x * Math.sqrt((tc / ts) ** 2 - 1), v: (2 * x) / ts };
}
