// Building everything now against building in two stages.
//   F  cost of all now, S1  first stage now, S2  second stage after n years, k  extra upkeep at the end of each of these n years, million pesos;  i  %
// Pure function. p, present worth of the second stage, q, of the upkeep, T, of the two stages, D, saving of the two stages, million pesos.
export function buildInStages({ F, S1, S2, n, k, i }) {
  if (!([F, S1, S2, n, k, i].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const u = (1 + i / 100) ** -n; const p = S2 * u; const q = (100 * k * (1 - u)) / i; return { u, p, q, T: S1 + p + q, D: F - S1 - p - q };
}
