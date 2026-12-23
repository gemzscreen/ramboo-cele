// Equal deposits at the end of each quarter to replace a machine.
//   C, S  cost and salvage value, thousand pesos;  r  yearly rate, %, compounded quarterly;  n  years
// Pure function. dep in pesos.
export function sinkingDeposit({ C, S, r, n }) {
  if (!([C, S, r, n].every((x) => Number.isFinite(x) && x > 0) && S < C)) throw new RangeError('inputs out of range');
  const i = r / 400; const N = 4 * n; const need = 1000 * (C - S); const factor = ((1 + i) ** N - 1) / i; return { i, N, need, factor, dep: need / factor };
}
