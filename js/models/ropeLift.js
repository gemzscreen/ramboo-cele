// Load raised by a rope over a pulley: the other end is on a truck that drives away at a steady speed. The rope is upright at the start.
//   h  pulley above the hook of the truck, m;  x  distance driven, m;  v  speed, m/s;  m  load, kg
// Pure function. up, height gained, m;  s, speed of the load, m/s;  a, its acceleration, m/s^2;  T, pull in the rope, kN.
export function ropeLift({ h, x, v, m }) {
  if (!([h, x, v, m].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const r = Math.hypot(h, x); const a = (v * v * h * h) / r ** 3; return { r, up: r - h, s: (v * x) / r, a, T: (m * (9.81 + a)) / 1000 };
}
