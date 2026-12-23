// Open rectangular tank of liquid with a constant horizontal acceleration along its length.
//   L  length, m;  H  wall height, m;  d  depth at rest, m;  a  m/s^2
// Pure function. Slope in degrees; amax is the acceleration at which the liquid reaches the top of the rear wall.
export function tankAcceleration({ L, H, d, a, g = 9.81 }) {
  if (![L, H, d, a, g].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(d < H && d >= H / 2)) throw new RangeError('the depth must be between half the wall and the full wall');
  const rise = (a * L) / (2 * g);
  if (!(rise <= H - d + 1e-12)) throw new RangeError('the liquid spills');
  return { angle: (Math.atan(a / g) * 180) / Math.PI, rise, rear: d + rise, front: d - rise, amax: (2 * g * (H - d)) / L };
}
