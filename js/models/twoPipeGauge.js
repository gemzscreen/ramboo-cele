// Mercury U-tube between a water pipe A and an oil pipe B that is higher.
//   a  mercury surface on the side of A below the center of A, z  center of B above the center of A, h  mercury on the side of B above the other surface, m;  s  specific gravity of the oil;  pB, kPa;  dp  later rise of the pressure in A, kPa
// Pure function. d, pressure of A less that of B, pA, kPa;  x, travel of each mercury surface, h2, new reading, m.
export function twoPipeGauge({ a, z, h, s, pB, dp }) {
  if (!([a, z, h, s, pB, dp].every((x) => Number.isFinite(x) && x > 0) && a + z > h)) throw new RangeError('inputs out of range');
  const d = 9.81 * (13.6 * h + s * (a + z - h) - a); const x = dp / (9.81 * (26.2 - s)); return { d, pA: pB + d, x, h2: h + 2 * x };
}
