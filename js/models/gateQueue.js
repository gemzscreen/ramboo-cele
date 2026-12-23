// Single gate with random arrivals and random service times (M/M/1 queue).
//   lam  arrivals, mu  vehicles the gate can serve, each hour
// Pure function. rho use of the gate; Lq mean number waiting; W and Wq mean time in the system and in line, seconds.
export function gateQueue({ lam, mu }) {
  if (![lam, mu].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(lam < mu)) throw new RangeError('the line would grow without end'); const rho = lam / mu; return { rho, Lq: (rho * rho) / (1 - rho), L: rho / (1 - rho), W: 3600 / (mu - lam), Wq: (3600 * rho) / (mu - lam), service: 3600 / mu };
}
