// Extra width of the road on a sharp curve.
//   n  lanes;  R  radius, m;  L  wheelbase, m;  V  speed, km/h
// Pure function. track, n(R - sqrt(R^2 - L^2)), m;  care, 0.1V/sqrt(R), m;  W, m.
export function curveWidening({ n, R, L, V }) {
  if (!([n, R, L, V].every((x) => Number.isFinite(x) && x > 0) && L < R)) throw new RangeError('inputs out of range');
  const track = n * (R - Math.sqrt(R * R - L * L)); const care = (0.1 * V) / Math.sqrt(R); return { track, care, W: track + care };
}
