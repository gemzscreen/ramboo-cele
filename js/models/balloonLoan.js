// Loan with equal monthly payments and one large payment with the last of them.
//   P  loan, B  large payment, thousand pesos;  j  rate, percent a year, compounded monthly;  n  months
// Pure function. A, monthly payment, thousand pesos;  i  per month.
export function balloonLoan({ P, B, j, n }) {
  if (!([P, B, j, n].every((x) => Number.isFinite(x) && x > 0) && B < P)) throw new RangeError('inputs out of range');
  const i = j / 1200; const q = (1 + i) ** n; const pw = B / q; return { i, q, pw, A: ((P - pw) * i * q) / (q - 1), full: (P * i * q) / (q - 1) };
}
