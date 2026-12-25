// Loan paid back in equal parts of the principal with interest on the unpaid rest.
//   P  loan, thousand pesos;  n  monthly parts;  i  interest a month, %;  k  number of the month
// Pure function. y, payment of month k, thousand pesos.
export function equalParts({ P, n, i, k }) {
  if (!([P, n, i, k].every((x) => Number.isFinite(x) && x > 0) && k <= n)) throw new RangeError('inputs out of range');
  return { y: P / n + (P * i * (n - k + 1)) / (100 * n) };
}
