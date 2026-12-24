// Control chart for the mean of samples with limits at three standard errors: chance that one sample shows a shift of the process.
//   s  standard deviation, D  shift upward (same unit);  n  sample
// Pure function. e, standard error;  z, distance from the new mean to the upper limit in standard errors;  P, chance, % (the lower limit is neglected);  others, wrong readings of the chart, %.
import { phi } from './normalProbability.js';

export function chartAlarm({ s, D, n }) {
  if (!([s, D, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const e = s / Math.sqrt(n); const z = 3 - D / e; const up = (x) => 100 * phi(-x); return { e, z, P: up(z), single: up(3 - D / s), two: up(2 - D / e), only: up(D / e), root: up(3 - (D * n) / s) };
}
