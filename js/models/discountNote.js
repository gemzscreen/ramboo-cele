// Loan whose interest is taken off in advance (bank discount).
//   F  amount to repay, pesos;  d  discount rate, percent a year;  n  months
// Pure function. P, money received, pesos;  i, simple interest rate on it, percent a year.
export function discountNote({ F, d, n }) {
  if (!([F, d, n].every((x) => Number.isFinite(x) && x > 0) && (d * n) / 1200 < 1)) throw new RangeError('inputs out of range');
  const D = (F * d * n) / 1200; const P = F - D; return { D, P, i: (100 * D * 12) / (P * n) };
}
