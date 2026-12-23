// Pieces taken at random without replacement from a lot with some defective ones.
//   N  lot, D  defective, n  taken (whole numbers)
// Pure function. none, chance of no defective piece;  one, exactly one;  some, at least one.
export function lotSampling({ N, D, n }) {
  if (!([N, D, n].every(Number.isInteger) && D > 0 && n > 0 && n <= N - D)) throw new RangeError('inputs out of range');
  const C = (p, q) => { let c = 1; for (let i = 0; i < q; i++) c = (c * (p - i)) / (i + 1); return c; }; const all = C(N, n); const none = C(N - D, n) / all; return { none, one: (D * C(N - D, n - 1)) / all, some: 1 - none, ways: all, good: C(N - D, n) };
}
