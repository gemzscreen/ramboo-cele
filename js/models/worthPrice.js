// Highest price worth paying for a machine that saves money each year and is sold at the end.
//   A  saving a year, S  resale, thousand;  i  %;  n  years
// Pure function. a, annuity factor;  P, thousand.
export function worthPrice({ A, S, i, n }) {
  if (!([A, i, n].every((x) => Number.isFinite(x) && x > 0) && S >= 0)) throw new RangeError('inputs out of range');
  const q = (1 + i / 100) ** n; const a = (q - 1) / ((i / 100) * q); return { a, q, P: A * a + S / q };
}
