// Strip footing on sand and silt with phi = 30 degrees: how the water table changes the ultimate bearing capacity.
//   B, D  width and depth, m;  g, gsat  moist and saturated unit weight, kN/m^3;  c  cohesion, kPa
// Terzaghi, general shear, Nc = 37.2, Nq = 22.5, Ng = 19.7. Pure function. deep, base and top: water far below, at the base, at the surface; kPa.
export function footingWater({ B, D, g, gsat, c }) {
  if (!([B, D, g, gsat].every((x) => Number.isFinite(x) && x > 0) && c >= 0 && gsat > 9.81)) throw new RangeError('inputs out of range');
  const sub = gsat - 9.81; const q = (over, below) => 37.2 * c + 22.5 * over * D + 0.5 * 19.7 * below * B; return { sub, deep: q(g, g), base: q(g, sub), top: q(sub, sub) };
}
