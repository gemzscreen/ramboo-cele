// Compass rule for the departure of one side of a closed traverse.
//   P  perimeter, S  side, m;  q  bearing east of north, degrees;  e  sum of departures, m, plus to the east
// Pure function. dep, computed, corr, correction, adj, adjusted departure, m;  mm, size of the correction, mm.
export function compassRule({ P, S, q, e }) {
  if (!([P, S, q].every((x) => Number.isFinite(x) && x > 0) && S < P && q < 90 && Number.isFinite(e))) throw new RangeError('inputs out of range');
  const dep = S * Math.sin((q * Math.PI) / 180); const corr = (-e * S) / P; return { dep, corr, adj: dep + corr, mm: 1000 * Math.abs(corr) };
}
