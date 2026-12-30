// Point in damp soil above the water table, without cohesion.
//   z  depth, y  height above the water table, m;  g  unit weight, kN/m^3;  x  share of the suction that counts;  f  friction angle, degrees
// Pure function. t, total stress, s, suction, E, effective stress, kPa;  T, shear strength on a level plane, D, without the suction, kPa.
export function dampSoil({ z, y, g, x, f }) {
  if (!([z, y, g, x, f].every((x) => Number.isFinite(x) && x > 0) && x <= 1 && f < 90)) throw new RangeError('inputs out of range');
  const t = g * z; const s = 9.81 * y; const E = t + x * s; const k = Math.tan((f * Math.PI) / 180); return { t, s, E, T: E * k, D: t * k };
}
