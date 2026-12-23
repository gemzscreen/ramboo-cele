// Rate of return above inflation.
//   i  yearly rate earned, f  inflation, percent
// Pure function. real, percent.
export function realRate({ i, f }) {
  if (!([i, f].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { real: 100 * ((1 + i / 100) / (1 + f / 100) - 1) };
}
