// Long strip of uniform pressure on the ground surface: vertical stress below it (Boussinesq).
//   q  pressure, kPa;  B  width, m;  z  depth, m
// Pure function. mid, stress below the center line, edge, below an edge, kPa;  spread, center by the 2 to 1 method;  angles c, whole angle seen from the point below the center, s, from the point below the edge, radians.
export function longLoad({ q, B, z }) {
  if (!([q, B, z].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const c = 2 * Math.atan(B / (2 * z)); const s = Math.atan(B / z); return { c, s, mid: (q * (c + Math.sin(c))) / Math.PI, edge: (q * (s + Math.sin(s) * Math.cos(s))) / Math.PI, spread: (q * B) / (B + z) };
}
