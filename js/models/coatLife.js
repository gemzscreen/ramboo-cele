// Years that a dearer coat of paint must last to cost no more a year than a cheaper one.
//   P  cheaper, Q  dearer, pesos for a square meter;  n  years of the cheaper;  i  interest, percent a year
// Pure function. A, yearly cost, pesos;  N, years.
export function coatLife({ P, Q, n, i }) {
  if (!([P, Q, n, i].every((x) => Number.isFinite(x) && x > 0) && Q > P)) throw new RangeError('inputs out of range');
  const j = i / 100; const A = (P * j) / (1 - (1 + j) ** -n); const k = (Q * j) / A; if (k >= 1) throw new RangeError('never as cheap'); return { A, k, N: -Math.log(1 - k) / Math.log(1 + j) };
}
