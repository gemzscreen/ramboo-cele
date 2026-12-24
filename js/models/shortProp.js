// Shortest straight prop from the ground over a fence to a tall wall.
//   a  height of the fence, b  distance from the fence to the wall, m
// Pure function. q, angle with the ground, degrees;  L, length, m.
export function shortProp({ a, b }) {
  if (!([a, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const t = Math.cbrt(a / b); return { q: (Math.atan(t) * 180) / Math.PI, L: a / Math.sin(Math.atan(t)) + b / Math.cos(Math.atan(t)) };
}
