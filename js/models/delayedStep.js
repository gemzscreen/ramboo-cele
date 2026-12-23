// Laplace transform of a force P that starts at time a and stays.
// Pure function. F, transform at s;  now, without the delay.
export function delayedStep({ P, a, s }) {
  if (!([P, a, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const now = P / s; return { now, F: now * Math.exp(-a * s) };
}
