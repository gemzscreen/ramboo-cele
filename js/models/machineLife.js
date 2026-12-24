// Years after which a machine is best replaced: price without resale value and a running cost that rises by the same amount each year. Interest is not counted.
//   P  price, a  running cost of the first year, g  yearly rise, thousand pesos
// Pure function. n, best number of years (whole);  C, least mean yearly cost, thousand pesos;  x, years before rounding.
export function machineLife({ P, a, g }) {
  if (!([P, a, g].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const c = (n) => P / n + a + ((n - 1) * g) / 2; const x = Math.sqrt((2 * P) / g); const lo = Math.max(1, Math.floor(x)); const n = c(lo) <= c(lo + 1) ? lo : lo + 1; return { n, C: c(n), x };
}
