// Volume under z = H(1 - r^2/R^2) between two circles, by polar coordinates.
//   H, R  height at the middle and outer radius, a  inner radius, m
// Pure function. V;  all, whole heap;  core, inside the inner circle, m^3.
export function ringUnderDome({ H, R, a }) {
  if (!([H, R].every((x) => Number.isFinite(x) && x > 0) && a >= 0 && a < R)) throw new RangeError('inputs out of range');
  const all = (Math.PI * H * R * R) / 2; const V = (Math.PI * H * (R * R - a * a) ** 2) / (2 * R * R); return { V, all, core: all - V };
}
