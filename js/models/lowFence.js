// Outlier limits by the quartiles: 1.5 times the middle spread below the first and above the third.
//   a  first, b  third quartile
// Pure function. d, middle spread;  lo, hi, limits.
export function lowFence({ a, b }) {
  if (!([a, b].every((x) => Number.isFinite(x) && x > 0) && b > a)) throw new RangeError('inputs out of range');
  const d = b - a; return { d, lo: a - 1.5 * d, hi: b + 1.5 * d };
}
