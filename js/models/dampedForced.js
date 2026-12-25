// Steady vibration with damping under a force that follows a sine.
//   w  natural circular frequency, p  circular frequency of the force, rad/s;  z  damping ratio;  d  movement under a slow force, um
// Pure function. q, ratio of the frequencies;  y, amplitude, um.
export function dampedForced({ w, p, z, d }) {
  if (!([w, p, z, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = p / w; return { q, y: d / Math.hypot(1 - q * q, 2 * z * q) };
}
