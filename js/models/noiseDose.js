// Noise exposure from two tasks in one shift: 8 h at 90 dBA, halved for each 5 dBA more.
//   L1, L2  sound levels (dBA)   C1, C2  hours spent
// Pure function. D is the percentage of the daily limit.
export function noiseDose({ L1, C1, L2, C2 }) {
  if (![L1, L2].every((x) => Number.isFinite(x) && x >= 90) || ![C1, C2].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const T1 = 8 / 2 ** ((L1 - 90) / 5); const T2 = 8 / 2 ** ((L2 - 90) / 5);
  return { T1, T2, D: 100 * (C1 / T1 + C2 / T2) };
}
