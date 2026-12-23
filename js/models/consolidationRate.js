// Rate of consolidation from a laboratory test carried over to the field.
//   hs  thickness of the test sample, mm, draining at both faces;  t50  time to 50%, minutes
//   H   thickness of the clay in the field, m
// Time factors: 0.197 at 50% and 0.848 at 90%. Pure function. cv in m^2/year, times in years.
const MINUTES = 525600; // in 365 days
export function consolidationRate({ hs, t50, H }) {
  if (![hs, t50, H].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const cv = ((0.197 * (hs / 2000) ** 2) / t50) * MINUTES;
  return { cv, field50: (0.197 * (H / 2) ** 2) / cv, field90: (0.848 * H * H) / cv };
}
