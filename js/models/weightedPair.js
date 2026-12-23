// Most probable value of a length measured by two parties, weights from the probable errors.
//   x1, x2  results, m;  E1, E2  probable errors, mm
// Pure function. w, weight of the first over the second;  x, m;  mm, millimeters above the first result;  E, probable error of x, mm.
export function weightedPair({ x1, x2, E1, E2 }) {
  if (!([x1, x2, E1, E2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const w = (E2 / E1) ** 2; const part = (1000 * (x2 - x1)) / (1 + w); return { w, x: x1 + part / 1000, mm: part, E: (E1 * E2) / Math.hypot(E1, E2) };
}
