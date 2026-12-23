// Probable error of the area of a rectangle from the probable errors of its sides.
//   a, b  sides, ea, eb  their errors, m
// Pure function. A, E, m^2.
export function areaError({ a, b, ea, eb }) {
  if (!([a, b, ea, eb].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { A: a * b, E: Math.hypot(a * eb, b * ea) };
}
