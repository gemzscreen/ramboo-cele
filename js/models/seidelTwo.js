// Gauss-Seidel on  p x + 2 y = b1,  x + q y = b2  from x = y = 0.
// Pure function. x is updated first, then y.
export function seidelTwo({ p, q, b1, b2 }) {
  if (![p, q, b1, b2].every((x) => Number.isFinite(x) && x > 0) || p * q <= 2) throw new RangeError('invalid input');
  const x1 = b1 / p; const y1 = (b2 - x1) / q; const x2 = (b1 - 2 * y1) / p; const y2 = (b2 - x2) / q;
  return { x1, y1, x2, y2, x: (b1 * q - 2 * b2) / (p * q - 2), jacobi: (b1 - 2 * (b2 / q)) / p };
}
