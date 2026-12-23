// Book value by the sinking-fund method.
//   C  first cost, S  salvage value, thousand pesos;  n  life, k  years so far;  i  percent
// Pure function. d, yearly deposit;  D, depreciation so far;  B, book value, thousand pesos.
export function sinkingFundBook({ C, S, n, k, i }) {
  if (!([C, n, k, i].every((x) => Number.isFinite(x) && x > 0) && S >= 0 && C > S && k <= n)) throw new RangeError('inputs out of range');
  const j = i / 100; const d = ((C - S) * j) / ((1 + j) ** n - 1); const D = (d * ((1 + j) ** k - 1)) / j; return { d, D, B: C - D };
}
