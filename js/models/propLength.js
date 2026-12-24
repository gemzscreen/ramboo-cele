// Straight prop from the ground over a fence to a wall, with its foot at any place.
//   a  height of the fence, b  fence to the wall, x  foot to the fence, m
// Pure function. L, length, H, height reached on the wall, best, x of the shortest prop, least, its length, m;  q, slope, degrees.
export function propLength({ a, b, x }) {
  if (!([a, b, x].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const len = (d) => (Math.hypot(d, a) * (d + b)) / d; const best = Math.cbrt(a * a * b); return { L: len(x), H: (a * (x + b)) / x, best, least: len(best), q: (Math.atan(a / x) * 180) / Math.PI };
}
