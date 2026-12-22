// Disabling-injury frequency rate.
//   n  disabling injuries in the period     W  average number of workers
//   h  hours worked per worker per day      D  working days in the period
// Pure function. Rate = injuries x 1 000 000 / employee-hours of exposure.
export function injuryFrequency({ n, W, h, D }) {
  if (![n, W, h, D].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('all inputs must be positive numbers');
  const hours = W * h * D;
  return { hours, rate: (n * 1e6) / hours };
}
