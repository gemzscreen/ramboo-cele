// Network: A first; B and C follow A; D follows B; E follows both B and C;
// F follows both D and E. Durations in days.
// Pure function. Forward and backward pass.
export function networkFloat({ a, b, c, d, e, f }) {
  if (![a, b, c, d, e, f].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('durations must be positive');
  const efA = a; const efB = efA + b; const efC = efA + c;
  const efD = efB + d; const esE = Math.max(efB, efC); const efE = esE + e;
  const esF = Math.max(efD, efE); const project = esF + f;
  const lsE = esF - e; const lfC = lsE;
  return { efA, efB, efC, efD, esE, efE, esF, project, lsE, lfC, tfC: lfC - efC, ffC: esE - efC };
}
