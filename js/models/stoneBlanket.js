// Layer of loose boulders on the slope of a river bank.
//   L  bank, H  height of the bank, t  thickness of the layer, square to the slope, m;  z  slope, z level to 1 up;  n  voids, %;  G  specific gravity of the stone
// Pure function. l, length on the slope, m;  V, layer, m^3;  W, stone, t.
export function stoneBlanket({ L, H, t, z, n, G }) {
  if (!([L, H, t, z, n, G].every((x) => Number.isFinite(x) && x > 0) && n < 100)) throw new RangeError('inputs out of range');
  const l = H * Math.hypot(1, z); const V = L * l * t; return { l, V, W: V * (1 - n / 100) * G };
}
