// Area between a parabola and its straight base.
//   b  length of the base, h  height at the middle, mm
// Pure function. A, area, mm^2;  y, height of the centroid, mm;  I, moment of inertia about the base, 10^6 mm^4.
export function parabolaPlate({ b, h }) {
  if (!([b, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { A: (2 * b * h) / 3, y: 0.4 * h, I: (16 * b * h ** 3) / 105e6 };
}
