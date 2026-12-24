// Share of the fatigue life used by two kinds of trucks (Miner).
//   n1, n2  trucks a day;  N1, N2  passes that alone would break the part, millions
// Pure function. D, damage in one year;  y, years until the sum is 1.
export function damageSum({ n1, n2, N1, N2 }) {
  if (!([n1, n2, N1, N2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const D = (365 * (n1 / N1 + n2 / N2)) / 1e6; return { D, y: 1 / D };
}
