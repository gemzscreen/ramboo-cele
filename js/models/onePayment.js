// Equation of value: two debts replaced by one payment between their due dates.
//   A, B  debts, thousand pesos;  n1, n2  their due dates, n  date of the one payment, years from now;  i  yearly rate, %
// Pure function. q, growth in one year;  X1, X2, worth of the debts at the date n;  X, the payment, thousand pesos.
export function onePayment({ A, B, n1, n, n2, i }) {
  if (!([A, B, n1, n, n2, i].every((x) => Number.isFinite(x) && x > 0) && n1 <= n && n <= n2)) throw new RangeError('inputs out of range');
  const q = 1 + i / 100; const X1 = A * q ** (n - n1); const X2 = B / q ** (n2 - n); return { q, X1, X2, X: X1 + X2 };
}
