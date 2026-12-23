// Damages for late completion: a daily share of the cost of the work not yet done.
//   C  contract, million pesos;  done  percent done and usable at the due date;  n  days late;  r  percent of the undone part for each day
// Pure function. left, million pesos;  day, thousand pesos a day;  D, thousand pesos.
export function lateWork({ C, done, n, r }) {
  if (!([C, n, r].every((x) => Number.isFinite(x) && x > 0) && done >= 0 && done < 100)) throw new RangeError('inputs out of range');
  const left = C * (1 - done / 100); const day = 10 * r * left; return { left, day, D: day * n };
}
