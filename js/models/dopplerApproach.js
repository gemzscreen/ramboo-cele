// Frequency heard by a person at rest from a source coming straight at them.
//   f  frequency sent (Hz)   u  source speed (km/h)
// Pure function. Sound travels at 343 m/s.
export function dopplerApproach({ f, u }) {
  if (![f, u].every((x) => Number.isFinite(x) && x > 0) || u >= 1234) throw new RangeError('invalid input');
  const us = u / 3.6;
  return { us, heard: (f * 343) / (343 - us), away: (f * 343) / (343 + us), wave: (343 - us) / f };
}
