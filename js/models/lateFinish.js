// Damages for finishing late: one tenth of 1% of the cost of the unfinished part for each day.
//   C  contract, million pesos;  p  finished on the due date, %;  d  days late
// Pure function. U, unfinished part, million pesos;  D, damages, thousand pesos.
export function lateFinish({ C, p, d }) {
  if (!([C, p, d].every((x) => Number.isFinite(x) && x > 0) && p < 100)) throw new RangeError('inputs out of range');
  const U = (C * (100 - p)) / 100; return { U, D: U * d };
}
