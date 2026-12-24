// Life with a Weibull distribution.
//   e  scale (63.2% have failed by then), t  time, years;  b  shape
// Pure function. R, part still working at t, %;  t10, time when 10% have failed, years.
export function weibullLife({ e, t, b }) {
  if (!([e, t, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { R: 100 * Math.exp(-((t / e) ** b)), t10: e * (-Math.log(0.9)) ** (1 / b) };
}
