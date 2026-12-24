// Elevator car and counterweight on a rope over a drive wheel. Weights of the rope and the wheel are neglected.
//   m1  car, m2  counterweight, kg;  a  upward acceleration, m/s^2;  D  wheel, m;  v  speed, m/s;  n  efficiency, %
// Pure function. T1, T2, rope forces at the car and at the counterweight, kN;  Q, torque on the wheel, kN m;  N, motor power at steady speed, kW.
export function elevatorDrive({ m1, m2, a, D, v, n }) {
  if (!([m1, m2, a, D, v, n].every((x) => Number.isFinite(x) && x > 0) && m2 < m1 && n <= 100)) throw new RangeError('inputs out of range');
  const T1 = (m1 * (9.81 + a)) / 1000; const T2 = (m2 * (9.81 - a)) / 1000; return { T1, T2, Q: ((T1 - T2) * D) / 2, N: ((m1 - m2) * 9.81 * v) / (10 * n) };
}
