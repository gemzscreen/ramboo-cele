// Square lattice tower with upright legs, wind force at the top at a right angle to a face, tension diagonals.
//   F  wind force, G  weight, kN;  h  height, b  side of the square, a  height of a panel, m;  s  wanted safety against uplift
// Pure function. U, uplift of a windward leg, T, tension in a diagonal, kN;  V, concrete for a leg, m^3.
export function latticeTower({ F, h, b, a, G, s }) {
  if (!([F, h, b, a, G, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const U = (F * h) / (2 * b) - G / 4;
  if (!(U > 0)) throw new RangeError('no uplift');
  return { U, T: (F * Math.hypot(a, b)) / (2 * b), V: (s * U) / 24 };
}
