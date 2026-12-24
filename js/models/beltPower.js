// Belt that takes gravel from a hopper at rest and lifts it.
//   q  gravel, t/h;  v  belt speed, m/s;  h  lift, m;  e  efficiency, %
// Pure function. m, kg/s;  P, power into the motor, kW.
export function beltPower({ q, v, h, e }) {
  if (!([q, v, h, e].every((x) => Number.isFinite(x) && x > 0) && e <= 100)) throw new RangeError('inputs out of range');
  const m = q / 3.6; return { m, F: m * v, P: (m * (9.81 * h + v * v)) / 10 / e };
}
