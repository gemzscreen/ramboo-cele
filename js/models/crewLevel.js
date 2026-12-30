// Workers on a job of three phases that follow each other.
//   a, b, c  workers, p, q, s  days of each phase
// Pure function. W, worker-days;  D, days;  m, mean number of workers;  R, largest number over the mean.
export function crewLevel({ a, b, c, p, q, s }) {
  if (!([a, b, c, p, q, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const W = a * p + b * q + c * s; const D = p + q + s; const m = W / D; return { W, D, m, R: Math.max(a, b, c) / m };
}
