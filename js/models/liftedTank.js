// Open tank of water in a hoist and on a ramp.
//   h  depth, m;  a  acceleration, m/s^2;  th  slope of the ramp, degrees
// Pure function. up, down  pressure at the bottom while it speeds up going up, or going down, kPa;  tilt  of the surface from the level while it speeds up along the ramp, degrees.
export function liftedTank({ h, a, th }) {
  if (!([h, a, th].every((x) => Number.isFinite(x) && x > 0) && a < 9.81 && th < 60)) throw new RangeError('inputs out of range');
  const t = (th * Math.PI) / 180; const ax = a * Math.cos(t); const ay = a * Math.sin(t); return { up: h * (9.81 + a), down: h * (9.81 - a), ax, ay, tilt: (Math.atan(ax / (9.81 + ay)) * 180) / Math.PI };
}
