// Activity that starts late and takes longer than planned.
//   E  early start (end of that day), d  duration, F  late finish, s  days that it starts late, x  days that it takes longer
// Pure function. T, total float, Z, delay of the project, days (0 or more).
export function floatEater({ E, d, F, s, x }) {
  if (!([E, d, F, s, x].every((q) => Number.isFinite(q) && q >= 0) && F >= E + d)) throw new RangeError('inputs out of range');
  const T = F - E - d; return { T, Z: Math.max(0, s + x - T) };
}
