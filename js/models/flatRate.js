// Loan with interest counted on the first amount for the whole time (flat rate), paid back monthly.
//   f  flat rate for a month, percent;  n  months
// Pure function. a, monthly payment for one peso borrowed;  R, true rate for a month, percent.
export function flatRate({ f, n }) {
  if (!(Number.isFinite(f) && f > 0 && Number.isInteger(n) && n > 1)) throw new RangeError('inputs out of range');
  const a = (1 + (f * n) / 100) / n; let lo = 1e-9; let hi = 1; for (let j = 0; j < 100; j++) { const m = (lo + hi) / 2; if (m / (1 - (1 + m) ** -n) < a) lo = m; else hi = m; } return { a, R: 50 * (lo + hi) };
}
