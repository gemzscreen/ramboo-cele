// Speed at which water rises in a long basin with sloping sides.
//   b  width of the bottom, z  horizontal run of each side for 1 vertical, L  length, h  depth now, m;  Q  inflow, m^3/min
// Pure function. T, width of the surface, m;  s, rise, mm/min.
export function troughRise({ b, z, L, h, Q }) {
  if (!([b, z, L, h, Q].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const T = b + 2 * z * h; return { T, s: (1000 * Q) / (L * T) };
}
