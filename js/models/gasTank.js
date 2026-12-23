// Closed tank of gas that warms up.
//   p  gauge pressure, kPa;  T1, T2  temperatures, Celsius;  a  air pressure outside, kPa
// Pure function. p2, new gauge pressure, kPa.
export function gasTank({ p, T1, T2, a }) {
  if (!([p, a].every((x) => Number.isFinite(x) && x > 0) && T1 > -273 && T2 > -273)) throw new RangeError('inputs out of range');
  const abs1 = p + a; const abs2 = (abs1 * (T2 + 273)) / (T1 + 273); return { abs1, abs2, p2: abs2 - a };
}
