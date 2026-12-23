// Gravity wall of plain concrete: vertical back, sloping face, smooth, on a horizontal base.
//   H  height, m;  a  top, b  base width, m;  g  unit weight of the backfill, kN/m^3;  f  friction angle, degrees;  concrete 24 kN/m^3
// Pure function. Pa, kN/m;  W;  x, resultant from the toe, m;  e, eccentricity toward the toe, m;  toe, heel, base pressures, kPa, by q = (W/b)(1 +- 6e/b), or 2W/(3x) when part of the base lifts.
export function plainWall({ H, a, b, g, f }) {
  if (!([H, a, b, g, f].every((x) => Number.isFinite(x) && x > 0) && b > a && f < 60)) throw new RangeError('inputs out of range');
  const Ka = Math.tan(((45 - f / 2) * Math.PI) / 180) ** 2; const Pa = (Ka * g * H * H) / 2; const w1 = 24 * a * H; const w2 = (24 * (b - a) * H) / 2; const W = w1 + w2; const Mr = w1 * (b - a / 2) + w2 * ((2 * (b - a)) / 3); const Mo = (Pa * H) / 3; const x = (Mr - Mo) / W; const e = b / 2 - x; const lifts = e > b / 6; return { Ka, Pa, w1, w2, W, Mr, Mo, x, e, lifts, toe: lifts ? (2 * W) / (3 * x) : (W / b) * (1 + (6 * e) / b), heel: lifts ? 0 : (W / b) * (1 - (6 * e) / b) };
}
