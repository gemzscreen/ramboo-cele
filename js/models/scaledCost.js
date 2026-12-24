// Cost of a plant from an older plant of another size (power law for size, cost index for time).
//   C  cost of the old plant, million pesos;  Q1, Q2  old and new size;  x  exponent;  I1, I2  cost index then and now
// Pure function. f, factor for size;  j, factor for prices;  N, new cost, million pesos.
export function scaledCost({ C, Q1, Q2, x, I1, I2 }) {
  if (!([C, Q1, Q2, x, I1, I2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const f = (Q2 / Q1) ** x; const j = I2 / I1; return { f, j, N: C * f * j };
}
