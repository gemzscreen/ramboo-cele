// Radius of a simple curve that must pass through a given point.
//   I  deflection angle of the tangents, degrees;  d  distance from the vertex to the point, m;  q  angle at the vertex from the back tangent to the point, degrees
// Pure function, center at (R tan(I/2), R) from the vertex. X, Y, m;  R, m;  T, tangent distance, m.
export function curveThroughPoint({ I, d, q }) {
  if (!([I, d, q].every((x) => Number.isFinite(x) && x > 0) && I < 180 && q < 180 - I)) throw new RangeError('inputs out of range');
  const t = Math.tan((I * Math.PI) / 360); const X = d * Math.cos((q * Math.PI) / 180); const Y = d * Math.sin((q * Math.PI) / 180); const s = X * t + Y; const R = (s + Math.sqrt(s * s - t * t * d * d)) / (t * t); return { t, X, Y, s, R, T: R * t };
}
