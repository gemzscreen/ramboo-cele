// Determinant of a symmetric stiffness matrix with rows [a, -b, 0], [-b, c, -d], [0, -d, e].
// Pure function. M, minor of a;  D.
export function threeByThree({ a, b, c, d, e }) {
  if (!([a, b, c, d, e].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const M = c * e - d * d; return { M, D: a * M - b * b * e };
}
