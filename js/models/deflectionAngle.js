// Deflection angle at the PC to a point on a circular curve.
//   R  radius (m)   s  arc length from the PC (m)
// Pure function. Half of the central angle.
export function deflectionAngle({ R, s }) {
  if (![R, s].every((x) => Number.isFinite(x) && x > 0) || s >= Math.PI * R) throw new RangeError('invalid input');
  const central = (s / R) * (180 / Math.PI);
  return { central, deflect: central / 2, chord: 2 * R * Math.sin(s / R / 2) };
}
