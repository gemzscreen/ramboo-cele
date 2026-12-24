// Age at which concrete has the maturity of a standard cure (Nurse-Saul, datum -10 degrees C).
//   d  days of the standard cure at 23 degrees C;  t1  days at T1 already, T2  temperature after that, degrees C
// Pure function. M, maturity wanted, M1, maturity so far, degree C days;  x, more days at T2.
export function concreteMaturity({ d, t1, T1, T2 }) {
  if (!([d, t1, T1, T2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const M = 33 * d; const M1 = (T1 + 10) * t1; if (M1 >= M) throw new RangeError('already mature'); return { M, M1, x: (M - M1) / (T2 + 10) };
}
