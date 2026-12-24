// Stones on the bed of a wide river: shear stress g y S, stone starts to move at 0.047 (G - 1) g d.
//   y  depth, m;  S  fall, m per km;  G  specific gravity of the stone;  d  size of the stones used, mm
// Pure function. t, shear stress on the bed, Pa;  dm, smallest stone that stays, mm;  ym, depth at which stones of size d start to move, m.
export function riverStones({ y, S, G, d }) {
  if (!([y, S, G, d].every((x) => Number.isFinite(x) && x > 0) && G > 1)) throw new RangeError('inputs out of range');
  return { t: 9.81 * y * S, dm: (y * S) / (0.047 * (G - 1)), ym: (0.047 * (G - 1) * d) / S };
}
