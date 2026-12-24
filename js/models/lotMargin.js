// Smallest lot for a rectangular building with open strips on all sides.
//   A  building, m^2;  a  strip at each side, b  strip at the front and at the rear, m
// Pure function. w, dep, building width and depth, m;  S, lot, m^2.
export function lotMargin({ A, a, b }) {
  if (!([A, a, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const w = Math.sqrt((a * A) / b); const dep = A / w; return { w, dep, W: w + 2 * a, D: dep + 2 * b, S: (w + 2 * a) * (dep + 2 * b) };
}
