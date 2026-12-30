// Progress of a project from the cost of its parts.
//   A, B, C  cost of the parts, million pesos;  a, b, c  progress of each part, percent
// Pure function. T, cost of the project, E, value of the work done, million pesos;  P, progress, percent.
export function weightedProgress({ A, B, C, a, b, c }) {
  if (!([A, B, C].every((x) => Number.isFinite(x) && x > 0) && [a, b, c].every((x) => x >= 0 && x <= 100))) throw new RangeError('inputs out of range');
  const T = A + B + C; const E = (A * a + B * b + C * c) / 100; return { T, E, P: (100 * E) / T };
}
