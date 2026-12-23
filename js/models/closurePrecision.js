// Traverse that does not close: linear error and relative precision.
//   lat, dep  sums of latitudes and departures, m;  P  perimeter, m
// Pure function. e, m;  N, precision 1 : N.
export function closurePrecision({ lat, dep, P }) {
  if (!([lat, dep, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const e = Math.hypot(lat, dep); return { e, N: P / e };
}
