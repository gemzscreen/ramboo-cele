// Vibration of hand tools over a day: A = sqrt(sum a^2 t / 8).
//   a1, a2  vibration, m/s^2;  t1  time with the first tool, h;  A  value for 8 h that must not be passed, m/s^2
// Pure function. used, part of the day's dose used by the first tool;  t2, time left for the second, h.
export function vibrationDose({ a1, a2, t1, A }) {
  if (!([a1, a2, t1, A].every((x) => Number.isFinite(x) && x > 0) && a1 * a1 * t1 < 8 * A * A)) throw new RangeError('inputs out of range');
  const used = (a1 * a1 * t1) / (8 * A * A); return { used, t2: (8 * A * A - a1 * a1 * t1) / (a2 * a2), alone: (8 * A * A) / (a2 * a2) };
}
