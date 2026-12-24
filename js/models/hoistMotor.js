// Material hoist with a counterweight, speeding up on its way up.
//   M  loaded cage, C  counterweight, kg;  a  acceleration, m/s^2;  v  speed at that moment, m/s;  e  efficiency, %
// Pure function. T1, pull of the rope on the cage, T2, on the counterweight, N;  P, motor power, kW.
export function hoistMotor({ M, C, a, v, e }) {
  if (!([M, C, a, v, e].every((x) => Number.isFinite(x) && x > 0) && e <= 100 && M > C && a < 9.81)) throw new RangeError('inputs out of range');
  const T1 = M * (9.81 + a); const T2 = C * (9.81 - a); return { T1, T2, P: ((T1 - T2) * v) / (10 * e) };
}
