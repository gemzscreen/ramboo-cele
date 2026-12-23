// Mode of grouped data, classes of one width.
//   L  lower boundary of the fullest class, w  width;  f0, f1, f2  counts of the class before, the fullest one and the class after
// Pure function. M.
export function groupedMode({ L, w, f0, f1, f2 }) {
  if (!([L, w, f0, f1, f2].every((x) => Number.isFinite(x) && x > 0) && f1 > f0 && f1 > f2)) throw new RangeError('inputs out of range');
  const d1 = f1 - f0; const d2 = f1 - f2; return { d1, d2, M: L + (w * d1) / (d1 + d2) };
}
