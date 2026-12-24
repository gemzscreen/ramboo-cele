// Open tank of water pulled up a ramp with a steady acceleration. Its bottom lies along the ramp.
//   q  ramp, degrees;  a  acceleration along it, m/s^2;  d  depth square to the bottom, L  length of the tank along the ramp, m
// Pure function. s, slope of the water surface to the level, degrees;  p, pressure on the bottom below d, dp, pressure at the lower end of the bottom minus the upper end, kPa.
export function rampTank({ q, a, d, L }) {
  if (!([q, a, d, L].every((x) => Number.isFinite(x) && x > 0) && q < 60)) throw new RangeError('inputs out of range');
  const t = (q * Math.PI) / 180; const s = Math.atan((a * Math.cos(t)) / (9.81 + a * Math.sin(t))); return { s: (s * 180) / Math.PI, p: 9.81 * Math.cos(t) * d, dp: L * (a + 9.81 * Math.sin(t)) };
}
