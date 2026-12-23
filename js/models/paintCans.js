// Whole cans of paint for the walls of a room.
//   a, b  sides, h  height, m;  o  openings, m^2;  n  coats;  c  m^2 that a liter covers in one coat;  k  liters in a can
// Pure function. A, wall to paint, m^2;  V, liters;  N, cans.
export function paintCans({ a, b, h, o, n, c, k }) {
  if (!([a, b, h, n, c, k].every((x) => Number.isFinite(x) && x > 0) && o >= 0 && o < 2 * (a + b) * h)) throw new RangeError('inputs out of range');
  const A = 2 * (a + b) * h - o; const V = (A * n) / c; return { A, V, N: Math.ceil(V / k - 1e-9) };
}
