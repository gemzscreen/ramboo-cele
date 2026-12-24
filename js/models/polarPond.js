// Area inside the curve r = a + b cos(theta), with b not larger than a.
//   a, b  m
// Pure function. S, m^2.
export function polarPond({ a, b }) {
  if (!([a, b].every((x) => Number.isFinite(x) && x > 0) && b <= a)) throw new RangeError('inputs out of range');
  return { S: Math.PI * (a * a + (b * b) / 2) };
}
