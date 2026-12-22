// Mean and standard deviations of five readings.
// Pure function. Sample standard deviation divides by n - 1 = 4.
export function sampleStdev5({ x1, x2, x3, x4, x5 }) {
  if (![x1, x2, x3, x4, x5].every(Number.isFinite)) throw new RangeError('invalid input');
  const x = [x1, x2, x3, x4, x5]; const mean = x.reduce((a, b) => a + b, 0) / 5;
  const ss = x.reduce((a, b) => a + (b - mean) ** 2, 0);
  return { mean, ss, s: Math.sqrt(ss / 4), pop: Math.sqrt(ss / 5), variance: ss / 4, range: Math.max(...x) - Math.min(...x), mad: x.reduce((a, b) => a + Math.abs(b - mean), 0) / 5 };
}
