// Elevator car and counterweight on ropes over a drive wheel, for any acceleration. Weights of the ropes and the wheel are neglected.
//   m1  car with load, m2  counterweight, kg;  a  acceleration, upward for the car, m/s^2 (negative: downward);  v  speed for the power, m/s
// Pure function. T1, T2, rope forces at the car and the counterweight, kN;  k, larger over smaller;  N, power to lift the car at the steady speed, kW (negative: the car pulls the motor).
export function liftPair({ m1, m2, a, v }) {
  if (!([m1, m2, v].every((x) => Number.isFinite(x) && x > 0) && Number.isFinite(a) && Math.abs(a) < 9.81)) throw new RangeError('inputs out of range');
  const T1 = (m1 * (9.81 + a)) / 1000; const T2 = (m2 * (9.81 - a)) / 1000; return { T1, T2, k: Math.max(T1, T2) / Math.min(T1, T2), F: Math.abs(T1 - T2), N: ((m1 - m2) * 9.81 * v) / 1000 };
}
