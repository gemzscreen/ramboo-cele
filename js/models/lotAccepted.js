// Chance that a lot is accepted: a sample of n pieces may hold at most one bad piece.
//   p  bad pieces in the lot, %;  n  pieces in the sample
// Pure function. p0, no bad piece, p1, exactly one, A, accepted, %.
export function lotAccepted({ p, n }) {
  if (!([p, n].every((x) => Number.isFinite(x) && x > 0) && p < 100 && Number.isInteger(n))) throw new RangeError('inputs out of range');
  const q = 1 - p / 100; const p0 = 100 * q ** n; const p1 = n * p * q ** (n - 1); return { p0, p1, A: p0 + p1 };
}
