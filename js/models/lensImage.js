// Image of a mark by a thin converging lens, real or virtual.
//   f  focal length, d  distance from the mark to the lens, cm
// Pure function. i, distance of the image behind the lens, cm (negative: on the side of the mark, null: none);  M, size of the image over that of the mark;  D, from the mark to the image, cm.
export function lensImage({ f, d }) {
  if (!([f, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  if (Math.abs(d - f) < 1e-9) return { i: null, M: null, D: null };
  const i = (f * d) / (d - f); return { i, M: Math.abs(i / d), D: Math.abs(d + i) };
}
