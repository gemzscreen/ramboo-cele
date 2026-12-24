// Image of a vehicle in a convex mirror.
//   R  radius of the mirror, d  distance to the vehicle, h  height of the vehicle, m
// Pure function. f, focal length, q, image behind the mirror, m;  y, height of the image, mm.
export function roadMirror({ R, d, h }) {
  if (!([R, d, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const f = R / 2; const q = (d * f) / (d + f); return { f, q, y: (1000 * h * q) / d };
}
