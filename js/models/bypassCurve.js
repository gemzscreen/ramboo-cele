// Simple curve that passes at a given distance from the intersection of its tangents.
//   I  intersection angle, degrees;  E  distance from the intersection to the middle of the curve, m
// Pure function. R, radius, T, tangent, m.
export function bypassCurve({ I, E }) {
  if (!([I, E].every((x) => Number.isFinite(x) && x > 0) && I < 170)) throw new RangeError('inputs out of range');
  const h = (I * Math.PI) / 360; const R = E / (1 / Math.cos(h) - 1); return { R, T: R * Math.tan(h) };
}
