// Injury severity rate.
//   d  working days lost   W  workers   D  working days in the period   h  hours per day
// Pure function. Rate = days lost x 1 000 000 / employee-hours.
export function injurySeverity({ d, W, D, h }) {
  if (![d, W, D, h].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const hours = W * D * h;
  return { hours, rate: (d * 1e6) / hours };
}
