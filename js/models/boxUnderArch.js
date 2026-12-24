// Largest rectangle under a parabolic arch.
//   b  width at the ground, h  height, m
// Pure function. w, width, y, height of the rectangle, m;  A, area, m^2.
export function boxUnderArch({ b, h }) {
  if (!([b, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { w: b / Math.sqrt(3), y: (2 * h) / 3, A: (2 * b * h) / (3 * Math.sqrt(3)) };
}
