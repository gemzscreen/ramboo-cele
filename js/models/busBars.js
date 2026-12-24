// Force between two long parallel bars with the same current.
//   I  current, kA;  d  distance of the centers, mm;  L  distance of the supports, m
// Pure function. B, field at the other bar, T;  F, force on the length L, N.
export function busBars({ I, d, L }) {
  if (!([I, d, L].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const B = (2e-7 * 1000 * I) / (d / 1000); return { B, F: B * 1000 * I * L };
}
