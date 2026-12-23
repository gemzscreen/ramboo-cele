// Los Angeles abrasion test with washing.
//   M  first mass, a  kept on the 1.70 mm sieve after 100 turns, b  after 500 turns, g
// Pure function. loss, percent after 500 turns;  first, after 100 turns;  ratio of the two.
export function abrasionLoss({ M, a, b }) {
  if (!([M, a, b].every((x) => Number.isFinite(x) && x > 0) && a < M && b < a)) throw new RangeError('inputs out of range');
  const loss = (100 * (M - b)) / M; const first = (100 * (M - a)) / M; return { loss, first, ratio: first / loss };
}
