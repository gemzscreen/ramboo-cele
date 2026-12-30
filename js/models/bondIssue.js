// Yearly money that a town needs for a bond issue: interest on all bonds and a deposit in a fund that redeems them.
//   F  bonds, million pesos;  r  bond rate, i  rate of the fund, percent a year;  n  years
// Pure function. I, interest;  D, deposit;  Y, both, million pesos a year.
export function bondIssue({ F, r, i, n }) {
  if (!([F, r, i, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const j = i / 100; const D = (F * j) / ((1 + j) ** n - 1); return { I: (F * r) / 100, D, Y: (F * r) / 100 + D };
}
