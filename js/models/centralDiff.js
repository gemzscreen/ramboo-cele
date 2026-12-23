// Acceleration from three positions at equal times by central differences.
//   s1, s2, s3  m;  h  s
// Pure function. v, speed at the middle, m/s;  a, m/s^2.
export function centralDiff({ s1, s2, s3, h }) {
  if (!([s1, s2, s3].every(Number.isFinite) && [h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { v: (s3 - s1) / (2 * h), a: (s1 - 2 * s2 + s3) / (h * h) };
}
