// Stadia constant from known distances, then used for a new sight, level sights, no additive constant.
//   D  known distance, m;  i  intercept at it, x  intercept of the new sight, m
// Pure function. K;  d, new distance, m.
export function stadiaConstant({ D, i, x }) {
  if (!([D, i, x].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { K: D / i, d: (D * x) / i };
}
