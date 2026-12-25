// Abrams law through two trial mixes.
//   x, y  water-cement ratios of the trials;  s, t  their strengths, MPa;  z  third ratio
// Pure function. f, strength at the third ratio, MPa.
export function abramsLaw({ x, s, y, t, z }) {
  if (!([x, s, y, t, z].every((x) => Number.isFinite(x) && x > 0) && y > x && s > t)) throw new RangeError('inputs out of range');
  return { f: s * (t / s) ** ((z - x) / (y - x)) };
}
