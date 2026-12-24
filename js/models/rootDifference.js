// Limit of sqrt(x^2 + ax + c) - x as x grows without bound.
//   a  m, c  m^2
// Pure function. L, limit, m;  far, value at x = 1 000 000(a + sqrt c), m.
export function rootDifference({ a, c }) {
  if (!([a, c].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const x = 1e6 * (a + Math.sqrt(c)); return { L: a / 2, far: Math.sqrt(x * x + a * x + c) - x };
}
