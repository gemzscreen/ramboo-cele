// Height of a tower from two vertical angles in one line with it, on level ground.
//   d  distance between the two points, m;  a, b  angles up to the top, degrees;  c  height of the instrument, m
// Pure function. h, height above the ground, m.
export function towerTop({ d, a, b, c }) {
  if (!([d, a, b, c].every((x) => Number.isFinite(x) && x > 0) && b > a && b < 90)) throw new RangeError('inputs out of range');
  const cot = (x) => 1 / Math.tan((x * Math.PI) / 180); return { h: d / (cot(a) - cot(b)) + c };
}
