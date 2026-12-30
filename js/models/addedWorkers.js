// Workers to add to a job that is behind, when new workers do less than the first ones.
//   N  workers so far, T  days planned, t  days gone, p  percent done, e  output of a new worker, percent of a first one
// Pure function. need, workers of the first kind for the rest;  x, workers to add, n, the same as a whole number.
export function addedWorkers({ N, T, t, p, e }) {
  if (!([N, T, t, p, e].every((x) => Number.isFinite(x) && x > 0) && t < T && p < 100)) throw new RangeError('inputs out of range');
  const need = (N * t * (100 - p)) / (p * (T - t)); const x = ((need - N) * 100) / e; if (!(x > 0)) throw new RangeError('the job is not late'); return { need, x, n: Math.ceil(x - 1e-9), late: (t * 100) / p - T };
}
