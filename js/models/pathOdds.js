// Chance that a critical path of three activities ends on time (PERT, normal distribution).
//   M  expected length of the path, D  target, days;  a, b, c  pessimistic minus optimistic time of each activity, days
// Pure function. s, standard deviation of the path, days;  z;  P, chance, percent.
import { phi } from './normalProbability.js';

export function pathOdds({ M, D, a, b, c }) {
  if (!([M, D, a, b, c].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const s = Math.sqrt(a * a + b * b + c * c) / 6; const z = (D - M) / s; return { s, z, P: 100 * phi(z) };
}
