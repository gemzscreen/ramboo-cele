// Energy that a flywheel gives while it slows down.
//   m  kg;  k  radius of gyration, m;  n1, n2  rpm before and after
// Pure function. I, kg.m^2;  w1, w2, rad/s;  E, kJ.
export function flywheelEnergy({ m, k, n1, n2 }) {
  if (!([m, k, n1].every((x) => Number.isFinite(x) && x > 0) && n2 >= 0 && n2 < n1)) throw new RangeError('inputs out of range');
  const I = m * k * k; const w1 = (n1 * Math.PI) / 30; const w2 = (n2 * Math.PI) / 30; return { I, w1, w2, E: (I * (w1 * w1 - w2 * w2)) / 2000 };
}
