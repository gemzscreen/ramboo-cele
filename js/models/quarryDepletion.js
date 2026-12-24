// Depletion of a quarry by the tonne when the estimate of the rock changes after the first year.
//   C  cost of the rock, million pesos;  R1  first estimate, q1  sold in year 1, R2  new estimate at the start of year 2, q2  sold in year 2, thousand tonnes
// Pure function. d1, d2, depletion of the two years, B, cost left after year 1, million pesos.
export function quarryDepletion({ C, R1, q1, R2, q2 }) {
  if (!([C, R1, q1, R2, q2].every((x) => Number.isFinite(x) && x > 0) && q1 < R1 && q2 <= R2)) throw new RangeError('inputs out of range');
  const d1 = (C * q1) / R1; const B = C - d1; return { d1, B, d2: (B * q2) / R2 };
}
