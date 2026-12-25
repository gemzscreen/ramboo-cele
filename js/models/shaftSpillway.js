// Shaft spillway: weir flow over a round rim, orifice flow through the throat.
//   D  diameter of the rim, h  water above it, d  diameter of the throat, z  depth of the throat below the rim, m;  C  weir coefficient, m^0.5/s;  k  discharge coefficient
// Pure function. Q, flow over the rim, T, flow that the throat can take, m^3/s;  x, water above the rim at which the rim passes T, m.
export function shaftSpillway({ D, h, C, d, z, k }) {
  if (!([D, h, C, d, z, k].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const L = Math.PI * D; const T = ((k * Math.PI * d * d) / 4) * Math.sqrt(19.62 * (z + h)); return { Q: C * L * h ** 1.5, T, x: (T / (C * L)) ** (2 / 3) };
}
