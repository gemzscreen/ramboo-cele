// Current in a lifting magnet after the switch is closed: L di/dt + R i = U.
//   U  volts;  R  ohms;  L  henries;  p  share of the final current, %
// Pure function. I, final current, A;  T, time constant, t, time to reach the share, s.
export function liftMagnet({ U, R, L, p }) {
  if (!([U, R, L, p].every((x) => Number.isFinite(x) && x > 0) && p < 100)) throw new RangeError('inputs out of range');
  return { I: U / R, T: L / R, t: (-L / R) * Math.log(1 - p / 100) };
}
