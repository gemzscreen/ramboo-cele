// Laplace transform of A t sin(bt), read at s.
// Pure function. D = s^2 + b^2;  F.
export function growingSineLaplace({ A, b, s }) {
  if (!([A, b, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const D = s * s + b * b; return { D, F: (2 * A * b * s) / (D * D) };
}
