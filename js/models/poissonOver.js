// Poisson count: chance of more than k arrivals in a time t.
//   rate  mean arrivals an hour;  t  minutes;  k  whole number
// Pure function. mean arrivals in t; atMost and more in percent.
export function poissonOver({ rate, t, k }) {
  if (![rate, t, k].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!Number.isInteger(k)) throw new RangeError('k must be whole'); const mean = (rate * t) / 60; let term = Math.exp(-mean); let sum = term; for (let j = 1; j <= k; j++) { term *= mean / j; sum += term; } return { mean, exact: 100 * term, atMost: 100 * sum, more: 100 * (1 - sum) };
}
