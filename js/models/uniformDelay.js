// Mean uniform delay at a signal.
//   C  cycle, s;  g  effective green, s;  X  flow over capacity
// Pure function. r, red, s;  d, s for each vehicle.
export function uniformDelay({ C, g, X }) {
  if (!([C, g, X].every((x) => Number.isFinite(x) && x > 0) && g < C && X <= 1)) throw new RangeError('inputs out of range');
  return { r: C - g, d: (0.5 * C * (1 - g / C) ** 2) / (1 - (X * g) / C) };
}
