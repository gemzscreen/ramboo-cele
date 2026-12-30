// Mercury barometer read at the foot and at the top of a mountain. Mercury 13 600 kg/m^3.
//   h1, h2  readings, mm;  d  mean density of the air, kg/m^3;  G  gauge reading of a closed rigid tank at the foot, kPa
// Pure function. z, height, m;  p2, pressure at the top, kPa;  G2, gauge reading of the tank at the top, kPa.
export function barometerClimb({ h1, h2, d, G }) {
  if (!([h1, h2, d, G].every((x) => Number.isFinite(x) && x > 0) && h2 < h1)) throw new RangeError('inputs out of range');
  return { z: (13600 * (h1 - h2)) / (1000 * d), p1: 0.133416 * h1, p2: 0.133416 * h2, G2: G + 0.133416 * (h1 - h2) };
}
