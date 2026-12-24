// Sharp image of a mark through a thin converging lens.
//   f  focal length, d  distance from the mark to the lens, cm
// Pure function. i, distance from the lens to the screen, D, from the mark to the screen, cm;  M, size of the image over that of the mark.
export function lensOnBench({ f, d }) {
  if (!([f, d].every((x) => Number.isFinite(x) && x > 0) && d > f)) throw new RangeError('inputs out of range');
  const i = (f * d) / (d - f); return { i, D: d + i, M: i / d };
}
