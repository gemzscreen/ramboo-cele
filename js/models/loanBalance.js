// Loan with equal payments at the end of each month.
//   P  amount, thousand pesos;  r  yearly rate, %, compounded monthly;  n  years;  t  years already paid
// Pure function. A, monthly payment;  left, unpaid balance;  interest and principal paid so far; all in thousand pesos.
export function loanBalance({ P, r, n, t }) {
  if (!([P, r, n].every((x) => Number.isFinite(x) && x > 0) && t >= 0 && t <= n)) throw new RangeError('inputs out of range');
  const i = r / 1200; const N = 12 * n; const A = (P * i) / (1 - (1 + i) ** -N); const at = (years) => Math.max(0, (A * (1 - (1 + i) ** (12 * years - N))) / i);
  const left = at(t); const principal = P - left; return { i, N, A, at, left, principal, interest: 12 * t * A - principal, total: N * A - P };
}
