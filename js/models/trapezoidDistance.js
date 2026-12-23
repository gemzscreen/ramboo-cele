// Distance from speeds read at equal intervals, by the trapezoidal rule; the vehicle starts from rest.
//   h  interval, s;  v1 to v4  speeds at the ends of the intervals, m/s
// Pure function. d in m; simpson is the same by Simpson's one-third rule.
export function trapezoidDistance({ h, v1, v2, v3, v4 }) {
  if (![h, v1, v2, v3, v4].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  return { d: h * (v1 + v2 + v3 + v4 / 2), left: h * (v1 + v2 + v3), right: h * (v1 + v2 + v3 + v4), simpson: (h / 3) * (4 * v1 + 2 * v2 + 4 * v3 + v4) };
}
