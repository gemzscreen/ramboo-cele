// Present worth of n equal yearly payments, the first one at the end of year k + 1.
//   A  payment, thousand pesos;  i  %
// Pure function. factor, P/A;  P, thousand pesos.
export function deferredAnnuity({ A, i, n, k }) {
  if (!([A, i, n, k].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = i / 100; const factor = (1 - (1 + q) ** -n) / q; const back = (1 + q) ** -k; return { factor, back, atK: A * factor, P: A * factor * back };
}
