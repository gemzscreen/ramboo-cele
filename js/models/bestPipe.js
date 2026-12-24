// Pipe diameter with the least yearly cost: a D for the pipe and b/D^5 for pumping, D in m.
//   a  thousand pesos a year per m of diameter;  b  thousand pesos a year times m^5
// Pure function. D, best diameter, mm;  K, yearly cost there, thousand.
export function bestPipe({ a, b }) {
  if (!([a, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const d = ((5 * b) / a) ** (1 / 6); return { D: 1000 * d, K: a * d + b / d ** 5, eq: 1000 * (b / a) ** (1 / 6) };
}
