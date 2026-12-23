// Point of a circular curve set out by an offset at right angles to the tangent.
//   R  radius, x  distance from the start along the tangent, m
// Pure function. y, offset, m;  half, the usual short formula x^2/2R;  arc, length along the curve, m.
export function tangentOffset({ R, x }) {
  if (!([R, x].every((x) => Number.isFinite(x) && x > 0) && x < R)) throw new RangeError('inputs out of range');
  return { y: R - Math.sqrt(R * R - x * x), half: (x * x) / (2 * R), arc: R * Math.asin(x / R) };
}
