// Aitken extrapolation of three results of a repeated calculation.
//   x  first result, m;  p  step to the second, q  step to the third, mm
// Pure function. y, better value, m.
export function aitkenValue({ x, p, q }) {
  if (!([x, p, q].every((x) => Number.isFinite(x) && x > 0) && p > q)) throw new RangeError('inputs out of range');
  return { y: x + (p * p) / (p - q) / 1000 };
}
