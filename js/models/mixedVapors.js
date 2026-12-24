// Two vapors that harm the body in the same way: the sum of the shares c/limit must stay at 1 or less.
//   c1  first vapor, L1, L2  limits, ppm
// Pure function. c2, largest amount of the second, ppm;  s, share used by the first.
export function mixedVapors({ c1, L1, L2 }) {
  if (!([c1, L1, L2].every((x) => Number.isFinite(x) && x > 0) && c1 < L1)) throw new RangeError('inputs out of range');
  const s = c1 / L1; return { s, c2: L2 * (1 - s) };
}
