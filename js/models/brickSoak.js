// Brick weighed dry, after 24 hours in cold water, and after 5 hours in boiling water.
//   D, C, B  masses, g
// Pure function. cold, boiled, water taken, percent;  S, saturation coefficient.
export function brickSoak({ D, C, B }) {
  if (!([D, C, B].every((x) => Number.isFinite(x) && x > 0) && C > D && B > C)) throw new RangeError('inputs out of range');
  return { cold: (100 * (C - D)) / D, boiled: (100 * (B - D)) / D, S: (C - D) / (B - D) };
}
