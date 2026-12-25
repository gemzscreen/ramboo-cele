// Normal strength and normal load that do not depend on each other: chance that the load is larger.
//   R, a  mean and standard deviation of the strength;  S, b  of the load, all kN
// Pure function. s, standard deviation of the margin, kN;  z, margin in deviations, to two decimals;  p, chance of failure, %.
import { phi } from './normalProbability.js';

export function loadOverStrength({ R, a, S, b }) {
  if (!([R, a, S, b].every((x) => Number.isFinite(x) && x > 0) && R > S)) throw new RangeError('inputs out of range');
  const s = Math.hypot(a, b); const z = Math.round((100 * (R - S)) / s) / 100;
  if (z > 6) throw new RangeError('margin above six deviations');
  return { s, z, p: 100 * phi(-z) };
}
