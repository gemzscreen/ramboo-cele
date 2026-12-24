// Lawn sprinkler with two arms; the nozzles at their ends point square to the arms, in the plane of turning.
//   Q  whole flow, L/s;  d  nozzle, mm;  R  arm, m;  f  friction in the bearing, N m
// Pure function. V, speed of the jets from the nozzles, m/s;  T, torque that keeps the arms still, N m;  s, turns per minute with the friction, s0, without it.
export function armSprinkler({ Q, d, R, f }) {
  if (!([Q, d, R, f].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const V = (2000 * Q) / (Math.PI * d * d); const T = Q * V * R; if (f >= T) throw new RangeError('the arms do not turn'); const c = 30 / Math.PI; return { V, T, s: (c * (V - f / (Q * R))) / R, s0: (c * V) / R };
}
