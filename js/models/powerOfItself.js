// Slope of y = k x^x.
// Pure function. y;  s, slope.
export function powerOfItself({ k, x }) {
  if (!([k, x].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const y = k * x ** x; return { y, s: y * (Math.log(x) + 1) };
}
