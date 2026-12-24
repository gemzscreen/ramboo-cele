// Dust that a worker breathes in a shift: longest time at the saw.
//   c1  dust at the saw, c2  dust elsewhere, L  limit of the 8-hour mean, mg/m^3
// Pure function. t, hours at the saw in 8 hours.
export function dustShift({ c1, c2, L }) {
  if (!([c1, c2, L].every((x) => Number.isFinite(x) && x > 0) && c1 > L && L > c2)) throw new RangeError('inputs out of range');
  return { t: (8 * (L - c2)) / (c1 - c2) };
}
