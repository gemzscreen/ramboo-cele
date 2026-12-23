// Clear distance inside a horizontal curve for a given sight distance along the center of the inside lane.
//   S  sight distance, not longer than the curve, m;  R  radius of the center of the inside lane, m
// Pure function. m from the exact arc formula and approx from S^2/(8R), both in m.
export function curveClearance({ S, R }) {
  if (![S, R].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const half = S / (2 * R); if (!(half < Math.PI / 2)) throw new RangeError('sight distance too long'); return { m: R * (1 - Math.cos(half)), approx: (S * S) / (8 * R), angle: (half * 180) / Math.PI };
}
