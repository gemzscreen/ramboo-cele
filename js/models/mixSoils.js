// Wet clay mixed with drier sand to reach a wanted water content.
//   M  mass of the wet clay, t;  a, b, c  water content of clay, sand and mix, percent
// Pure function. d, dry clay, w, water in it, m, dry sand, S, moist sand, x, water to dry out if no sand is used, t.
export function mixSoils({ M, a, b, c }) {
  if (!([M, a, b, c].every((x) => Number.isFinite(x) && x > 0) && b < c && c < a)) throw new RangeError('inputs out of range');
  const d = M / (1 + a / 100); const w = M - d; const m = (d * (a - c)) / (c - b); return { d, w, m, S: m * (1 + b / 100), x: (d * (a - c)) / 100 };
}
