// Brake disk of a winch with friction linings on both faces, even pressure.
//   R, r  outer and inner radius of the linings, mm;  m  friction;  P  force of the springs, kN;  d  radius of the drum, mm
// Pure function. q, pressure, kPa;  e, mean friction radius, mm;  T, torque of two faces, kN m;  W, load that the brake can just hold, kN.
export function diskBrake({ R, r, m, P, d }) {
  if (!([R, r, m, P, d].every((x) => Number.isFinite(x) && x > 0) && r < R)) throw new RangeError('inputs out of range');
  const q = (1e6 * P) / (Math.PI * (R * R - r * r)); const e = (2 * (R ** 3 - r ** 3)) / (3 * (R * R - r * r)); const T = (2 * m * P * e) / 1000; return { q, e, T, W: (1000 * T) / d };
}
