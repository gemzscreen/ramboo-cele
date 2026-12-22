// Solid disk started from rest by a constant torque.
//   m  mass (kg)   R  radius (m)   Tq  torque (N.m)   N  final speed (rev/min)
// Pure function. I = m R^2 / 2.
export function flywheelSpinUp({ m, R, Tq, N }) {
  if (![m, R, Tq, N].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const I = 0.5 * m * R * R; const alpha = Tq / I; const w = (2 * Math.PI * N) / 60;
  return { I, alpha, w, t: w / alpha };
}
