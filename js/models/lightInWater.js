// Light that fades with depth: dI/dx = -kI.
//   x1  depth, m, where p1 % of the light is left;  p2  wanted share, %
// Pure function. k, per m;  x, depth where p2 % is left, m.
export function lightInWater({ x1, p1, p2 }) {
  if (!([x1, p1, p2].every((x) => Number.isFinite(x) && x > 0) && p1 < 100 && p2 < 100)) throw new RangeError('inputs out of range');
  const k = -Math.log(p1 / 100) / x1; return { k, x: -Math.log(p2 / 100) / k };
}
