// Height of a crest vertical curve (equal tangents) above its starting point.
//   g1, g2  grades, % (g1 up, g2 the size of the downgrade);  L  length, m;  x  distance from the start, m
// Pure function. tangent, height of the first grade line;  y, offset;  rise, m.
export function crestRise({ g1, g2, L, x }) {
  if (!([g1, g2, L, x].every((x) => Number.isFinite(x) && x > 0) && x <= L)) throw new RangeError('inputs out of range');
  const tangent = (g1 * x) / 100; const y = ((g1 + g2) * x * x) / (200 * L); return { tangent, y, rise: tangent - y };
}
