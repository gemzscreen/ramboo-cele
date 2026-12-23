// Car on a banked highway curve, highway-design form e + f = V^2/(127R).
//   V  speed, km/h;  R  radius, m;  e  superelevation, percent;  f  side friction that tires and road can give
// Pure function. pull = V^2/(127R);  need, side friction needed (negative: the car wants to slide in);  free, speed that needs none;  top, low, speeds at which it slides out and in, km/h.
export function carOnCurve({ V, R, e, f }) {
  if (!([V, R, f].every((x) => Number.isFinite(x) && x > 0) && Number.isFinite(e) && e >= 0)) throw new RangeError('inputs out of range');
  const s = e / 100; const pull = (V * V) / (127 * R); return { pull, need: pull - s, free: Math.sqrt(127 * R * s), top: Math.sqrt(127 * R * (s + f)), low: Math.sqrt(127 * R * Math.max(0, s - f)) };
}
