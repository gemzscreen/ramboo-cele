// Vertical stress anywhere below a long strip of uniform pressure on the ground surface (Boussinesq).
//   q  pressure, kPa;  B  width, m;  x  distance from the center line, m;  z  depth, m
// Pure function. s, vertical stress, kPa;  a, angle between the lines to the two edges, radians.
export function stripPoint({ q, B, x, z }) {
  if (!([q, B, z].every((n) => Number.isFinite(n) && n > 0) && Number.isFinite(x))) throw new RangeError('inputs out of range');
  const p = Math.atan((x + B / 2) / z); const d = Math.atan((x - B / 2) / z); const a = p - d; return { a, s: (q * (a + Math.sin(a) * Math.cos(p + d))) / Math.PI };
}
