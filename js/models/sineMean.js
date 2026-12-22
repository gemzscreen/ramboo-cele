// Mean of q = A + B sin(pi t / 24) over 0 to 24 h.
// Pure function. Mean = A + 2B/pi.
export function sineMean({ A, B }) {
  if (![A, B].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const wave = (2 * B) / Math.PI;
  return { wave, mean: A + wave, peak: A + B };
}
