// Height of a tower from its leaning image on a vertical air photo.
//   H  camera above the foot of the tower, m;  R  from the photo center to the image of the top, d  length of the image of the tower, mm
// Pure function. h, m.
export function leaningImage({ H, R, d }) {
  if (!([H, R, d].every((x) => Number.isFinite(x) && x > 0) && d < R)) throw new RangeError('inputs out of range');
  return { h: (d * H) / R };
}
