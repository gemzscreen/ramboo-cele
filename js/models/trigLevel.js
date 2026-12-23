// Elevation by a vertical angle over a long sight, with the curve of the earth and refraction.
//   E  station, m;  hi  instrument, hs  signal, m;  D  level distance, km;  q  angle upward, degrees
// Pure function. rise, D tan q, m;  c, 0.0675 D^2, m;  B, elevation, m.
export function trigLevel({ E, hi, hs, D, q }) {
  if (!(Number.isFinite(E) && [hi, hs, D, q].every((x) => Number.isFinite(x) && x > 0) && q < 60)) throw new RangeError('inputs out of range');
  const rise = 1000 * D * Math.tan((q * Math.PI) / 180); const c = 0.0675 * D * D; return { rise, c, B: E + hi + rise + c - hs };
}
