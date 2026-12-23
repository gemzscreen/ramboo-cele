// Share of a normal population between two values.
//   mu  mean;  s  standard deviation;  a, b  limits, a not above b
// Pure function. Shares in percent, z values not rounded.
import { phi } from './normalProbability.js';

export function normalBetween({ mu, s, a, b }) {
  if (![mu, s, a, b].every(Number.isFinite) || !(s > 0 && a <= b)) throw new RangeError('needs s above zero and a not above b');
  const za = (a - mu) / s; const zb = (b - mu) / s;
  if (Math.max(Math.abs(za), Math.abs(zb)) > 6) throw new RangeError('limits must be within six deviations');
  const below = 100 * phi(za); const above = 100 * (1 - phi(zb));
  return { za, zb, below, above, between: 100 - below - above, pdf: (x) => Math.exp(-((x - mu) ** 2) / (2 * s * s)) };
}
