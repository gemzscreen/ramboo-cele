// Open tank with level sides on a truck that speeds up so fast that water spills over the rear wall.
//   L  length along the road, b  width, H  height, d  depth at rest, m;  a  acceleration, m/s^2
// Pure function. s, slope of the surface;  f, depth at the front, m;  V, water spilled, m^3;  d2, depth when at rest again, m;  a0, largest acceleration without spilling, m/s^2.
export function spillTank({ L, b, H, d, a }) {
  if (!([L, b, H, d, a].every((x) => Number.isFinite(x) && x > 0) && d < H)) throw new RangeError('inputs out of range');
  const s = a / 9.81; const f = H - L * s; const a0 = (19.62 * (H - d)) / L; if (a <= a0 || f < 0) throw new RangeError('no spill or a dry front'); const d2 = (H + f) / 2; return { s, f, V: b * L * (d - d2), d2, a0 };
}
