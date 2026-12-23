// Limit of (1 - cos ax)/(b x^2) as x goes to 0.
// Pure function. L = a^2/(2b).
export function cosineLimit({ a, b }) {
  if (!([a, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { L: (a * a) / (2 * b) };
}
