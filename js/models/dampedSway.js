// y'' + a y' + b y = 0 with little damping.
// Pure function. wd, damped circular frequency, rad/s;  T, time of one full swing, s.
export function dampedSway({ a, b }) {
  if (!([a, b].every((x) => Number.isFinite(x) && x > 0) && 4 * b > a * a)) throw new RangeError('inputs out of range');
  const wd = Math.sqrt(b - (a * a) / 4); return { wd, T: (2 * Math.PI) / wd };
}
