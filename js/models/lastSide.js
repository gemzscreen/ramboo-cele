// Closed lot of four sides; the last side was not measured. Bearings as azimuths from north, clockwise.
//   a, b, c  lengths, m;  A, B, C  azimuths of the sides, degrees
// Pure function. N, E, sums of the northings and eastings, L, length of the last side, m;  z, its azimuth, degrees.
export function lastSide({ a, b, c, A, B, C }) {
  if (!([a, b, c].every((x) => Number.isFinite(x) && x > 0) && [A, B, C].every((x) => Number.isFinite(x) && x >= 0 && x < 360))) throw new RangeError('inputs out of range');
  const q = Math.PI / 180; const N = a * Math.cos(A * q) + b * Math.cos(B * q) + c * Math.cos(C * q); const E = a * Math.sin(A * q) + b * Math.sin(B * q) + c * Math.sin(C * q); return { N, E, L: Math.hypot(N, E), z: ((Math.atan2(-E, -N) / q) + 360) % 360 };
}
