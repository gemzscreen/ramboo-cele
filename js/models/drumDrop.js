// Bucket that falls while its rope unwinds from a solid drum, and a brake at the rim that stops it.
//   m  bucket, M  drum, kg;  h  fall, s  way to stop, m
// Pure function. a, m/s^2;  T, tension in the fall, N;  v, speed after h, m/s;  F, friction at the rim to stop within s, N.
export function drumDrop({ m, M, h, s }) {
  if (!([m, M, h, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const g = 9.81; const me = m + M / 2; const a = (m * g) / me; const v = Math.sqrt(2 * a * h); const b = (v * v) / (2 * s); return { me, a, T: m * (g - a), v, b, F: m * g + me * b };
}
