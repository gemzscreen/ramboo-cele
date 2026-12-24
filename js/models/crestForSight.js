// Shortest crest vertical curve that gives a sight distance shorter than the curve.
//   g1  up grade, g2  down grade, %;  S  sight distance, m;  h1  eye, h2  object, m
// Pure function. A, change of grade, %;  H = (sqrt h1 + sqrt h2)^2, m;  L, m.
export function crestForSight({ g1, g2, S, h1, h2 }) {
  if (!([g1, g2, S, h1, h2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = g1 + g2; const H = (Math.sqrt(h1) + Math.sqrt(h2)) ** 2; return { A, H, L: (A * S * S) / (200 * H) };
}
