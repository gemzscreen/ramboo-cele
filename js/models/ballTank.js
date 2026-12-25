// Water that rises in a spherical tank.
//   D  inside diameter, h  depth of the water, m;  q  flow, m^3/h
// Pure function. v, rate of rise, mm/min.
export function ballTank({ D, h, q }) {
  if (!([D, h, q].every((x) => Number.isFinite(x) && x > 0) && h < D)) throw new RangeError('inputs out of range');
  return { v: (1000 * q) / 60 / (Math.PI * h * (D - h)) };
}
