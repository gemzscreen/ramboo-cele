// Independent tries with the same chance, until the first success.
//   p  chance of one try, %;  n  tries
// Pure function. P, chance of a success within n tries, %;  m, mean number of tries.
export function firstHit({ p, n }) {
  if (!([p, n].every((x) => Number.isFinite(x) && x > 0) && p < 100 && Number.isInteger(n))) throw new RangeError('inputs out of range');
  const q = 1 - p / 100; return { q, P: 100 * (1 - q ** n), m: 100 / p, last: p * q ** (n - 1) };
}
