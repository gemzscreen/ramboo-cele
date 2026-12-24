// Saturated clay below a lake, then after the lake is gone and the water table lies below the ground.
//   d  depth of the lake, z  depth of the point in the clay, a  later depth of the water table, m;  G  saturated unit weight, kN/m^3;  water at 9.81
// Pure function. s, total stress, e, effective stress under the lake;  e2, effective stress later, clay still saturated, kPa.
export function lakeClay({ d, G, z, a }) {
  if (!([d, G, z, a].every((x) => Number.isFinite(x) && x > 0) && a < z && G > 9.81)) throw new RangeError('inputs out of range');
  const s = 9.81 * d + G * z; const u = 9.81 * (d + z); return { s, u, e: s - u, s2: G * z, u2: 9.81 * (z - a), e2: G * z - 9.81 * (z - a) };
}
