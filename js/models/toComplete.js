// Cost performance that the rest of a job needs to stay in its budget.
//   B  budget, A  money spent, million pesos;  p  progress, percent
// Pure function. E, earned value, million pesos;  k, performance so far;  T, performance needed for the rest.
export function toComplete({ B, A, p }) {
  if (!([B, A, p].every((x) => Number.isFinite(x) && x > 0) && p < 100 && A < B)) throw new RangeError('inputs out of range');
  const E = (B * p) / 100; return { E, k: E / A, T: (B - E) / (B - A) };
}
