// Jet from a small hole in the side of a tank that stands above the ground, air resistance neglected.
//   H  water depth, y  hole above the bottom of the tank, a  bottom above the ground, m;  Cv  velocity coefficient
// Pure function. v, m/s;  t, time in the air, s;  X, where it lands, m from the wall;  best, height of the hole for the farthest jet;  Xbest, m;  twin, other hole with the same reach, or null;  at(z), distance out when the jet is at z above the ground.
export function holeInTank({ H, y, a, Cv }) {
  if (!([H, Cv].every((q) => Number.isFinite(q) && q > 0) && Cv <= 1 && a >= 0 && y >= 0 && y <= H + 1e-9)) throw new RangeError('inputs out of range');
  const g = 9.81; const reach = (z) => 2 * Cv * Math.sqrt(Math.max(0, H - z) * (z + a)); const v = Cv * Math.sqrt(2 * g * Math.max(0, H - y)); const best = Math.max(0, (H - a) / 2); const other = H - a - y;
  return { v, t: Math.sqrt((2 * (y + a)) / g), X: reach(y), best, Xbest: reach(best), twin: other >= 0 && Math.abs(other - y) > 0.02 ? other : null, at: (z) => v * Math.sqrt((2 * Math.max(0, y + a - z)) / g), reach };
}
