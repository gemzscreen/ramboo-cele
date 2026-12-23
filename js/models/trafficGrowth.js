// A quantity that grows at a rate proportional to itself: N1 at first, N2 after t years; its value after T years.
// Pure function. k, per year;  N.
export function trafficGrowth({ N1, N2, t, T }) {
  if (!([N1, N2, t, T].every((x) => Number.isFinite(x) && x > 0) && N2 > N1)) throw new RangeError('inputs out of range');
  const k = Math.log(N2 / N1) / t; return { k, N: N1 * Math.exp(k * T), line: N1 + ((N2 - N1) * T) / t };
}
