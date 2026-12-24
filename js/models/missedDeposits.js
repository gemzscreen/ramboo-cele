// Fund with equal yearly deposits, two of them missed.
//   A  deposit;  i  rate, % a year;  n  years;  k  first missed year (k and k + 1 are missed)
// Pure function. F0, fund with no deposit missed, F, fund, in the unit of A.
export function missedDeposits({ A, i, n, k }) {
  if (!([A, i, n, k].every((x) => Number.isFinite(x) && x > 0) && Number.isInteger(n) && Number.isInteger(k) && k + 1 < n)) throw new RangeError('inputs out of range');
  const q = 1 + i / 100; const F0 = (A * (q ** n - 1)) / (q - 1); const lost = A * (q ** (n - k) + q ** (n - k - 1)); return { F0, lost, F: F0 - lost };
}
