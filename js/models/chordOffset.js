// Offset from the long chord of a circular curve.
//   R  radius, C  long chord, x  distance from its middle, m
// Pure function. M, offset at the middle, y, at x, m.
export function chordOffset({ R, C, x }) {
  if (!([R, C].every((x) => Number.isFinite(x) && x > 0) && Number.isFinite(x) && x >= 0 && 2 * x < C && C < 2 * R)) throw new RangeError('inputs out of range');
  const b = Math.sqrt(R * R - (C * C) / 4); return { b, M: R - b, y: Math.sqrt(R * R - x * x) - b };
}
