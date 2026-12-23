// Limit of (1 + a/n)^(b n) as n grows without end.
//   a  yearly rate, b  years
// Pure function. F, the limit;  y, growth with one step a year.
export function growthLimit({ a, b }) {
  if (!([a, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { F: Math.exp(a * b), y: (1 + a) ** b };
}
