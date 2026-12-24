// Upright wall of a tank with oil on top of water.
//   a  depth of the oil, c  depth of the water, b  length of the wall, m;  s  specific gravity of the oil;  water at 9.81 kN/m^3
// Pure function. F1, force of the oil, F, whole force, kN;  y, depth of the whole force below the surface, m;  pb, pressure at the bottom, kPa.
export function oilOverWaterWall({ a, s, c, b }) {
  if (!([a, s, c, b].every((x) => Number.isFinite(x) && x > 0) && s < 1)) throw new RangeError('inputs out of range');
  const p = 9.81 * s * a; const F1 = (p * a * b) / 2; const F2 = p * c * b; const F3 = (9.81 * c * c * b) / 2; const F = F1 + F2 + F3; return { p, pb: p + 9.81 * c, F1, F2, F3, F, y: ((F1 * 2 * a) / 3 + F2 * (a + c / 2) + F3 * (a + (2 * c) / 3)) / F };
}
