// Stress under the middle of a long dike with sloping sides (elastic ground, Osterberg).
//   c  crest, m;  s  side slope, horizontal to 1;  h  height, m;  g  fill, kN/m^3;  z  depth of the point, m;  k  saturated clay, kN/m^3, water table at the ground
// Pure function. q, pressure under the crest, i, stress from the dike at the point, v, effective stress there at last, kPa.
export function dikeStress({ c, s, h, g, z, k }) {
  if (!([c, s, h, g, z, k].every((x) => Number.isFinite(x) && x > 0) && k > 9.81)) throw new RangeError('inputs out of range');
  const a = c / 2; const b = s * h; const q = g * h; const A = Math.atan((a + b) / z); const B = Math.atan(a / z); const i = ((2 * q) / Math.PI) * (((a + b) / b) * A - (a / b) * B); return { a, b, q, A, B, i, o: (k - 9.81) * z, v: (k - 9.81) * z + i };
}
